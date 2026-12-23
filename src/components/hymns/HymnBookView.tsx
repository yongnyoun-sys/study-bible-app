import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Hash,
  Heart,
  Info,
  ListMusic,
  Music,
  Play,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import type { Hymn, HymnNote, UiLanguage } from '../../../shared/types';
import { HYMNS, HYMN_CATEGORIES, getHymnByNumber, searchHymns } from '../../data/hymns';
import { t } from '../../lib/i18n';
import {
  HymnAudioEngine,
  type HymnPlayerSnapshot,
  type HymnTimbre,
  transposeKeySignature,
} from '../../lib/hymnAudio';
import { HymnPlayer } from './HymnPlayer';
import { SheetNotationView } from './SheetNotationView';

export interface HymnBookViewProps {
  lang: UiLanguage;
  onNavigateToVerse: (bookId: number, chapter: number, verse?: number) => void;
  favoriteHymns?: number[];
  onToggleFavorite?: (hymnNumber: number) => void;
  initialHymnNumber?: number;
}

const DEFAULT_FAVORITES = [1, 8, 305, 369, 413];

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
    return 305; // Amazing Grace (나 같은 죄인 살리신) as a warm default
  });

  // Sync if parent navigates to a specific hymn (e.g. from global quick search)
  useEffect(() => {
    if (initialHymnNumber !== undefined) {
      const found = getHymnByNumber(initialHymnNumber);
      if (found) setSelectedNumber(found.number);
    }
  }, [initialHymnNumber]);

  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [onlyFavorites, setOnlyFavorites] = useState<boolean>(false);
  const [showKeypad, setShowKeypad] = useState<boolean>(false);
  const [keypadInput, setKeypadInput] = useState<string>('');
  const [keypadError, setKeypadError] = useState<string>('');
  const [mobileShowList, setMobileShowList] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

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

  const selectedHymn: Hymn = useMemo(() => {
    return HYMNS.find((h) => h.number === selectedNumber) ?? HYMNS[0];
  }, [selectedNumber]);

  const filteredHymns = useMemo(() => {
    return searchHymns(
      query,
      activeCategory,
      onlyFavorites ? favoritesSet : undefined
    );
  }, [query, activeCategory, onlyFavorites, favoritesSet]);

  const currentIdxInFiltered = useMemo(() => {
    return filteredHymns.findIndex((h) => h.number === selectedHymn.number);
  }, [filteredHymns, selectedHymn.number]);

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
  }, [selectedHymn]);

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
    const found = getHymnByNumber(num);
    if (found) {
      setSelectedNumber(found.number);
      setKeypadInput('');
      setKeypadError('');
      setShowKeypad(false);
      setMobileShowList(false);
    } else {
      setKeypadError(
        lang === 'ko'
          ? `${num}장은 현재 수록되지 않았습니다.`
          : `Hymn #${num} is not in this edition.`
      );
    }
  };

  const handleStepHymn = (dir: -1 | 1) => {
    const list = filteredHymns.length > 0 ? filteredHymns : HYMNS;
    const idx = list.findIndex((h) => h.number === selectedHymn.number);
    const nextIdx =
      idx === -1
        ? 0
        : (idx + dir + list.length) % list.length;
    setSelectedNumber(list[nextIdx].number);
  };

  const handleCopyLyrics = () => {
    const lines: string[] = [
      `찬송가 ${selectedHymn.number}장 — ${selectedHymn.titleKo} (${selectedHymn.titleEn})`,
      '',
    ];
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
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(lines.join('\n')).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const selectedCategory = HYMN_CATEGORIES.find((c) => c.id === selectedHymn.categoryId);
  const isFav = favoritesSet.has(selectedHymn.number);
  const keypadPreview = useMemo(() => {
    if (!keypadInput) return null;
    const nVal = parseInt(keypadInput, 10);
    if (Number.isNaN(nVal)) return null;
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
                ? `찬송가 목차 (${filteredHymns.length}곡)`
                : `Hymn Index (${filteredHymns.length})`}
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
            title={lang === 'ko' ? '번호 바로가기' : 'Quick Number Jump'}
          >
            <Hash size={15} />
          </button>
        </div>
      </div>

      {/* LEFT SIDEBAR: Hymn Directory */}
      <aside
        className={`${
          mobileShowList ? 'flex' : 'hidden'
        } lg:flex flex-col w-full lg:w-80 xl:w-96 shrink-0 border-r border-border bg-surface/95 min-h-0`}
      >
        {/* Directory Title & Quick Number Jump Button */}
        <div className="p-4 border-b border-border space-y-3 bg-elevated/40">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-burgundy text-white flex items-center justify-center shadow-sm">
                <Music size={17} />
              </div>
              <div>
                <h2 className="font-serif font-bold text-lg leading-tight text-ink">
                  {t('hymns.title', lang)}
                </h2>
                <p className="text-[11px] text-ink-muted">
                  {lang === 'ko'
                    ? `새찬송가 클래식 ${HYMNS.length}선 · 영한 대조`
                    : `${HYMNS.length} Classic Korean & English Hymns`}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowKeypad((v) => !v);
                setKeypadError('');
              }}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                showKeypad
                  ? 'border-burgundy bg-burgundy text-white'
                  : 'border-border bg-surface hover:bg-subtle text-ink-secondary'
              }`}
              title={lang === 'ko' ? '번호 키패드로 바로 이동' : 'Quick Number Keypad'}
            >
              <Hash size={13} />
              <span>{lang === 'ko' ? '번호 이동' : 'Jump'}</span>
            </button>
          </div>

          {/* Quick Number Keypad Popover */}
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
                  placeholder={lang === 'ko' ? '장 번호 입력 (예: 305)' : 'Enter # (e.g. 305)'}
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

              {/* Popular Quick Picks */}
              <div className="flex flex-wrap items-center gap-1 pt-1 border-t border-border/70">
                <span className="text-[10px] text-ink-muted mr-1">
                  {lang === 'ko' ? '인기:' : 'Quick:'}
                </span>
                {[1, 8, 109, 115, 288, 305, 369, 413, 563, 585].map((num) => (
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

          {/* Category & Favorites Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setOnlyFavorites(false);
              }}
              className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                activeCategory === 'all' && !onlyFavorites
                  ? 'bg-burgundy text-white shadow-sm'
                  : 'bg-surface border border-border text-ink-secondary hover:bg-subtle'
              }`}
            >
              {lang === 'ko' ? `전체 (${HYMNS.length})` : `All (${HYMNS.length})`}
            </button>

            <button
              type="button"
              onClick={() => setOnlyFavorites((v) => !v)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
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

            {HYMN_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(active ? 'all' : cat.id)}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                    active
                      ? 'bg-burgundy text-white shadow-sm'
                      : 'bg-surface border border-border text-ink-secondary hover:bg-subtle'
                  }`}
                >
                  {lang === 'ko' ? cat.nameKo : cat.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Hymn List */}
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
                  setActiveCategory('all');
                  setOnlyFavorites(false);
                }}
                className="text-xs font-medium text-burgundy hover:underline"
              >
                {lang === 'ko' ? '필터 초기화' : 'Reset filters'}
              </button>
            </div>
          ) : (
            filteredHymns.map((h) => {
              const isSelected = h.number === selectedHymn.number;
              const hFav = favoritesSet.has(h.number);
              return (
                <div
                  key={h.number}
                  onClick={() => handleSelectHymn(h.number)}
                  className={`group flex items-start gap-3 px-3.5 py-3 cursor-pointer transition-colors border-l-4 ${
                    isSelected
                      ? 'bg-burgundy-soft'
                      : 'hover:bg-elevated/70'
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

                  {/* Titles & Meta */}
                  <div className="flex-1 min-w-0">
                    <div className="font-serif font-semibold text-[15px] leading-snug text-ink truncate">
                      {h.titleKo}
                    </div>
                    <div className="text-xs text-ink-secondary truncate mt-0.5">
                      {h.titleEn}
                    </div>
                    <div className="flex items-center gap-2 mt-1 text-[11px] text-ink-muted">
                      <span className="font-mono">{h.keySignature}</span>
                      <span>·</span>
                      <span className="font-mono">{h.timeSignature}</span>
                      {h.tuneName && (
                        <>
                          <span>·</span>
                          <span className="truncate">{h.tuneName}</span>
                        </>
                      )}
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
                        : 'text-ink-muted opacity-40 group-hover:opacity-100 hover:text-burgundy'
                    }`}
                    title={lang === 'ko' ? '즐겨찾기' : 'Toggle Favorite'}
                  >
                    <Heart size={14} fill={hFav ? 'currentColor' : 'none'} />
                  </button>
                </div>
              );
            })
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
                        {lang === 'ko' ? selectedCategory.nameKo : selectedCategory.name}
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded-full bg-elevated border border-border font-mono text-[11px] text-ink-secondary">
                      {transposeKeySignature(selectedHymn.keySignature, transpose)} · {selectedHymn.timeSignature}
                    </span>
                    {selectedHymn.tuneName && (
                      <span className="text-[11px] font-mono text-ink-muted uppercase tracking-wide">
                        {selectedHymn.tuneName}
                      </span>
                    )}
                  </div>

                  <h1 className="font-serif font-bold text-2xl sm:text-3xl text-ink leading-tight">
                    {selectedHymn.titleKo}
                  </h1>
                  <p className="font-serif italic text-base sm:text-lg text-ink-secondary">
                    {selectedHymn.titleEn}
                  </p>

                  {/* Composer / Lyricist / Year */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-ink-muted">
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

              {/* Action Buttons: Favorite, Copy, Prev/Next */}
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => handleToggleFavorite(selectedHymn.number)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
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
                        ? '즐겨찾기됨'
                        : 'Saved'
                      : lang === 'ko'
                        ? '즐겨찾기'
                        : 'Favorite'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyLyrics}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border bg-elevated hover:bg-subtle text-xs font-medium text-ink-secondary transition-colors"
                  title={lang === 'ko' ? '가사 복사' : 'Copy lyrics'}
                >
                  {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                  <span className="hidden sm:inline">
                    {copied
                      ? t('reader.copied', lang)
                      : lang === 'ko'
                        ? '복사'
                        : 'Copy'}
                  </span>
                </button>

                <div className="inline-flex items-center rounded-lg border border-border bg-elevated overflow-hidden">
                  <button
                    type="button"
                    onClick={() => handleStepHymn(-1)}
                    className="p-1.5 hover:bg-subtle text-ink-secondary"
                    title={lang === 'ko' ? '이전 찬송가' : 'Previous Hymn'}
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <span className="px-1.5 text-[11px] font-mono text-ink-muted border-x border-border">
                    {currentIdxInFiltered >= 0
                      ? `${currentIdxInFiltered + 1}/${filteredHymns.length}`
                      : `${selectedHymn.number}장`}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleStepHymn(1)}
                    className="p-1.5 hover:bg-subtle text-ink-secondary"
                    title={lang === 'ko' ? '다음 찬송가' : 'Next Hymn'}
                  >
                    <ChevronRight size={16} />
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

          {/* Interactive Synthesizer Accompaniment Player */}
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

          {/* Ornate Hymnal Divider */}
          <div className="ornate-divider text-xs font-serif tracking-widest uppercase">
            <Sparkles size={13} />
            <span>{lang === 'ko' ? '찬송 악보 및 가사' : 'Score & Stanzas'}</span>
            <Sparkles size={13} />
          </div>

          {/* Sheet Music & Bilingual Lyrics + Chords */}
          <SheetNotationView
            hymn={selectedHymn}
            lang={lang}
            transpose={transpose}
            activeNoteIndex={playerSnap.noteIndex}
            isPlaying={playerSnap.state === 'playing'}
            onNoteClick={handleNoteClick}
          />

          {/* Historical Heritage Note */}
          {(selectedHymn.historyNote || selectedHymn.historyNoteKo) && (
            <section className="rounded-xl border border-border bg-elevated/60 p-4 sm:p-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-burgundy">
                <Info size={14} className="text-gold" />
                <span>{lang === 'ko' ? '찬송가 배경 및 해설' : 'Hymn Heritage & Story'}</span>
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

          {/* Footer Quick Play / Next Bar */}
          <footer className="flex flex-wrap items-center justify-between gap-3 pt-2 pb-6 text-xs text-ink-muted">
            <button
              type="button"
              onClick={() => handleStepHymn(-1)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border bg-surface hover:bg-elevated text-ink-secondary font-medium transition-colors"
            >
              <ChevronLeft size={14} />
              <span>{lang === 'ko' ? '이전 찬송가' : 'Previous Hymn'}</span>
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
              onClick={() => handleStepHymn(1)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border bg-surface hover:bg-elevated text-ink-secondary font-medium transition-colors"
            >
              <span>{lang === 'ko' ? '다음 찬송가' : 'Next Hymn'}</span>
              <ChevronRight size={14} />
            </button>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default HymnBookView;
