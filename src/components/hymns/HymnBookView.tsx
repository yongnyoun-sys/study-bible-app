import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  FileText,
  Hash,
  Heart,
  Info,
  ListMusic,
  Minus,
  Music,
  PenLine,
  Play,
  Plus,
  Search,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import type { Hymn, HymnNote, UiLanguage } from '../../../shared/types';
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
import { HymnPlayer } from './HymnPlayer';
import { SheetNotationView } from './SheetNotationView';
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
    return 305; // Amazing Grace (나 같은 죄인 살리신) as welcoming default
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
  const [copied, setCopied] = useState<boolean>(false);

  // Custom local lyrics & chords overlays (localStorage)
  const [customOverlays, setCustomOverlays] = useState<Record<number, CustomHymnOverlay>>(() =>
    loadCustomHymnOverlays()
  );
  const [isEditingLyrics, setIsEditingLyrics] = useState<boolean>(false);
  const [showBulkImport, setShowBulkImport] = useState<boolean>(false);

  // Audio Synthesizer State
  const engineRef = useRef<HymnAudioEngine | null>(null);
  const [timbre, setTimbre] = useState<HymnTimbre>('piano');
  const [tempoScale, setTempoScale] = useState<number>(1.0);
  const [transpose, setTranspose] = useState<number>(0);
  const [volume, setVolume] = useState<number>(0.72);
  const [loop, setLoop] = useState<boolean>(false);
  const [accompaniment, setAccompaniment] = useState<boolean>(true);
  const [playerSnap, setPlayerSnap] = useState<HymnPlayerSnapshot>({
    state: 'stopped',
    noteIndex: -1,
    totalNotes: 0,
    elapsedBeats: 0,
    totalBeats: 0,
    currentNote: null,
    currentChord: null,
  });

  const baseSelectedHymn: Hymn = useMemo(() => {
    return getHymnByNumber(selectedNumber) ?? HYMNS[0];
  }, [selectedNumber]);

  const selectedOverlay = customOverlays[baseSelectedHymn.number];
  const selectedHymn: Hymn = useMemo(() => {
    return getEffectiveHymn(baseSelectedHymn, customOverlays);
  }, [baseSelectedHymn, customOverlays]);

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

  // Reset pagination chunk when filters change
  useEffect(() => {
    setVisibleLimit(INITIAL_VISIBLE_LIMIT);
  }, [query, activeRangeId, activeCategory, onlyFavorites, onlyFullAudio]);

  // Close inline lyrics editor when switching hymn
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

  // Load melody whenever hymn changes
  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;
    setTranspose(0);
    engine.setTranspose(0);
    engine.load(selectedHymn.melody, selectedHymn.tempo);
  }, [selectedHymn.number, selectedHymn.melody, selectedHymn.tempo]);

  // Sync audio parameters to engine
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

  const handleSelectHymn = (hymnNum: number) => {
    setSelectedNumber(hymnNum);
    setMobileShowList(false);
    setShowKeypad(false);
    setKeypadError('');
  };

  const handleNoteClick = (noteIndex: number, note: HymnNote) => {
    const engine = engineRef.current;
    if (!engine) return;
    if (playerSnap.state === 'playing') {
      engine.seek(noteIndex);
    } else {
      engine.seek(noteIndex);
      engine.previewNote(note.pitch, note.chord ?? playerSnap.currentChord ?? undefined);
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

  // Sequential #N-1 / #N+1 stepping across 1..645 (or filtered audio/favorites when filtered)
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
  const hymnHasAudio = hasFullAudio(selectedHymn);
  const hymnHasLyrics = selectedHymn.verses.length > 0 || Boolean(selectedHymn.chorus);
  const customOverlayCount = Object.keys(customOverlays).length;

  const keypadPreview = useMemo(() => {
    if (!keypadInput) return null;
    const nVal = parseInt(keypadInput, 10);
    if (Number.isNaN(nVal) || nVal < 1 || nVal > 645) return null;
    return getHymnByNumber(nVal) ?? null;
  }, [keypadInput]);

  return (
    <div className="flex flex-col lg:flex-row h-full min-h-0 bg-canvas text-ink overflow-hidden">
      {/* Mobile Header Bar to toggle directory */}
      <div className="lg:hidden flex items-center justify-between gap-2 px-4 py-2.5 border-b border-border bg-surface">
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

      {/* LEFT SIDEBAR: Complete 1-645 Hymn Directory */}
      <aside
        className={`${
          mobileShowList ? 'flex' : 'hidden'
        } lg:flex flex-col w-full lg:w-80 xl:w-96 shrink-0 border-r border-border bg-surface/95 min-h-0`}
      >
        {/* Directory Title & Quick Actions */}
        <div className="p-3.5 border-b border-border space-y-2.5 bg-elevated/40">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-burgundy text-white flex items-center justify-center shadow-sm shrink-0">
                <Music size={17} />
              </div>
              <div className="min-w-0">
                <h2 className="font-serif font-bold text-base sm:text-lg leading-tight text-ink truncate">
                  {t('hymns.title', lang)}
                </h2>
                <p className="text-[11px] text-ink-muted truncate">
                  {lang === 'ko'
                    ? `21세기 새찬송가 전곡 1–645장 · 반주 ${FULL_AUDIO_HYMN_COUNT}곡`
                    : `Complete #1–#645 · ${FULL_AUDIO_HYMN_COUNT} Full Audio Classics`}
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
                  placeholder={lang === 'ko' ? '1~645 번호 입력 (예: 305)' : 'Enter #1–645 (e.g. 305)'}
                  className="flex-1 px-2.5 py-1.5 rounded-lg border border-border bg-canvas text-sm font-mono font-semibold text-ink outline-none focus:border-burgundy"
                />
                <button
                  type="button"
                  onClick={() => handleKeypadSubmit()}
                  className="px-3 py-1.5 rounded-lg bg-burgundy hover:bg-burgundy-hover text-white text-xs font-semibold"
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

              {/* 0-9 Tactile Hymnal Keypad */}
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

              {/* Popular Quick Picks including 1 & 645 */}
              <div className="flex flex-wrap items-center gap-1 pt-1 border-t border-border/70">
                <span className="text-[10px] text-ink-muted mr-1">
                  {lang === 'ko' ? '바로가기:' : 'Quick:'}
                </span>
                {[1, 8, 79, 109, 115, 288, 305, 369, 413, 563, 585, 645].map((num) => (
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
              className="w-full pl-9 pr-8 py-2 rounded-lg border border-border bg-surface text-sm text-ink placeholder:text-ink-muted outline-none focus:border-burgundy transition-colors"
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
                  className={`px-2 py-1 rounded-md text-[11px] font-mono font-semibold transition-colors ${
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

          {/* Quick Filters: Full Audio & Sheet Music, Favorites, Section Dropdown */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setOnlyFullAudio((v) => !v)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors ${
                onlyFullAudio
                  ? 'bg-burgundy text-white shadow-sm'
                  : 'bg-gold-soft/70 border border-gold/50 text-burgundy hover:bg-gold-soft'
              }`}
            >
              <span>♪</span>
              <span>
                {lang === 'ko'
                  ? `악보·반주 (${FULL_AUDIO_HYMN_COUNT})`
                  : `Full Audio & Sheet (${FULL_AUDIO_HYMN_COUNT})`}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setOnlyFavorites((v) => !v)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors ${
                onlyFavorites
                  ? 'bg-gold text-white shadow-sm'
                  : 'bg-surface border border-border text-ink-secondary hover:bg-subtle'
              }`}
            >
              <Heart size={11} fill={onlyFavorites ? 'currentColor' : 'none'} />
              <span>
                {lang === 'ko' ? '즐겨찾기' : 'Favorites'} ({favoritesList.length})
              </span>
            </button>

            <select
              value={activeCategory}
              onChange={(e) => setActiveCategory(e.target.value)}
              aria-label={lang === 'ko' ? '찬송가 부문 선택' : 'Filter by official section'}
              className="flex-1 min-w-[120px] px-2 py-1 rounded-lg border border-border bg-surface text-[11px] font-medium text-ink outline-none focus:border-burgundy"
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

          {/* Match count bar */}
          <div className="flex items-center justify-between text-[11px] text-ink-muted pt-0.5">
            <span>
              {lang === 'ko'
                ? `${filteredHymns.length}곡 표시 중`
                : `Showing ${filteredHymns.length} of ${HYMNS.length} hymns`}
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
                {lang === 'ko' ? '필터 초기화' : 'Reset'}
              </button>
            )}
          </div>
        </div>

        {/* Scrollable 1–645 Hymn List */}
        <div className="flex-1 overflow-y-auto divide-y divide-border/70">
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
                const hAudio = hasFullAudio(h);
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
                      className={`shrink-0 w-11 pt-0.5 text-center rounded-lg border py-1 ${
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

                    {/* Titles & Badges */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-serif font-semibold text-[14.5px] leading-snug text-ink truncate">
                          {h.titleKo}
                        </span>
                        {hAudio && (
                          <span
                            className="shrink-0 inline-flex items-center justify-center px-1.5 py-0.5 rounded bg-gold-soft text-burgundy text-[10px] font-bold leading-none"
                            title={lang === 'ko' ? '피아노/오르간 반주 및 악보 포함' : 'Full Audio & Sheet Music'}
                          >
                            ♪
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
                      <div className="text-xs text-ink-secondary truncate mt-0.5">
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
                  <div className="flex items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => setVisibleLimit((n) => n + 150)}
                      className="px-3 py-1.5 rounded-lg border border-border bg-surface hover:bg-subtle text-xs font-medium text-ink"
                    >
                      {lang === 'ko' ? '150곡 더 보기' : 'Load 150 More'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setVisibleLimit(HYMNS.length)}
                      className="px-3 py-1.5 rounded-lg bg-burgundy-soft text-burgundy hover:bg-burgundy hover:text-white text-xs font-medium transition-colors"
                    >
                      {lang === 'ko'
                        ? `전체 ${filteredHymns.length}곡 보기`
                        : `Show All ${filteredHymns.length}`}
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
          mobileShowList ? 'hidden lg:block' : 'block'
        } flex-1 min-w-0 overflow-y-auto`}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5">
          {/* Hymnal Page Masthead Card */}
          <header className="rounded-2xl border border-border-strong/70 bg-surface p-5 sm:p-6 shadow-parchment relative overflow-hidden">
            {/* Subtle cloth-bound gold trim line along top */}
            <div
              className="absolute inset-x-0 top-0 h-1 opacity-85"
              style={{
                background:
                  'linear-gradient(90deg, var(--accent-burgundy), var(--accent-gold), var(--accent-burgundy))',
              }}
            />

            <div className="flex flex-wrap items-start justify-between gap-4">
              {/* Number Emblem & Titles */}
              <div className="flex items-start gap-4 min-w-0 flex-1">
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

                <div className="min-w-0 flex-1 space-y-1">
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
                    {hymnHasAudio && (
                      <span className="px-2 py-0.5 rounded-full bg-burgundy-soft text-burgundy text-[11px] font-semibold">
                        ♪ {lang === 'ko' ? '악보·반주' : 'Full Audio'}
                      </span>
                    )}
                    {selectedOverlay && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-semibold">
                        {lang === 'ko' ? '개인 가사 저장됨' : 'Custom Lyrics'}
                      </span>
                    )}
                  </div>

                  <h1 className="font-serif font-bold text-2xl sm:text-3xl text-ink leading-tight">
                    {selectedHymn.titleKo}
                  </h1>
                  <p className="font-serif italic text-base sm:text-lg text-ink-secondary">
                    {selectedHymn.titleEn}
                  </p>

                  {/* Composer / Lyricist / Tune / Year */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-ink-muted">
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
                </div>
              </div>

              {/* Action Buttons: Favorite, Edit Lyrics, Copy, Sequential Prev/Next (#N-1 / #N+1) */}
              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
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
                  <Heart size={14} fill={isFav ? 'currentColor' : 'none'} />
                  <span className="hidden sm:inline">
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
                  <span className="hidden sm:inline">
                    {lang === 'ko' ? '가사 편집' : 'Edit'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyLyrics}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border bg-elevated hover:bg-subtle text-xs font-medium text-ink-secondary transition-colors"
                  title={lang === 'ko' ? '복사' : 'Copy'}
                >
                  {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                </button>

                {/* Sequential #N-1 / #N+1 Navigation across 1..645 */}
                <div className="inline-flex items-center rounded-lg border border-border bg-elevated overflow-hidden">
                  <button
                    type="button"
                    onClick={() => handleStepSequential(-1)}
                    className="inline-flex items-center gap-0.5 px-2 py-1.5 hover:bg-subtle text-xs font-mono text-ink-secondary"
                    title={
                      lang === 'ko'
                        ? `이전 장 (#${selectedHymn.number > 1 ? selectedHymn.number - 1 : 645})`
                        : `Previous (#${selectedHymn.number > 1 ? selectedHymn.number - 1 : 645})`
                    }
                  >
                    <ChevronLeft size={14} />
                    <span className="hidden sm:inline">
                      #{selectedHymn.number > 1 ? selectedHymn.number - 1 : 645}
                    </span>
                  </button>
                  <span className="px-2 py-1.5 text-[11px] font-mono font-bold text-burgundy border-x border-border bg-surface">
                    {selectedHymn.number}/{HYMNS.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleStepSequential(1)}
                    className="inline-flex items-center gap-0.5 px-2 py-1.5 hover:bg-subtle text-xs font-mono text-ink-secondary"
                    title={
                      lang === 'ko'
                        ? `다음 장 (#${selectedHymn.number < 645 ? selectedHymn.number + 1 : 1})`
                        : `Next (#${selectedHymn.number < 645 ? selectedHymn.number + 1 : 1})`
                    }
                  >
                    <span className="hidden sm:inline">
                      #{selectedHymn.number < 645 ? selectedHymn.number + 1 : 1}
                    </span>
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* Related Scripture Chips */}
            {selectedHymn.scriptureRefs.length > 0 && (
              <div className="mt-4 pt-3.5 border-t border-border/80 flex flex-wrap items-center gap-2">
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

          {/* Interactive Synthesizer Player (when melody is present) */}
          {hymnHasAudio && (
            <HymnPlayer
              hymn={selectedHymn}
              lang={lang}
              snapshot={playerSnap}
              timbre={timbre}
              tempoScale={tempoScale}
              transpose={transpose}
              volume={volume}
              loop={loop}
              accompaniment={accompaniment}
              onPlay={() => engineRef.current?.play()}
              onPause={() => engineRef.current?.pause()}
              onStop={() => engineRef.current?.stop()}
              onSeek={(idx) => engineRef.current?.seek(idx)}
              onTimbreChange={setTimbre}
              onTempoScaleChange={setTempoScale}
              onTransposeChange={setTranspose}
              onVolumeChange={setVolume}
              onLoopToggle={() => setLoop((v) => !v)}
              onAccompanimentToggle={() => setAccompaniment((v) => !v)}
            />
          )}

          {/* Compact Transpose Bar for Custom-Lyrics Hymns without Audio */}
          {!hymnHasAudio && hymnHasLyrics && (
            <div className="rounded-xl border border-border bg-elevated/70 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-medium text-ink-secondary">
                {lang === 'ko' ? '개인 저장된 찬송가 가사 및 코드' : 'Saved Personal Lyrics & Chords'}
              </span>
              <div className="flex items-center gap-1.5">
                <span className="text-ink-muted">{t('hymns.transpose', lang)}:</span>
                <div className="inline-flex items-center rounded-md border border-border bg-surface overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setTranspose((v) => Math.max(-5, v - 1))}
                    disabled={transpose <= -5}
                    className="px-2 py-1 hover:bg-elevated disabled:opacity-35"
                  >
                    <Minus size={12} />
                  </button>
                  <span className="px-2.5 py-1 font-mono font-semibold text-ink border-x border-border">
                    {transposeKeySignature(selectedHymn.keySignature, transpose)}
                    {transpose !== 0 && (
                      <span className="text-burgundy ml-1">
                        ({transpose > 0 ? `+${transpose}` : transpose})
                      </span>
                    )}
                  </span>
                  <button
                    type="button"
                    onClick={() => setTranspose((v) => Math.min(5, v + 1))}
                    disabled={transpose >= 5}
                    className="px-2 py-1 hover:bg-elevated disabled:opacity-35"
                  >
                    <Plus size={12} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Ornate Hymnal Divider */}
          <div className="ornate-divider text-xs font-serif tracking-widest uppercase">
            <Sparkles size={13} />
            <span>
              {hymnHasAudio
                ? lang === 'ko'
                  ? '찬송 악보 및 가사'
                  : 'Score & Stanzas'
                : hymnHasLyrics
                  ? lang === 'ko'
                    ? '찬송 가사 및 코드'
                    : 'Lyrics & Chords'
                  : lang === 'ko'
                    ? '21세기 새찬송가 수록 정보'
                    : '21st-Century Hymnal Entry'}
            </span>
            <Sparkles size={13} />
          </div>

          {/* Score + Lyrics OR Clean Copyright-Safe Catalog Card */}
          {hymnHasAudio || hymnHasLyrics ? (
            <SheetNotationView
              hymn={selectedHymn}
              lang={lang}
              transpose={transpose}
              activeNoteIndex={playerSnap.noteIndex}
              isPlaying={playerSnap.state === 'playing'}
              onNoteClick={handleNoteClick}
            />
          ) : (
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-parchment text-center space-y-4">
              <div className="w-12 h-12 mx-auto rounded-full bg-gold-soft border border-gold/50 flex items-center justify-center text-burgundy">
                <FileText size={22} />
              </div>

              <div className="space-y-1.5 max-w-xl mx-auto">
                <h2 className="font-serif font-bold text-xl text-ink">
                  {lang === 'ko'
                    ? `새찬송가 ${selectedHymn.number}장 · ${selectedHymn.titleKo}`
                    : `Hymn #${selectedHymn.number} — ${selectedHymn.titleEn}`}
                </h2>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {lang === 'ko'
                    ? '21세기 새찬송가 저작권 보호를 위해 이 장의 가사 본문은 기본 수록되어 있지 않습니다. 개인 예배·묵상용 가사와 코드를 직접 입력하거나 파일로 일괄 가져와 브라우저에 안전하게 보관할 수 있습니다.'
                    : 'To respect 21st-Century Korean Hymnal copyright, verbatim lyrics for this entry are not bundled by default. You can add your own personal lyrics & chords below or bulk-import a local TXT/JSON hymnal file into browser storage.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setIsEditingLyrics(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-burgundy hover:bg-burgundy-hover text-white text-sm font-semibold shadow-sm transition-colors"
                >
                  <PenLine size={15} />
                  <span>
                    {lang === 'ko' ? '가사 · 코드 입력하기' : 'Add Lyrics & Chords'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowBulkImport(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-border bg-elevated hover:bg-subtle text-sm font-medium text-ink transition-colors"
                >
                  <Upload size={15} className="text-burgundy" />
                  <span>
                    {lang === 'ko' ? 'JSON / TXT 일괄 가져오기' : 'Bulk Import (JSON/TXT)'}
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
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-gold/60 bg-gold-soft/50 hover:bg-gold-soft text-xs font-semibold text-burgundy transition-colors"
                >
                  <span>♪</span>
                  <span>
                    {lang === 'ko'
                      ? `반주·악보 수록곡 ${FULL_AUDIO_HYMN_COUNT}선 보기`
                      : `Browse ${FULL_AUDIO_HYMN_COUNT} Full Audio Classics`}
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
              <div className="flex items-center justify-between gap-2">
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
          <footer className="flex flex-wrap items-center justify-between gap-3 pt-2 pb-6 text-xs text-ink-muted">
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

            {hymnHasAudio ? (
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
            ) : (
              <button
                type="button"
                onClick={() => setIsEditingLyrics(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-burgundy-soft text-burgundy hover:bg-burgundy hover:text-white font-medium transition-colors"
              >
                <PenLine size={13} />
                <span>
                  {lang === 'ko' ? '가사 · 코드 입력' : 'Add / Edit Lyrics'}
                </span>
              </button>
            )}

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
