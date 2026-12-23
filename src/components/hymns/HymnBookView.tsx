import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  FileText,
  Hash,
  Heart,
  Info,
  ListMusic,
  Maximize2,
  Minimize2,
  Music,
  Pause,
  PenLine,
  Play,
  Search,
  Sparkles,
  Square,
  Upload,
  X,
} from 'lucide-react';
import type { Hymn, UiLanguage } from '../../../shared/types';
import {
  type CustomHymnOverlay,
  FULL_AUDIO_HYMN_COUNT,
  HYMNS,
  HYMN_CATEGORIES,
  deleteCustomHymnOverlay,
  getEffectiveHymn,
  getHymnByNumber,
  getHymnSubsectionLabel,
  hasFullAudio,
  loadCustomHymnOverlays,
  saveCustomHymnOverlay,
  searchHymns,
} from '../../data/hymns';
import { t } from '../../lib/i18n';
import {
  HymnAudioEngine,
  type HymnPlayerSnapshot,
  type HymnTimbre,
  transposeKeySignature,
} from '../../lib/hymnAudio';
import {
  DEFAULT_SATB_MIX,
  type SatbNote,
  type SatbVoice,
  type SatbVoiceMix,
  buildSatbScore,
} from '../../lib/satbVoicing';
import { HymnPlayer } from './HymnPlayer';
import { SATB_VOICE_COLORS, SheetNotationView } from './SheetNotationView';
import { BulkHymnImportModal, CustomLyricsEditor } from './CustomLyricsEditor';

export interface HymnBookViewProps {
  lang: UiLanguage;
  onNavigateToVerse: (bookId: number, chapter: number, verse?: number) => void;
  favoriteHymns?: number[];
  onToggleFavorite?: (hymnNumber: number) => void;
  initialHymnNumber?: number;
}

interface RangePreset {
  id: string;
  label: string;
  labelKo: string;
  range: [number, number] | null;
}

const HYMN_RANGES: RangePreset[] = [
  { id: 'all', label: 'All (645)', labelKo: '전체 (645)', range: null },
  { id: '1-100', label: '1–100', labelKo: '1–100', range: [1, 100] },
  { id: '101-200', label: '101–200', labelKo: '101–200', range: [101, 200] },
  { id: '201-300', label: '201–300', labelKo: '201–300', range: [201, 300] },
  { id: '301-400', label: '301–400', labelKo: '301–400', range: [301, 400] },
  { id: '401-500', label: '401–500', labelKo: '401–500', range: [401, 500] },
  { id: '501-600', label: '501–600', labelKo: '501–600', range: [501, 600] },
  { id: '601-645', label: '601–645', labelKo: '601–645', range: [601, 645] },
];

const DEFAULT_FAVORITES = [1, 8, 305, 369, 413];
const INITIAL_VISIBLE_LIMIT = 120;

export const HymnBookView: React.FC<HymnBookViewProps> = ({
  lang,
  onNavigateToVerse,
  favoriteHymns,
  onToggleFavorite,
  initialHymnNumber,
}) => {
  const [localFavorites, setLocalFavorites] = useState<number[]>(DEFAULT_FAVORITES);
  const favoritesList = favoriteHymns ?? localFavorites;
  const favoritesSet = useMemo(() => new Set<number>(favoritesList), [favoritesList]);

  const [selectedNumber, setSelectedNumber] = useState<number>(() => {
    if (initialHymnNumber) {
      const found = getHymnByNumber(initialHymnNumber);
      if (found) return found.number;
    }
    return 1; // #1 만복의 근원 하나님 (Doxology — Full Melody, Lyrics & Staff)
  });

  useEffect(() => {
    if (initialHymnNumber !== undefined) {
      const found = getHymnByNumber(initialHymnNumber);
      if (found) setSelectedNumber(found.number);
    }
  }, [initialHymnNumber]);

  const [query, setQuery] = useState('');
  const [activeRangeId, setActiveRangeId] = useState<string>('all');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [onlyFavorites, setOnlyFavorites] = useState<boolean>(false);
  const [onlyFullAudio, setOnlyFullAudio] = useState<boolean>(false);
  const [visibleLimit, setVisibleLimit] = useState<number>(INITIAL_VISIBLE_LIMIT);

  const [showKeypad, setShowKeypad] = useState<boolean>(false);
  const [keypadInput, setKeypadInput] = useState<string>('');
  const [keypadError, setKeypadError] = useState<string>('');
  const [mobileShowList, setMobileShowList] = useState<boolean>(false);
  const [openBookMode, setOpenBookMode] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Custom local lyrics & chords overlays (localStorage)
  const [customOverlays, setCustomOverlays] = useState<Record<number, CustomHymnOverlay>>(() =>
    loadCustomHymnOverlays()
  );
  const [isEditingLyrics, setIsEditingLyrics] = useState<boolean>(false);
  const [showBulkImport, setShowBulkImport] = useState<boolean>(false);

  // Audio Synthesizer State (4-Part SATB)
  const engineRef = useRef<HymnAudioEngine | null>(null);
  const [timbre, setTimbre] = useState<HymnTimbre>('piano');
  const [tempoScale, setTempoScale] = useState<number>(1.0);
  const [transpose, setTranspose] = useState<number>(0);
  const [volume, setVolume] = useState<number>(0.85);
  const [loop, setLoop] = useState<boolean>(false);
  const [accompaniment, setAccompaniment] = useState<boolean>(true);
  const [voiceMix, setVoiceMix] = useState<SatbVoiceMix>(DEFAULT_SATB_MIX);
  const [soloVoice, setSoloVoice] = useState<SatbVoice | null>(null);
  const [playerSnap, setPlayerSnap] = useState<HymnPlayerSnapshot>({
    state: 'stopped',
    noteIndex: -1,
    totalNotes: 0,
    elapsedBeats: 0,
    totalBeats: 0,
    currentNote: null,
    currentSatbNote: null,
    currentChord: null,
  });

  const baseSelectedHymn: Hymn = useMemo(() => {
    return getHymnByNumber(selectedNumber) ?? HYMNS[0];
  }, [selectedNumber]);

  const selectedOverlay = customOverlays[baseSelectedHymn.number];
  const selectedHymn: Hymn = useMemo(() => {
    return getEffectiveHymn(baseSelectedHymn, customOverlays);
  }, [baseSelectedHymn, customOverlays]);

  // Native-key 4-part SATB score loaded into the audio engine (transposition applied dynamically!)
  const nativeSatbScore = useMemo(() => buildSatbScore(selectedHymn, 0), [selectedHymn]);

  const activeRange = useMemo(() => {
    return HYMN_RANGES.find((r) => r.id === activeRangeId)?.range ?? null;
  }, [activeRangeId]);

  const filteredHymns = useMemo(() => {
    return searchHymns(
      query,
      activeCategory,
      onlyFavorites ? favoritesSet : undefined,
      {
        range: activeRange,
        onlyFullAudio,
        customOverlays,
      }
    );
  }, [query, activeCategory, onlyFavorites, favoritesSet, activeRange, onlyFullAudio, customOverlays]);

  useEffect(() => {
    setVisibleLimit(INITIAL_VISIBLE_LIMIT);
  }, [query, activeRangeId, activeCategory, onlyFavorites, onlyFullAudio]);

  useEffect(() => {
    setIsEditingLyrics(false);
  }, [selectedNumber]);

  const displayedHymns = useMemo(() => {
    if (query.trim().length > 0 || activeRange !== null || filteredHymns.length <= visibleLimit) {
      return filteredHymns;
    }
    return filteredHymns.slice(0, visibleLimit);
  }, [filteredHymns, visibleLimit, query, activeRange]);

  const hasMoreToShow = displayedHymns.length < filteredHymns.length;

  const handleToggleFavorite = useCallback(
    (num: number) => {
      if (onToggleFavorite) {
        onToggleFavorite(num);
      } else {
        setLocalFavorites((prev) =>
          prev.includes(num) ? prev.filter((x) => x !== num) : [...prev, num]
        );
      }
    },
    [onToggleFavorite]
  );

  // Initialize & dispose Web Audio synthesizer cleanly
  useEffect(() => {
    const engine = new HymnAudioEngine();
    engineRef.current = engine;
    const unsub = engine.subscribe((snap) => {
      setPlayerSnap(snap);
    });
    return () => {
      unsub();
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  // Load 4-part SATB score whenever hymn changes (ALL 645 hymns have complete SATB notes!)
  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;
    setTranspose(0);
    engine.setTranspose(0);
    engine.loadSatb(nativeSatbScore, selectedHymn.tempo);
  }, [selectedHymn.number, nativeSatbScore, selectedHymn.tempo]);

  useEffect(() => {
    engineRef.current?.setTimbre(timbre);
  }, [timbre]);

  useEffect(() => {
    engineRef.current?.setTempoScale(tempoScale);
  }, [tempoScale]);

  useEffect(() => {
    engineRef.current?.setTranspose(transpose);
  }, [transpose]);

  useEffect(() => {
    engineRef.current?.setVolume(volume);
  }, [volume]);

  useEffect(() => {
    engineRef.current?.setLoop(loop);
  }, [loop]);

  useEffect(() => {
    engineRef.current?.setAccompaniment(accompaniment);
  }, [accompaniment]);

  useEffect(() => {
    engineRef.current?.setVoiceMix(voiceMix);
  }, [voiceMix]);

  useEffect(() => {
    engineRef.current?.setSoloVoice(soloVoice);
  }, [soloVoice]);

  const handleToggleVoice = useCallback((voice: SatbVoice) => {
    setVoiceMix((prev) => {
      const next = { ...prev, [voice]: !prev[voice] };
      // Prevent muting all 4 voices accidentally
      if (!next.soprano && !next.alto && !next.tenor && !next.bass) {
        return prev;
      }
      return next;
    });
  }, []);

  const handleSoloVoiceChange = useCallback((voice: SatbVoice | null) => {
    setSoloVoice(voice);
    if (voice !== null) {
      setVoiceMix((prev) => (prev[voice] ? prev : { ...prev, [voice]: true }));
    }
  }, []);

  const handleEnableAllVoices = useCallback(() => {
    setVoiceMix({ soprano: true, alto: true, tenor: true, bass: true });
    setSoloVoice(null);
    setAccompaniment(true);
  }, []);

  const handleSelectHymn = (hymnNum: number) => {
    setSelectedNumber(hymnNum);
    setMobileShowList(false);
    setShowKeypad(false);
    setKeypadError('');
  };

  const handleSatbNoteClick = (noteIndex: number, note: SatbNote) => {
    const engine = engineRef.current;
    if (!engine) return;
    if (playerSnap.state === 'playing') {
      engine.seek(noteIndex);
    } else {
      engine.seek(noteIndex);
      const nativeNote = nativeSatbScore[noteIndex] ?? note;
      engine.previewSatbNote(nativeNote);
    }
  };

  const handleKeypadSubmit = (rawVal?: string) => {
    const val = (rawVal ?? keypadInput).trim();
    if (!val) return;
    const num = parseInt(val, 10);
    if (Number.isNaN(num)) return;
    if (num >= 1 && num <= 645) {
      setSelectedNumber(num);
      setKeypadInput('');
      setKeypadError('');
      setShowKeypad(false);
      setMobileShowList(false);
    } else {
      setKeypadError(
        lang === 'ko'
          ? '1장부터 645장 사이의 번호를 입력하세요.'
          : 'Please enter a hymn number between 1 and 645.'
      );
    }
  };

  const handleStepSequential = (dir: -1 | 1) => {
    const nextNum = selectedHymn.number + dir;
    if (nextNum >= 1 && nextNum <= HYMNS.length) {
      setSelectedNumber(nextNum);
    } else if (nextNum < 1) {
      setSelectedNumber(HYMNS.length);
    } else {
      setSelectedNumber(1);
    }
  };

  const handleSaveCustomOverlay = (num: number, overlay: CustomHymnOverlay) => {
    const next = saveCustomHymnOverlay(num, overlay);
    setCustomOverlays(next);
  };

  const handleDeleteCustomOverlay = (num: number) => {
    const next = deleteCustomHymnOverlay(num);
    setCustomOverlays(next);
  };

  const handleCopyLyrics = () => {
    const lines: string[] = [
      `21세기 새찬송가 ${selectedHymn.number}장 — ${selectedHymn.titleKo} (${selectedHymn.titleEn})`,
      '',
    ];
    if (selectedHymn.verses.length === 0) {
      lines.push(
        lang === 'ko'
          ? `(통일찬송가 ${selectedHymn.oldNumber ?? '신수록'}) · ${getHymnSubsectionLabel(selectedHymn.number, 'ko')}`
          : `Section: ${getHymnSubsectionLabel(selectedHymn.number, 'en')}`
      );
    } else {
      for (const v of selectedHymn.verses) {
        lines.push(`${v.number}. ${v.linesKo.join(' / ')}`);
        if (v.linesEn) {
          lines.push(`   ${v.linesEn.join(' ')}`);
        }
      }
      if (selectedHymn.chorus) {
        lines.push('');
        lines.push(`[후렴 / Refrain] ${selectedHymn.chorus.linesKo.join(' / ')}`);
        if (selectedHymn.chorus.linesEn) {
          lines.push(`   ${selectedHymn.chorus.linesEn.join(' ')}`);
        }
      }
    }
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(lines.join('\n')).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const selectedCategory = HYMN_CATEGORIES.find((c) => c.id === selectedHymn.categoryId);
  const selectedSubsection = getHymnSubsectionLabel(selectedHymn.number, lang);
  const isFav = favoritesSet.has(selectedHymn.number);
  const hymnIsFullScore = hasFullAudio(selectedHymn);
  const hymnHasLyrics = selectedHymn.verses.length > 0 || Boolean(selectedHymn.chorus);
  const customOverlayCount = Object.keys(customOverlays).length;

  const youtubeUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
    `새찬송가 ${selectedHymn.number}장 ${selectedHymn.titleKo}`
  )}`;

  const keypadPreview = useMemo(() => {
    if (!keypadInput) return null;
    const nVal = parseInt(keypadInput, 10);
    if (Number.isNaN(nVal) || nVal < 1 || nVal > 645) return null;
    return getHymnByNumber(nVal) ?? null;
  }, [keypadInput]);

  return (
    <div className="flex flex-col lg:flex-row h-full min-h-0 bg-canvas text-ink overflow-hidden">
      {/* Mobile Header Bar to toggle directory (hidden in Open Book View) */}
      {!openBookMode && (
        <div className="lg:hidden flex items-center justify-between gap-2 px-4 py-2.5 border-b border-border bg-surface shrink-0">
          <button
            type="button"
            onClick={() => setMobileShowList((v) => !v)}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border bg-elevated text-sm font-medium text-ink"
          >
            <ListMusic size={16} className="text-burgundy" />
            <span>
              {mobileShowList
                ? lang === 'ko'
                  ? '찬송가 본문 보기'
                  : 'View Selected Hymn'
                : lang === 'ko'
                  ? `새찬송가 목차 (${filteredHymns.length}/${HYMNS.length})`
                  : `Hymn Index (${filteredHymns.length}/${HYMNS.length})`}
            </span>
          </button>

          <div className="flex items-center gap-1.5">
            <span className="font-serif font-bold text-burgundy text-sm">
              {selectedHymn.number}장
            </span>
            <button
              type="button"
              onClick={() => {
                setShowKeypad((v) => !v);
                setKeypadError('');
              }}
              className="p-1.5 rounded-lg border border-border bg-elevated text-ink-secondary"
              title={lang === 'ko' ? '번호 바로가기 (1~645)' : 'Quick Number Jump (1–645)'}
            >
              <Hash size={15} />
            </button>
          </div>
        </div>
      )}

      {/* LEFT SIDEBAR: Slimmer 1-645 Hymn Directory (lg:w-72 xl:w-80; hidden in Open Book View) */}
      <aside
        className={`${
          openBookMode ? 'hidden' : mobileShowList ? 'flex lg:flex' : 'hidden lg:flex'
        } flex-col w-full lg:w-72 xl:w-80 shrink-0 border-r border-border bg-surface/95 min-h-0`}
      >
        {/* Directory Title & Quick Actions */}
        <div className="p-3 border-b border-border space-y-2.5 bg-elevated/40 shrink-0">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-burgundy text-white flex items-center justify-center shadow-sm shrink-0">
                <Music size={16} />
              </div>
              <div className="min-w-0">
                <h2 className="font-serif font-bold text-base leading-tight text-ink truncate">
                  {t('hymns.title', lang)}
                </h2>
                <p className="text-[11px] text-ink-muted truncate">
                  {lang === 'ko'
                    ? `전곡 1–645장 · 악보 ${FULL_AUDIO_HYMN_COUNT}곡`
                    : `#1–#645 · ${FULL_AUDIO_HYMN_COUNT} Full Melodies`}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setShowBulkImport(true)}
                className="p-1.5 rounded-lg border border-border bg-surface hover:bg-subtle text-ink-secondary"
                title={lang === 'ko' ? '가사 일괄 가져오기 / 백업' : 'Bulk Import / Backup Lyrics'}
              >
                <Upload size={13} />
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowKeypad((v) => !v);
                  setKeypadError('');
                }}
                className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                  showKeypad
                    ? 'border-burgundy bg-burgundy text-white'
                    : 'border-border bg-surface hover:bg-subtle text-ink-secondary'
                }`}
                title={lang === 'ko' ? '번호 키패드로 바로 이동 (1~645)' : 'Quick Number Keypad (1–645)'}
              >
                <Hash size={13} />
                <span>{lang === 'ko' ? '이동' : 'Jump'}</span>
              </button>
            </div>
          </div>

          {/* Quick Number Keypad Popover (1..645) */}
          {showKeypad && (
            <div className="rounded-xl border border-gold/60 bg-surface p-3 shadow-md space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  inputMode="numeric"
                  value={keypadInput}
                  onChange={(e) => {
                    setKeypadInput(e.target.value.replace(/[^\d]/g, '').slice(0, 3));
                    setKeypadError('');
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleKeypadSubmit();
                  }}
                  placeholder={lang === 'ko' ? '1~645 번호 (예: 305)' : '#1–645 (e.g. 305)'}
                  className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg border border-border bg-canvas text-sm font-mono font-semibold text-ink outline-none focus:border-burgundy"
                />
                <button
                  type="button"
                  onClick={() => handleKeypadSubmit()}
                  className="px-3 py-1.5 rounded-lg bg-burgundy hover:bg-burgundy-hover text-white text-xs font-semibold shrink-0"
                >
                  {lang === 'ko' ? '열기' : 'Go'}
                </button>
              </div>

              {keypadPreview && (
                <button
                  type="button"
                  onClick={() => handleSelectHymn(keypadPreview.number)}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg bg-gold-soft/70 border border-gold/40 text-xs flex items-center justify-between hover:bg-gold-soft"
                >
                  <span className="font-semibold text-ink truncate">
                    {keypadPreview.number}장 · {keypadPreview.titleKo}
                  </span>
                  <span className="text-burgundy font-medium shrink-0 ml-2">
                    {lang === 'ko' ? '선택 →' : 'Open →'}
                  </span>
                </button>
              )}

              {keypadError && (
                <p className="text-[11px] text-burgundy font-medium">{keypadError}</p>
              )}

              <div className="grid grid-cols-5 gap-1.5">
                {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].map((digit) => (
                  <button
                    key={digit}
                    type="button"
                    onClick={() => {
                      setKeypadInput((prev) => (prev.length < 3 ? prev + digit : prev));
                      setKeypadError('');
                    }}
                    className="py-1.5 rounded-md border border-border bg-elevated hover:bg-subtle font-mono text-sm font-semibold text-ink transition-colors"
                  >
                    {digit}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1 pt-1 border-t border-border/70">
                <span className="text-[10px] text-ink-muted mr-1">
                  {lang === 'ko' ? '바로가기:' : 'Quick:'}
                </span>
                {[1, 8, 28, 79, 109, 115, 288, 305, 369, 413, 563, 585, 645].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => handleSelectHymn(num)}
                    className="px-1.5 py-0.5 rounded bg-elevated hover:bg-burgundy-soft text-[11px] font-mono text-ink-secondary hover:text-burgundy"
                  >
                    {num}
                  </button>
                ))}
                {keypadInput && (
                  <button
                    type="button"
                    onClick={() => {
                      setKeypadInput('');
                      setKeypadError('');
                    }}
                    className="ml-auto text-[11px] text-ink-muted hover:text-ink underline"
                  >
                    {lang === 'ko' ? '지우기' : 'Clear'}
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Fast Search Bar */}
          <div className="relative">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('hymns.searchPlaceholder', lang)}
              className="w-full pl-9 pr-8 py-1.5 rounded-lg border border-border bg-surface text-sm text-ink placeholder:text-ink-muted outline-none focus:border-burgundy transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Range Jump Tabs (All 645, 1-100 .. 601-645) */}
          <div className="flex flex-wrap gap-1" role="tablist" aria-label="Hymn number ranges">
            {HYMN_RANGES.map((r) => {
              const active = activeRangeId === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setActiveRangeId(r.id)}
                  className={`px-1.5 py-1 rounded-md text-[11px] font-mono font-semibold transition-colors ${
                    active
                      ? 'bg-burgundy text-white shadow-sm'
                      : 'bg-surface border border-border text-ink-secondary hover:bg-subtle'
                  }`}
                >
                  {lang === 'ko' ? r.labelKo : r.label}
                </button>
              );
            })}
          </div>

          {/* Quick Filters: Full Melody & Lyrics, Favorites, Section Dropdown */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setOnlyFullAudio((v) => !v)}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-semibold transition-colors ${
                onlyFullAudio
                  ? 'bg-burgundy text-white shadow-sm'
                  : 'bg-gold-soft/70 border border-gold/50 text-burgundy hover:bg-gold-soft'
              }`}
            >
              <span>♪</span>
              <span>
                {lang === 'ko'
                  ? `전체 멜로디 (${FULL_AUDIO_HYMN_COUNT})`
                  : `Full Melody (${FULL_AUDIO_HYMN_COUNT})`}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setOnlyFavorites((v) => !v)}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-medium transition-colors ${
                onlyFavorites
                  ? 'bg-gold text-white shadow-sm'
                  : 'bg-surface border border-border text-ink-secondary hover:bg-subtle'
              }`}
            >
              <Heart size={11} fill={onlyFavorites ? 'currentColor' : 'none'} />
              <span>
                {lang === 'ko' ? '즐겨찾기' : 'Favs'} ({favoritesList.length})
              </span>
            </button>

            <select
              value={activeCategory}
              onChange={(e) => setActiveCategory(e.target.value)}
              aria-label={lang === 'ko' ? '찬송가 부문 선택' : 'Filter by official section'}
              className="w-full px-2 py-1 rounded-lg border border-border bg-surface text-[11px] font-medium text-ink outline-none focus:border-burgundy"
            >
              <option value="all">
                {lang === 'ko' ? '전체 부문 (1–645장)' : 'All Sections (1–645)'}
              </option>
              {HYMN_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {lang === 'ko'
                    ? `${cat.nameKo} (${cat.rangeStart}–${cat.rangeEnd})`
                    : `${cat.name} (${cat.rangeStart}–${cat.rangeEnd})`}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-between text-[11px] text-ink-muted">
            <span>
              {lang === 'ko'
                ? `${filteredHymns.length}곡 표시 중`
                : `Showing ${filteredHymns.length} of ${HYMNS.length}`}
            </span>
            {(query || activeRangeId !== 'all' || activeCategory !== 'all' || onlyFavorites || onlyFullAudio) && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveRangeId('all');
                  setActiveCategory('all');
                  setOnlyFavorites(false);
                  setOnlyFullAudio(false);
                }}
                className="text-burgundy font-medium hover:underline"
              >
                {lang === 'ko' ? '초기화' : 'Reset'}
              </button>
            )}
          </div>
        </div>

        {/* Scrollable 1–645 Hymn List */}
        <div className="flex-1 min-h-0 overflow-y-auto divide-y divide-border/70">
          {filteredHymns.length === 0 ? (
            <div className="p-8 text-center space-y-2">
              <Music size={28} className="mx-auto text-ink-muted opacity-50" />
              <p className="text-sm text-ink-secondary">
                {lang === 'ko'
                  ? '일치하는 찬송가가 없습니다.'
                  : 'No hymns match your search.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveRangeId('all');
                  setActiveCategory('all');
                  setOnlyFavorites(false);
                  setOnlyFullAudio(false);
                }}
                className="text-xs font-medium text-burgundy hover:underline"
              >
                {lang === 'ko' ? '전체 645곡 보기' : 'Show all 645 hymns'}
              </button>
            </div>
          ) : (
            <>
              {displayedHymns.map((h) => {
                const isSelected = h.number === selectedHymn.number;
                const hFav = favoritesSet.has(h.number);
                const hFull = hasFullAudio(h);
                const hCustom = Boolean(customOverlays[h.number]);
                return (
                  <div
                    key={h.number}
                    onClick={() => handleSelectHymn(h.number)}
                    className={`group flex items-start gap-2.5 px-3 py-2.5 cursor-pointer transition-colors border-l-4 ${
                      isSelected ? 'bg-burgundy-soft' : 'hover:bg-elevated/70'
                    }`}
                    style={{
                      borderLeftColor: isSelected ? 'var(--accent-burgundy)' : 'transparent',
                    }}
                  >
                    {/* Number Badge */}
                    <div
                      className={`shrink-0 w-10 pt-0.5 text-center rounded-lg border py-1 ${
                        isSelected
                          ? 'bg-burgundy text-white border-burgundy'
                          : 'bg-elevated text-burgundy border-border'
                      }`}
                    >
                      <div className="font-serif font-bold text-sm leading-none">
                        {h.number}
                      </div>
                      {h.oldNumber !== undefined && (
                        <div
                          className={`text-[9px] mt-0.5 leading-none ${
                            isSelected ? 'text-white/80' : 'text-ink-muted'
                          }`}
                        >
                          구{h.oldNumber}
                        </div>
                      )}
                    </div>

                    {/* Titles & Audio Type Badges */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1">
                        <span className="font-serif font-semibold text-[14px] leading-snug text-ink truncate">
                          {h.titleKo}
                        </span>
                        {hFull ? (
                          <span
                            className="shrink-0 inline-flex items-center justify-center px-1.5 py-0.5 rounded bg-gold-soft text-burgundy text-[10px] font-bold leading-none"
                            title={lang === 'ko' ? '전체 멜로디·악보·가사' : 'Full Melody, Staff & Lyrics'}
                          >
                            ♪
                          </span>
                        ) : (
                          <span
                            className="shrink-0 inline-flex items-center justify-center px-1 py-0.5 rounded bg-elevated text-ink-muted text-[9px] leading-none"
                            title={lang === 'ko' ? '피아노/오르간 코드 반주' : 'Piano/Organ Chord Accompaniment'}
                          >
                            ♫
                          </span>
                        )}
                        {hCustom && (
                          <span
                            className="shrink-0 text-gold"
                            title={lang === 'ko' ? '사용자 가사 저장됨' : 'Custom lyrics saved'}
                          >
                            <PenLine size={11} />
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-ink-secondary truncate mt-0.5">
                        {h.titleEn}
                      </div>
                    </div>

                    {/* Favorite Toggle */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleFavorite(h.number);
                      }}
                      className={`shrink-0 p-1 rounded-md transition-colors ${
                        hFav
                          ? 'text-burgundy'
                          : 'text-ink-muted opacity-35 group-hover:opacity-100 hover:text-burgundy'
                      }`}
                      title={lang === 'ko' ? '즐겨찾기' : 'Toggle Favorite'}
                    >
                      <Heart size={13} fill={hFav ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                );
              })}

              {hasMoreToShow && (
                <div className="p-3 text-center bg-elevated/40 space-y-1.5">
                  <p className="text-[11px] text-ink-muted">
                    {lang === 'ko'
                      ? `${displayedHymns.length} / ${filteredHymns.length}곡 표시됨`
                      : `Showing ${displayedHymns.length} of ${filteredHymns.length} hymns`}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setVisibleLimit((n) => n + 150)}
                      className="px-2.5 py-1.5 rounded-lg border border-border bg-surface hover:bg-subtle text-xs font-medium text-ink"
                    >
                      {lang === 'ko' ? '150곡 더 보기' : 'Load 150 More'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setVisibleLimit(HYMNS.length)}
                      className="px-2.5 py-1.5 rounded-lg bg-burgundy-soft text-burgundy hover:bg-burgundy hover:text-white text-xs font-medium transition-colors"
                    >
                      {lang === 'ko'
                        ? `전체 ${filteredHymns.length}곡`
                        : `All ${filteredHymns.length}`}
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </aside>

      {/* RIGHT MAIN PANE: Cloth-Bound Classic Hymnal Page */}
      <main
        className={`${
          !openBookMode && mobileShowList ? 'hidden lg:block' : 'block'
        } flex-1 min-w-0 min-h-0 overflow-y-auto`}
      >
        <div
          className={`${
            openBookMode ? 'max-w-5xl' : 'max-w-4xl'
          } mx-auto px-3 sm:px-6 lg:px-7 py-4 sm:py-5 pb-14 space-y-5`}
        >
          {/* Open Book Mode: Compact Distraction-Free Worship & SATB Control Bar */}
          {openBookMode && (
            <div className="rounded-xl border border-border-strong bg-surface/95 px-3 py-2.5 shadow-sm flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setOpenBookMode(false)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border bg-elevated hover:bg-subtle text-xs font-semibold text-ink"
                >
                  <Minimize2 size={13} className="text-burgundy" />
                  <span>{lang === 'ko' ? '목차·기본 보기' : 'Exit Book View'}</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    playerSnap.state === 'playing'
                      ? engineRef.current?.pause()
                      : engineRef.current?.play()
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-burgundy hover:bg-burgundy-hover text-white text-xs font-semibold shadow-sm"
                >
                  {playerSnap.state === 'playing' ? <Pause size={13} /> : <Play size={13} />}
                  <span>
                    {playerSnap.state === 'playing'
                      ? t('hymns.pause', lang)
                      : t('hymns.play', lang)}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => engineRef.current?.stop()}
                  disabled={playerSnap.state === 'stopped'}
                  className="p-1.5 rounded-lg border border-border bg-elevated hover:bg-subtle text-ink-secondary disabled:opacity-40"
                  title={t('hymns.stop', lang)}
                >
                  <Square size={13} />
                </button>
              </div>

              {/* Quick S / A / T / B toggles in Open Book View */}
              <div className="flex flex-wrap items-center gap-1">
                {(['soprano', 'alto', 'tenor', 'bass'] as const).map((v) => {
                  const code = v[0].toUpperCase();
                  const enabled = voiceMix[v];
                  const color = SATB_VOICE_COLORS[v];
                  return (
                    <button
                      key={v}
                      type="button"
                      onClick={() => handleToggleVoice(v)}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-border text-[11px] font-bold transition-opacity"
                      style={{
                        backgroundColor: enabled ? `${color}18` : 'transparent',
                        color: enabled ? color : 'var(--text-muted)',
                        opacity: enabled ? 1 : 0.45,
                      }}
                      title={`Toggle ${v}`}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: enabled ? color : 'var(--border-strong)' }}
                      />
                      <span>{code}</span>
                    </button>
                  );
                })}
              </div>

              {/* Sequential #N-1 / #N+1 */}
              <div className="inline-flex items-center rounded-lg border border-border bg-elevated overflow-hidden shrink-0">
                <button
                  type="button"
                  onClick={() => handleStepSequential(-1)}
                  className="inline-flex items-center gap-0.5 px-2 py-1.5 hover:bg-subtle text-xs font-mono text-ink-secondary"
                >
                  <ChevronLeft size={13} />
                  <span>#{selectedHymn.number > 1 ? selectedHymn.number - 1 : 645}</span>
                </button>
                <span className="px-2 py-1.5 text-[11px] font-mono font-bold text-burgundy border-x border-border bg-surface">
                  {selectedHymn.number}/{HYMNS.length}
                </span>
                <button
                  type="button"
                  onClick={() => handleStepSequential(1)}
                  className="inline-flex items-center gap-0.5 px-2 py-1.5 hover:bg-subtle text-xs font-mono text-ink-secondary"
                >
                  <span>#{selectedHymn.number < 645 ? selectedHymn.number + 1 : 1}</span>
                  <ChevronRight size={13} />
                </button>
              </div>
            </div>
          )}

          {/* Hymnal Page Masthead Card — Stacked cleanly so title NEVER crushes at 1024px / 1280px! */}
          {!openBookMode && (
          <header className="rounded-2xl border border-border-strong/70 bg-surface p-4 sm:p-6 shadow-parchment relative overflow-hidden space-y-4">
            {/* Subtle cloth-bound gold trim line along top */}
            <div
              className="absolute inset-x-0 top-0 h-1 opacity-85"
              style={{
                background:
                  'linear-gradient(90deg, var(--accent-burgundy), var(--accent-gold), var(--accent-burgundy))',
              }}
            />

            {/* Row 1: Full-width Number Emblem + Titles & Metadata */}
            <div className="flex items-start gap-3.5 sm:gap-4 w-full min-w-0">
              <div className="shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-xl border-2 border-gold/70 bg-burgundy text-white flex flex-col items-center justify-center shadow-md">
                <span className="text-[10px] uppercase tracking-widest opacity-80">
                  {lang === 'ko' ? '새찬송가' : 'HYMN'}
                </span>
                <span className="font-serif font-bold text-2xl sm:text-3xl leading-none mt-0.5">
                  {selectedHymn.number}
                </span>
                {selectedHymn.oldNumber !== undefined && (
                  <span className="text-[10px] opacity-80 mt-0.5">
                    {lang === 'ko' ? `통일 ${selectedHymn.oldNumber}` : `Old #${selectedHymn.oldNumber}`}
                  </span>
                )}
              </div>

              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  {selectedCategory && (
                    <span className="px-2 py-0.5 rounded-full bg-gold-soft text-burgundy text-[11px] font-semibold">
                      {lang === 'ko'
                        ? `${selectedCategory.nameKo} · ${selectedSubsection}`
                        : `${selectedCategory.name} · ${selectedSubsection}`}
                    </span>
                  )}
                  <span className="px-2 py-0.5 rounded-full bg-elevated border border-border font-mono text-[11px] text-ink-secondary">
                    {transposeKeySignature(selectedHymn.keySignature, transpose)} · {selectedHymn.timeSignature}
                  </span>
                  {hymnIsFullScore ? (
                    <span className="px-2 py-0.5 rounded-full bg-burgundy-soft text-burgundy text-[11px] font-semibold">
                      ♪ {lang === 'ko' ? '전체 악보·가사' : 'Full Melody & Lyrics'}
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded-full bg-elevated border border-gold/50 text-ink-secondary text-[11px] font-medium">
                      ♫ {lang === 'ko' ? '피아노·오르간 코드 반주' : 'Chord Accompaniment'}
                    </span>
                  )}
                  {selectedOverlay && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-semibold">
                      {lang === 'ko' ? '개인 가사 저장됨' : 'Custom Lyrics'}
                    </span>
                  )}
                </div>

                <h1 className="font-serif font-bold text-xl sm:text-2xl lg:text-3xl text-ink leading-snug break-words">
                  {selectedHymn.titleKo}
                </h1>
                <p className="font-serif italic text-sm sm:text-base lg:text-lg text-ink-secondary leading-snug break-words">
                  {selectedHymn.titleEn}
                </p>

                {/* Composer / Lyricist / Tune / Year */}
                {(selectedHymn.tuneName || selectedHymn.lyricist || selectedHymn.composer || selectedHymn.year) && (
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 text-xs text-ink-muted">
                    {selectedHymn.tuneName && (
                      <span className="font-mono uppercase tracking-wide text-[11px] text-ink-secondary">
                        {selectedHymn.tuneName}
                      </span>
                    )}
                    {selectedHymn.lyricist && (
                      <span>
                        <strong className="text-ink-secondary font-medium">
                          {lang === 'ko' ? '작사:' : 'Words:'}
                        </strong>{' '}
                        {lang === 'ko' && selectedHymn.lyricistKo
                          ? `${selectedHymn.lyricistKo} (${selectedHymn.lyricist})`
                          : selectedHymn.lyricist}
                      </span>
                    )}
                    {selectedHymn.composer && (
                      <span>
                        <strong className="text-ink-secondary font-medium">
                          {lang === 'ko' ? '작곡:' : 'Music:'}
                        </strong>{' '}
                        {lang === 'ko' && selectedHymn.composerKo
                          ? `${selectedHymn.composerKo} (${selectedHymn.composer})`
                          : selectedHymn.composer}
                      </span>
                    )}
                    {selectedHymn.year && (
                      <span className="font-mono">{selectedHymn.year}</span>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Row 2: Dedicated Action & Sequential Prev/Next Toolbar (flex-wrap, zero clipping!) */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-border/70">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleToggleFavorite(selectedHymn.number)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                    isFav
                      ? 'border-burgundy bg-burgundy-soft text-burgundy'
                      : 'border-border bg-elevated hover:bg-subtle text-ink-secondary'
                  }`}
                  title={lang === 'ko' ? '즐겨찾기 추가/해제' : 'Toggle Favorite'}
                >
                  <Heart size={13} fill={isFav ? 'currentColor' : 'none'} />
                  <span>
                    {isFav
                      ? lang === 'ko'
                        ? '저장됨'
                        : 'Saved'
                      : lang === 'ko'
                        ? '즐겨찾기'
                        : 'Favorite'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsEditingLyrics((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                    isEditingLyrics
                      ? 'border-burgundy bg-burgundy text-white'
                      : 'border-border bg-elevated hover:bg-subtle text-ink-secondary'
                  }`}
                  title={lang === 'ko' ? '가사·코드 입력/편집' : 'Add / Edit Lyrics & Chords'}
                >
                  <PenLine size={13} />
                  <span>{lang === 'ko' ? '가사·코드 편집' : 'Edit Lyrics'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyLyrics}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border bg-elevated hover:bg-subtle text-xs font-medium text-ink-secondary transition-colors"
                  title={lang === 'ko' ? '복사' : 'Copy'}
                >
                  {copied ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                  <span>{copied ? t('reader.copied', lang) : lang === 'ko' ? '복사' : 'Copy'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setOpenBookMode(true)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-gold/60 bg-gold-soft/60 hover:bg-gold-soft text-xs font-semibold text-burgundy transition-colors"
                  title={lang === 'ko' ? '찬송가 책처럼 전체 화면으로 보기' : 'Expand into Open Book View'}
                >
                  <Maximize2 size={13} />
                  <span>{lang === 'ko' ? '악보 크게 보기' : 'Open Book View'}</span>
                </button>
              </div>

              {/* Sequential #N-1 / #N+1 Navigation across 1..645 */}
              <div className="inline-flex items-center rounded-lg border border-border bg-elevated overflow-hidden shrink-0">
                <button
                  type="button"
                  onClick={() => handleStepSequential(-1)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 hover:bg-subtle text-xs font-mono text-ink-secondary whitespace-nowrap"
                  title={
                    lang === 'ko'
                      ? `이전 장 (#${selectedHymn.number > 1 ? selectedHymn.number - 1 : 645})`
                      : `Previous (#${selectedHymn.number > 1 ? selectedHymn.number - 1 : 645})`
                  }
                >
                  <ChevronLeft size={14} />
                  <span>#{selectedHymn.number > 1 ? selectedHymn.number - 1 : 645}</span>
                </button>
                <span className="px-2.5 py-1.5 text-[11px] font-mono font-bold text-burgundy border-x border-border bg-surface whitespace-nowrap">
                  {selectedHymn.number}/{HYMNS.length}
                </span>
                <button
                  type="button"
                  onClick={() => handleStepSequential(1)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 hover:bg-subtle text-xs font-mono text-ink-secondary whitespace-nowrap"
                  title={
                    lang === 'ko'
                      ? `다음 장 (#${selectedHymn.number < 645 ? selectedHymn.number + 1 : 1})`
                      : `Next (#${selectedHymn.number < 645 ? selectedHymn.number + 1 : 1})`
                  }
                >
                  <span>#{selectedHymn.number < 645 ? selectedHymn.number + 1 : 1}</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>

            {/* Row 3: Related Scripture Chips */}
            {selectedHymn.scriptureRefs.length > 0 && (
              <div className="pt-3 border-t border-border/70 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-secondary">
                  <BookOpen size={13} className="text-gold" />
                  <span>{t('hymns.relatedScripture', lang)}:</span>
                </span>
                {selectedHymn.scriptureRefs.map((ref, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onNavigateToVerse(ref.bookId, ref.chapter, ref.verse)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-gold/50 bg-gold-soft/50 hover:bg-gold-soft text-xs font-medium text-burgundy transition-colors"
                    title={lang === 'ko' ? '성경 본문으로 이동' : 'Open in Bible Reader'}
                  >
                    <span>
                      {lang === 'ko'
                        ? ref.labelKo || ref.labelEn || ref.label
                        : ref.labelEn || ref.label || ref.labelKo}
                    </span>
                    <ChevronRight size={12} />
                  </button>
                ))}
              </div>
            )}
          </header>
          )}

          {/* Inline Custom Lyrics & Chords Editor (available for ALL 645 hymns!) */}
          {isEditingLyrics && (
            <CustomLyricsEditor
              hymn={selectedHymn}
              existingOverlay={selectedOverlay}
              lang={lang}
              onSave={handleSaveCustomOverlay}
              onDelete={handleDeleteCustomOverlay}
              onClose={() => setIsEditingLyrics(false)}
            />
          )}

          {/* Interactive Web Audio 4-Part SATB Synthesizer Player */}
          {!openBookMode && (
            <HymnPlayer
              hymn={selectedHymn}
              lang={lang}
              isFullScore={hymnIsFullScore}
              snapshot={playerSnap}
              timbre={timbre}
              tempoScale={tempoScale}
              transpose={transpose}
              volume={volume}
              loop={loop}
              accompaniment={accompaniment}
              voiceMix={voiceMix}
              soloVoice={soloVoice}
              onPlay={() => engineRef.current?.play()}
              onPause={() => engineRef.current?.pause()}
              onStop={() => engineRef.current?.stop()}
              onSeek={(idx) => engineRef.current?.seek(idx)}
              onTestSound={() => engineRef.current?.playTestChord(selectedHymn.keySignature)}
              onTimbreChange={setTimbre}
              onTempoScaleChange={setTempoScale}
              onTransposeChange={setTranspose}
              onVolumeChange={setVolume}
              onLoopToggle={() => setLoop((v) => !v)}
              onAccompanimentToggle={() => setAccompaniment((v) => !v)}
              onToggleVoice={handleToggleVoice}
              onSoloVoiceChange={handleSoloVoiceChange}
              onEnableAllVoices={handleEnableAllVoices}
            />
          )}

          {/* Ornate Hymnal Divider */}
          {!openBookMode && (
            <div className="ornate-divider text-xs font-serif tracking-widest uppercase">
              <Sparkles size={13} />
              <span>
                {lang === 'ko'
                  ? '21세기 새찬송가 4성부 악보 (SATB)'
                  : 'Formal Printed 4-Part SATB Hymnal Page'}
              </span>
              <Sparkles size={13} />
            </div>
          )}

          {/* Formal Printed 새찬송가 4-Part SATB Grand Staff + Book Stanzas */}
          <SheetNotationView
            hymn={selectedHymn}
            lang={lang}
            transpose={transpose}
            activeNoteIndex={playerSnap.noteIndex}
            isPlaying={playerSnap.state === 'playing'}
            voiceMix={voiceMix}
            soloVoice={soloVoice}
            categoryLabelKo={selectedCategory?.nameKo}
            categoryLabelEn={selectedCategory?.name}
            subsectionLabelKo={getHymnSubsectionLabel(selectedHymn.number, 'ko')}
            subsectionLabelEn={getHymnSubsectionLabel(selectedHymn.number, 'en')}
            openBookMode={openBookMode}
            onToggleOpenBook={() => setOpenBookMode((v) => !v)}
            onNavigateToVerse={onNavigateToVerse}
            onSatbNoteClick={handleSatbNoteClick}
            onToggleVoice={handleToggleVoice}
          />

          {/* Clean Copyright-Safe Lyrics Prompt Card when catalog hymn has no custom lyrics yet */}
          {!hymnHasLyrics && (
            <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6 shadow-parchment space-y-3.5">
              <div className="flex items-start gap-3">
                <div className="shrink-0 w-10 h-10 rounded-full bg-gold-soft border border-gold/50 flex items-center justify-center text-burgundy">
                  <FileText size={18} />
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <h2 className="font-serif font-bold text-base sm:text-lg text-ink">
                    {lang === 'ko'
                      ? `새찬송가 ${selectedHymn.number}장 가사 추가 · 유튜브 찬양 듣기`
                      : `Add Personal Lyrics or Listen to Hymn #${selectedHymn.number}`}
                  </h2>
                  <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    {lang === 'ko'
                      ? '위의 반주 재생기에서 이 찬송의 조성에 맞춘 피아노·오르간 코드 반주를 바로 들으실 수 있습니다. 저작권 보호를 위해 본문 가사는 직접 입력하거나 일괄 가져오기(JSON/TXT)로 개인 보관하실 수 있습니다.'
                      : 'Play the key-matched liturgical piano/organ accompaniment above right away. To respect 21st-Century Korean Hymnal copyright, verbatim lyrics are not bundled for this entry—add your own personal lyrics below, bulk-import a local TXT/JSON file, or listen to recordings on YouTube.'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setIsEditingLyrics(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-burgundy hover:bg-burgundy-hover text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors"
                >
                  <PenLine size={14} />
                  <span>
                    {lang === 'ko' ? '가사 · 코드 입력하기' : 'Add Lyrics & Chords'}
                  </span>
                </button>

                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-burgundy/40 bg-burgundy-soft/70 hover:bg-burgundy-soft text-xs sm:text-sm font-semibold text-burgundy transition-colors"
                >
                  <span>
                    {lang === 'ko'
                      ? `유튜브에서 ${selectedHymn.number}장 듣기`
                      : `Listen on YouTube (#${selectedHymn.number})`}
                  </span>
                  <ExternalLink size={13} />
                </a>

                <button
                  type="button"
                  onClick={() => setShowBulkImport(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border bg-elevated hover:bg-subtle text-xs font-medium text-ink transition-colors"
                >
                  <Upload size={13} className="text-burgundy" />
                  <span>
                    {lang === 'ko' ? 'JSON / TXT 일괄 가져오기' : 'Bulk Import'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setOnlyFullAudio(true);
                    setActiveRangeId('all');
                    setActiveCategory('all');
                    setQuery('');
                    setMobileShowList(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gold/60 bg-gold-soft/50 hover:bg-gold-soft text-xs font-semibold text-burgundy transition-colors"
                >
                  <span>♪</span>
                  <span>
                    {lang === 'ko'
                      ? `전체 멜로디·가사 ${FULL_AUDIO_HYMN_COUNT}곡 보기`
                      : `Browse ${FULL_AUDIO_HYMN_COUNT} Full Melodies`}
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* Personal Devotional Note (if saved by user) */}
          {selectedOverlay?.notes && (
            <section className="rounded-xl border border-gold/50 bg-gold-soft/30 p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-burgundy">
                <PenLine size={13} />
                <span>{lang === 'ko' ? '내 묵상 메모' : 'Personal Worship Note'}</span>
              </div>
              <p className="text-sm text-ink whitespace-pre-wrap leading-relaxed">
                {selectedOverlay.notes}
              </p>
            </section>
          )}

          {/* Historical Heritage / Classification Note */}
          {(selectedHymn.historyNote || selectedHymn.historyNoteKo) && (
            <section className="rounded-xl border border-border bg-elevated/60 p-4 sm:p-5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-burgundy">
                  <Info size={14} className="text-gold" />
                  <span>{lang === 'ko' ? '찬송가 배경 및 분류' : 'Hymn Heritage & Classification'}</span>
                </div>
                {customOverlayCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowBulkImport(true)}
                    className="text-[11px] font-medium text-burgundy hover:underline"
                  >
                    {lang === 'ko'
                      ? `개인 가사 ${customOverlayCount}곡 관리`
                      : `Manage ${customOverlayCount} Custom`}
                  </button>
                )}
              </div>
              <p className="text-sm leading-relaxed text-ink-secondary">
                {lang === 'ko'
                  ? selectedHymn.historyNoteKo || selectedHymn.historyNote
                  : selectedHymn.historyNote || selectedHymn.historyNoteKo}
              </p>
              {lang === 'ko' && selectedHymn.historyNote && selectedHymn.historyNoteKo && (
                <p className="text-xs leading-relaxed text-ink-muted italic pt-1 border-t border-border/60">
                  {selectedHymn.historyNote}
                </p>
              )}
              {lang === 'en' && selectedHymn.historyNoteKo && selectedHymn.historyNote && (
                <p className="text-xs leading-relaxed text-ink-muted pt-1 border-t border-border/60">
                  {selectedHymn.historyNoteKo}
                </p>
              )}
            </section>
          )}

          {/* Footer Sequential Navigation Bar */}
          <footer className="flex flex-wrap items-center justify-between gap-3 pt-2 pb-4 text-xs text-ink-muted">
            <button
              type="button"
              onClick={() => handleStepSequential(-1)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border bg-surface hover:bg-elevated text-ink-secondary font-medium transition-colors"
            >
              <ChevronLeft size={14} />
              <span>
                {lang === 'ko'
                  ? `이전 (${selectedHymn.number > 1 ? selectedHymn.number - 1 : 645}장)`
                  : `Prev (#${selectedHymn.number > 1 ? selectedHymn.number - 1 : 645})`}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                playerSnap.state === 'playing'
                  ? engineRef.current?.pause()
                  : engineRef.current?.play()
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-burgundy-soft text-burgundy hover:bg-burgundy hover:text-white font-medium transition-colors"
            >
              <Play size={13} />
              <span>
                {playerSnap.state === 'playing'
                  ? t('hymns.pause', lang)
                  : lang === 'ko'
                    ? '찬송가 반주 듣기'
                    : 'Listen to Accompaniment'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleStepSequential(1)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border bg-surface hover:bg-elevated text-ink-secondary font-medium transition-colors"
            >
              <span>
                {lang === 'ko'
                  ? `다음 (${selectedHymn.number < 645 ? selectedHymn.number + 1 : 1}장)`
                  : `Next (#${selectedHymn.number < 645 ? selectedHymn.number + 1 : 1})`}
              </span>
              <ChevronRight size={14} />
            </button>
          </footer>
        </div>
      </main>

      {/* Bulk Import / Export Modal */}
      {showBulkImport && (
        <BulkHymnImportModal
          lang={lang}
          overlays={customOverlays}
          onImported={(next) => setCustomOverlays(next)}
          onClose={() => setShowBulkImport(false)}
        />
      )}
    </div>
  );
};

export default HymnBookView;
