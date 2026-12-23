import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Columns2,
  Type,
  AlignLeft,
  AlignJustify,
  PanelRightOpen,
  PanelRightClose,
  Bookmark,
  StickyNote,
  Languages,
  Link2,
  Plus,
  X,
  Wifi,
  Database,
} from 'lucide-react';
import type {
  AppSettings,
  BibleVersionId,
  ChapterData,
  CustomBibleMeta,
  HighlightColor,
  ScholarId,
  UiLanguage,
  UserBookmark,
  UserHighlight,
  VerseNote,
} from '../../../shared/types';
import {
  BIBLE_VERSIONS,
  formatReference,
  getBookById,
  getNextChapter,
  getPrevChapter,
} from '../../data/books';
import { fetchChapterWithFallback } from '../../data/offlineBible';
import { getCrossReferencesForChapter } from '../../data/topicsAndRefs';
import { getWordStudiesForChapter } from '../../data/strongs';
import { BookChapterPicker } from './BookChapterPicker';
import { VerseActionPopover } from './VerseActionPopover';
import { StudyDrawer, type StudyDrawerTab } from '../study/StudyDrawer';

export interface BibleReaderProps {
  bookId: number;
  chapter: number;
  focusedVerse?: number;
  parallelMode?: boolean;
  lang: UiLanguage;
  settings: AppSettings;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onNavigate: (bookId: number, chapter: number, verse?: number) => void;
  highlights: UserHighlight[];
  bookmarks: UserBookmark[];
  notes: VerseNote[];
  customBibles?: CustomBibleMeta[];
  onSaveHighlight: (highlight: UserHighlight) => void;
  onDeleteHighlight: (id: string) => void;
  onSaveBookmark: (bookmark: UserBookmark) => void;
  onDeleteBookmark: (id: string) => void;
  onSaveNote: (note: VerseNote) => void;
  onDeleteNote: (id: string) => void;
  initialDrawerTab?: StudyDrawerTab;
  initialStrongsNumber?: string | null;
  smartMapSlot?: React.ReactNode;
}

export const BibleReader: React.FC<BibleReaderProps> = ({
  bookId,
  chapter,
  focusedVerse,
  parallelMode = false,
  lang,
  settings,
  onUpdateSettings,
  onNavigate,
  highlights,
  bookmarks,
  notes,
  customBibles = [],
  onSaveHighlight,
  onDeleteHighlight,
  onSaveBookmark,
  onDeleteBookmark,
  onSaveNote,
  onDeleteNote,
  initialDrawerTab,
  initialStrongsNumber,
  smartMapSlot,
}) => {
  const [pickerOpen, setPickerOpen] = useState(false);
  const [typographyOpen, setTypographyOpen] = useState(false);
  const [paragraphView, setParagraphView] = useState(false);
  const [isParallel, setIsParallel] = useState(parallelMode);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(
    () => typeof window !== 'undefined' && window.innerWidth >= 1280 && !parallelMode
  );
  const [drawerTab, setDrawerTab] = useState<StudyDrawerTab>(initialDrawerTab ?? 'commentary');
  const [selectedVerse, setSelectedVerse] = useState<number | null>(focusedVerse ?? null);
  const [pulseVerse, setPulseVerse] = useState<number | null>(null);
  const [chaptersByVersion, setChaptersByVersion] = useState<Record<string, ChapterData>>({});
  const [loading, setLoading] = useState(false);

  // Sync parallel mode when parent switches between "Bible Reader" and "Parallel Study" nav items
  useEffect(() => {
    setIsParallel(parallelMode);
    if (parallelMode && typeof window !== 'undefined' && window.innerWidth < 1280) {
      setDrawerOpen(false);
    }
  }, [parallelMode]);

  useEffect(() => {
    if (initialDrawerTab) {
      setDrawerTab(initialDrawerTab);
      setDrawerOpen(true);
    }
  }, [initialDrawerTab]);

  useEffect(() => {
    if (initialStrongsNumber) {
      setDrawerTab('wordstudy');
      setDrawerOpen(true);
    }
  }, [initialStrongsNumber]);

  // Pulse & scroll to focused verse
  useEffect(() => {
    if (!focusedVerse) return;
    setSelectedVerse(focusedVerse);
    setPulseVerse(focusedVerse);
    const scrollTimer = window.setTimeout(() => {
      const el = document.getElementById(`verse-${bookId}-${chapter}-${focusedVerse}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 120);
    const pulseTimer = window.setTimeout(() => setPulseVerse(null), 2000);
    return () => {
      window.clearTimeout(scrollTimer);
      window.clearTimeout(pulseTimer);
    };
  }, [bookId, chapter, focusedVerse]);

  // All selectable versions (built-in 10 + any imported Custom Bibles)
  const allVersions = useMemo(() => {
    const builtIn = BIBLE_VERSIONS.map((v) => ({
      id: v.id as string,
      label: lang === 'ko' ? v.shortName : v.id,
      fullName: lang === 'ko' ? v.nameKo : v.name,
      language: v.language,
    }));
    const custom = customBibles.map((cb) => ({
      id: cb.id,
      label: cb.name,
      fullName: lang === 'ko' && cb.nameKo ? cb.nameKo : cb.name,
      language: cb.language,
    }));
    return [...builtIn, ...custom];
  }, [customBibles, lang]);

  // Active columns (1 in single mode, 2..4 in parallel mode)
  const activeColumns = useMemo(() => {
    if (!isParallel) return [settings.primaryVersion || 'NKJV'];
    const cols =
      settings.parallelVersions && settings.parallelVersions.length >= 2
        ? settings.parallelVersions.slice(0, 4)
        : [settings.primaryVersion || 'NKJV', 'KRV'];
    return cols;
  }, [isParallel, settings.primaryVersion, settings.parallelVersions]);

  // Fetch all active versions for current chapter
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    Promise.all(
      activeColumns.map(async (ver) => {
        const data = await fetchChapterWithFallback(ver, bookId, chapter);
        return [ver, data] as const;
      })
    ).then((pairs) => {
      if (cancelled) return;
      const map: Record<string, ChapterData> = {};
      for (const [ver, data] of pairs) map[ver] = data;
      setChaptersByVersion(map);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [activeColumns, bookId, chapter]);

  const book = getBookById(bookId);
  const prevChapter = getPrevChapter(bookId, chapter);
  const nextChapter = getNextChapter(bookId, chapter);

  // Maps for fast verse decorations
  const highlightByVerse = useMemo(() => {
    const map = new Map<number, UserHighlight>();
    for (const h of highlights) {
      if (h.bookId === bookId && h.chapter === chapter) map.set(h.verse, h);
    }
    return map;
  }, [highlights, bookId, chapter]);

  const bookmarkByVerse = useMemo(() => {
    const map = new Map<number, UserBookmark>();
    for (const b of bookmarks) {
      if (b.bookId === bookId && b.chapter === chapter && b.verse) map.set(b.verse, b);
    }
    return map;
  }, [bookmarks, bookId, chapter]);

  const noteCountByVerse = useMemo(() => {
    const map = new Map<number, number>();
    for (const n of notes) {
      if (n.bookId === bookId && n.chapter === chapter) {
        map.set(n.verse, (map.get(n.verse) ?? 0) + 1);
      }
    }
    return map;
  }, [notes, bookId, chapter]);

  const crossRefVerses = useMemo(() => {
    const set = new Set<number>();
    for (const c of getCrossReferencesForChapter(bookId, chapter)) set.add(c.fromVerse);
    return set;
  }, [bookId, chapter]);

  const wordStudyVerses = useMemo(() => {
    const set = new Set<number>();
    for (const w of getWordStudiesForChapter(bookId, chapter)) set.add(w.verse);
    return set;
  }, [bookId, chapter]);

  const primaryData = chaptersByVersion[activeColumns[0]];
  const primaryVerses = primaryData?.verses ?? [];

  // Unified verse numbers across all parallel columns
  const allVerseNumbers = useMemo(() => {
    const set = new Set<number>();
    for (const ver of activeColumns) {
      for (const v of chaptersByVersion[ver]?.verses ?? []) set.add(v.verse);
    }
    return Array.from(set).sort((a, b) => a - b);
  }, [activeColumns, chaptersByVersion]);

  const fontClass =
    settings.fontFamily === 'garamond'
      ? 'scripture-font-garamond'
      : settings.fontFamily === 'sans'
      ? 'scripture-font-sans'
      : 'scripture-font-crimson';

  const handleHighlight = (verseNum: number, color: HighlightColor | null) => {
    const existing = highlightByVerse.get(verseNum);
    if (!color) {
      if (existing) onDeleteHighlight(existing.id);
      return;
    }
    const now = new Date().toISOString();
    onSaveHighlight({
      id: existing?.id ?? `hl-${bookId}-${chapter}-${verseNum}`,
      bookId,
      chapter,
      verse: verseNum,
      color,
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    });
  };

  const handleToggleBookmark = (verseNum: number) => {
    const existing = bookmarkByVerse.get(verseNum);
    if (existing) {
      onDeleteBookmark(existing.id);
      return;
    }
    onSaveBookmark({
      id: `bm-${bookId}-${chapter}-${verseNum}`,
      bookId,
      chapter,
      verse: verseNum,
      label: formatReference({ bookId, chapter, verse: verseNum }, lang),
      createdAt: new Date().toISOString(),
    });
  };

  const setParallelColumnVersion = (colIdx: number, verId: string) => {
    const next = [...activeColumns];
    next[colIdx] = verId;
    onUpdateSettings({ parallelVersions: next });
  };

  const enterParallel = () => {
    setIsParallel(true);
    if (typeof window !== 'undefined' && window.innerWidth < 1280) {
      setDrawerOpen(false);
    }
  };

  const addParallelColumn = () => {
    if (activeColumns.length >= 4) return;
    const candidates: BibleVersionId[] = ['KRV', 'KJV', 'ESV', 'NIV', 'NKRV', 'RNKSV', 'WEB'];
    const pick = candidates.find((c) => !activeColumns.includes(c)) ?? 'KJV';
    enterParallel();
    onUpdateSettings({ parallelVersions: [...activeColumns, pick] });
  };

  const removeParallelColumn = (colIdx: number) => {
    if (activeColumns.length <= 2) {
      setIsParallel(false);
      return;
    }
    const next = activeColumns.filter((_, i) => i !== colIdx);
    onUpdateSettings({ parallelVersions: next });
  };

  const applyEnKoPreset = () => {
    enterParallel();
    onUpdateSettings({ parallelVersions: ['NKJV', 'KRV'] });
  };

  const sourceBadge = () => {
    const src = primaryData?.source ?? 'fallback';
    if (src === 'live') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] bg-emerald-100 text-emerald-800 border border-emerald-200 whitespace-nowrap shrink-0">
          <Wifi size={11} className="shrink-0" /> {lang === 'ko' ? '실시간 API' : 'Live API'}
        </span>
      );
    }
    if (src === 'cache') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] bg-sky-100 text-sky-800 border border-sky-200 whitespace-nowrap shrink-0">
          <Database size={11} className="shrink-0" /> {lang === 'ko' ? '캐시됨' : 'Cached'}
        </span>
      );
    }
    if (src === 'custom') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] bg-purple-100 text-purple-800 border border-purple-200 whitespace-nowrap shrink-0">
          <Database size={11} className="shrink-0" /> {lang === 'ko' ? '사용자 역본' : 'Custom'}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] bg-gold-soft text-gold border border-gold/40 whitespace-nowrap shrink-0">
        <BookOpen size={11} className="shrink-0" /> {lang === 'ko' ? '전체 66권 오프라인 성경' : 'Offline Full Bible'}
      </span>
    );
  };

  return (
    <div className="h-full flex flex-col min-h-0 bg-canvas">
      {/* ================= READER TOOLBAR ================= */}
      <div className="px-3 sm:px-5 py-2.5 border-b border-border bg-surface/95 flex flex-wrap items-center justify-between gap-2 sticky top-0 z-20">
        {/* Left: Book/Chapter Picker & Prev/Next */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={!prevChapter}
            onClick={() => prevChapter && onNavigate(prevChapter.bookId, prevChapter.chapter)}
            className="p-1.5 rounded-lg border border-border bg-canvas hover:bg-elevated disabled:opacity-35 text-ink transition-colors"
            title={lang === 'ko' ? '이전 장' : 'Previous Chapter'}
          >
            <ChevronLeft size={16} />
          </button>

          <button
            type="button"
            onClick={() => setPickerOpen(true)}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border-strong bg-elevated hover:bg-subtle text-sm font-semibold text-ink transition-colors"
          >
            <BookOpen size={15} className="text-burgundy" />
            <span>
              {lang === 'ko'
                ? `${book?.nameKo ?? ''} ${chapter}장`
                : `${book?.name ?? ''} ${chapter}`}
            </span>
            <ChevronDown size={14} className="text-ink-muted" />
          </button>

          <button
            type="button"
            disabled={!nextChapter}
            onClick={() => nextChapter && onNavigate(nextChapter.bookId, nextChapter.chapter)}
            className="p-1.5 rounded-lg border border-border bg-canvas hover:bg-elevated disabled:opacity-35 text-ink transition-colors"
            title={lang === 'ko' ? '다음 장' : 'Next Chapter'}
          >
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Center: Version Selector & Parallel Presets */}
        <div className="flex flex-wrap items-center gap-1.5">
          {!isParallel && (
            <select
              value={settings.primaryVersion}
              onChange={(e) => onUpdateSettings({ primaryVersion: e.target.value })}
              aria-label="Bible Version"
              className="px-2.5 py-1.5 rounded-lg border border-border bg-canvas text-xs font-semibold text-ink focus:outline-none focus:border-burgundy"
            >
              {allVersions.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.label} — {v.fullName}
                </option>
              ))}
            </select>
          )}

          {/* Parallel Mode Toggle */}
          <button
            type="button"
            onClick={() => {
              if (isParallel) setIsParallel(false);
              else enterParallel();
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              isParallel
                ? 'bg-burgundy text-white border-burgundy'
                : 'bg-canvas border-border text-ink-secondary hover:text-ink hover:bg-elevated'
            }`}
          >
            <Columns2 size={14} />
            <span>{lang === 'ko' ? '역본 대조' : 'Parallel'}</span>
          </button>

          {/* One-click EN+KO Parallel Preset */}
          <button
            type="button"
            onClick={applyEnKoPreset}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-gold/60 bg-gold-soft text-ink hover:border-gold transition-colors"
            title="Side-by-side NKJV + Korean Revised Version"
          >
            <Languages size={13} className="text-gold" />
            <span>{lang === 'ko' ? '영한 대조' : 'EN+KO'}</span>
          </button>

          {isParallel && activeColumns.length < 4 && (
            <button
              type="button"
              onClick={addParallelColumn}
              className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs border border-border bg-canvas text-ink-secondary hover:text-ink hover:bg-elevated"
            >
              <Plus size={13} /> {lang === 'ko' ? '열 추가' : 'Column'}
            </button>
          )}
        </div>

        {/* Right: Typography Controls & Study Drawer Toggle */}
        <div className="flex items-center gap-1.5 relative">
          <button
            type="button"
            onClick={() => setTypographyOpen((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              typographyOpen
                ? 'bg-elevated border-burgundy text-burgundy'
                : 'bg-canvas border-border text-ink-secondary hover:text-ink'
            }`}
            title={lang === 'ko' ? '글꼴 및 읽기 설정' : 'Typography & Display'}
          >
            <Type size={14} />
            <span className="hidden sm:inline">{lang === 'ko' ? '보기' : 'Aa'}</span>
          </button>

          {/* Typography Popover */}
          {typographyOpen && (
            <div className="absolute right-0 top-11 z-30 w-72 p-4 rounded-xl bg-surface border border-border-strong shadow-xl space-y-3.5 text-xs">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <span className="font-semibold text-ink">
                  {lang === 'ko' ? '읽기 화면 설정' : 'Typography & Layout'}
                </span>
                <button
                  type="button"
                  onClick={() => setTypographyOpen(false)}
                  className="text-ink-muted hover:text-ink"
                >
                  <X size={14} />
                </button>
              </div>

              {/* Font size */}
              <div className="space-y-1">
                <div className="flex justify-between text-ink-secondary">
                  <span>{lang === 'ko' ? '글자 크기' : 'Font Size'}</span>
                  <span className="font-mono">{settings.fontSize}px</span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={28}
                  value={settings.fontSize}
                  onChange={(e) => onUpdateSettings({ fontSize: Number(e.target.value) })}
                  className="w-full"
                />
              </div>

              {/* Line height */}
              <div className="space-y-1">
                <div className="flex justify-between text-ink-secondary">
                  <span>{lang === 'ko' ? '줄 간격' : 'Line Spacing'}</span>
                  <span className="font-mono">{settings.lineHeight.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={1.5}
                  max={2.25}
                  step={0.05}
                  value={settings.lineHeight}
                  onChange={(e) => onUpdateSettings({ lineHeight: Number(e.target.value) })}
                  className="w-full"
                />
              </div>

              {/* Verse-per-line vs Paragraph */}
              {!isParallel && (
                <div className="flex items-center justify-between">
                  <span className="text-ink-secondary">{lang === 'ko' ? '배열 방식' : 'Layout'}</span>
                  <div className="flex rounded-lg border border-border overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setParagraphView(false)}
                      className={`px-2 py-1 flex items-center gap-1 ${
                        !paragraphView ? 'bg-burgundy text-white' : 'bg-canvas text-ink-muted'
                      }`}
                    >
                      <AlignLeft size={12} /> {lang === 'ko' ? '절별' : 'Verse'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setParagraphView(true)}
                      className={`px-2 py-1 flex items-center gap-1 ${
                        paragraphView ? 'bg-burgundy text-white' : 'bg-canvas text-ink-muted'
                      }`}
                    >
                      <AlignJustify size={12} /> {lang === 'ko' ? '문단' : 'Para'}
                    </button>
                  </div>
                </div>
              )}

              {/* Toggles */}
              <div className="space-y-2 pt-1 border-t border-border">
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-ink-secondary">
                    {lang === 'ko' ? '예수님 말씀 붉은 글씨' : 'Red-Letter Words of Christ'}
                  </span>
                  <input
                    type="checkbox"
                    checked={settings.showRedLetter}
                    onChange={(e) => onUpdateSettings({ showRedLetter: e.target.checked })}
                  />
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-ink-secondary">
                    {lang === 'ko' ? '절 번호 표시' : 'Show Verse Numbers'}
                  </span>
                  <input
                    type="checkbox"
                    checked={settings.showVerseNumbers}
                    onChange={(e) => onUpdateSettings({ showVerseNumbers: e.target.checked })}
                  />
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-ink-secondary">
                    {lang === 'ko' ? '관주 · 원어 표시' : 'Inline Cross-Ref & Strong’s'}
                  </span>
                  <input
                    type="checkbox"
                    checked={settings.showCrossRefsInline}
                    onChange={(e) => onUpdateSettings({ showCrossRefsInline: e.target.checked })}
                  />
                </label>
              </div>
            </div>
          )}

          {/* Study Drawer Toggle */}
          <button
            type="button"
            onClick={() => setDrawerOpen((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              drawerOpen
                ? 'bg-burgundy-soft border-burgundy/40 text-burgundy'
                : 'bg-canvas border-border text-ink-secondary hover:text-ink'
            }`}
          >
            {drawerOpen ? <PanelRightClose size={15} /> : <PanelRightOpen size={15} />}
            <span className="hidden md:inline">
              {lang === 'ko' ? '스터디 패널' : 'Study Panel'}
            </span>
          </button>
        </div>
      </div>

      {/* ================= MAIN SPLIT: READING PANE + STUDY DRAWER ================= */}
      <div className="flex-1 min-h-0 flex overflow-hidden relative">
        {/* Reading Canvas */}
        <div className="flex-1 min-w-0 overflow-y-auto px-4 sm:px-8 pt-6 pb-14">
          <div className={isParallel ? 'max-w-6xl mx-auto' : 'max-w-3xl mx-auto'}>
            {/* Ornate Chapter Header */}
            <header className="text-center mb-6 space-y-2">
              <div className="text-[11px] uppercase tracking-[0.2em] text-gold font-semibold">
                {book?.testament === 'OT'
                  ? lang === 'ko' ? '구약성경 · ' + (book?.categoryKo ?? '') : 'Old Testament · ' + (book?.category ?? '')
                  : lang === 'ko' ? '신약성경 · ' + (book?.categoryKo ?? '') : 'New Testament · ' + (book?.category ?? '')}
              </div>
              <h1 className="text-3xl sm:text-4xl font-semibold text-ink scripture-text tracking-tight">
                {lang === 'ko'
                  ? `${book?.nameKo ?? ''} ${chapter}장`
                  : `${book?.name ?? ''} ${chapter}`}
              </h1>
              <div className="text-xs text-ink-muted">
                {lang === 'ko' ? `${book?.name ?? ''} Chapter ${chapter}` : `${book?.nameKo ?? ''} ${chapter}장`}
                {book?.author ? ` • ${lang === 'ko' ? book.authorKo : book.author}` : ''}
              </div>
              <div className="ornate-divider text-xs pt-1">✦</div>
              <div className="flex items-center justify-center gap-2 pt-1">
                {sourceBadge()}
                {primaryData?.copyrightNotice && (
                  <span className="text-[11px] text-ink-muted hidden sm:inline">
                    {primaryData.copyrightNotice}
                  </span>
                )}
              </div>
            </header>

            {loading ? (
              <div className="py-16 text-center text-sm text-ink-muted">
                {lang === 'ko' ? '말씀을 불러오는 중...' : 'Opening Scripture...'}
              </div>
            ) : !isParallel ? (
              /* ================= SINGLE COLUMN CLASSIC STUDY VIEW ================= */
              <div
                className={`${fontClass} text-ink bg-surface rounded-2xl border border-border shadow-sm p-5 sm:p-9`}
                style={{
                  fontSize: `${settings.fontSize}px`,
                  lineHeight: settings.lineHeight,
                }}
              >
                {paragraphView ? (
                  <div>
                    {primaryVerses.map((v, idx) => {
                      const hl = highlightByVerse.get(v.verse);
                      const isSelected = selectedVerse === v.verse;
                      const isPulsing = pulseVerse === v.verse;
                      return (
                        <React.Fragment key={v.verse}>
                          {v.heading && (
                            <h3 className="text-sm font-sans font-semibold uppercase tracking-wider text-burgundy mt-5 mb-2 first:mt-0">
                              {v.heading}
                            </h3>
                          )}
                          <span
                            id={`verse-${bookId}-${chapter}-${v.verse}`}
                            onClick={() =>
                              setSelectedVerse((prev) => (prev === v.verse ? null : v.verse))
                            }
                            className={`cursor-pointer rounded px-0.5 transition-colors ${
                              hl ? `verse-hl-${hl.color}` : 'hover:bg-elevated'
                            } ${isSelected ? 'ring-1 ring-burgundy/50 bg-gold-soft/50' : ''} ${
                              isPulsing ? 'verse-focus-pulse' : ''
                            } ${settings.showRedLetter && v.isRedLetter ? 'text-redletter' : ''} ${
                              idx === 0 ? 'drop-cap' : ''
                            }`}
                          >
                            {settings.showVerseNumbers && (
                              <sup className="text-[0.65em] font-sans font-bold text-burgundy mr-1 select-none">
                                {v.verse}
                              </sup>
                            )}
                            {v.text}{' '}
                          </span>
                          {isSelected && (
                            <div className="block my-2 font-sans text-base leading-normal">
                              <VerseActionPopover
                                bookId={bookId}
                                chapter={chapter}
                                verse={v.verse}
                                verseText={v.text}
                                versionLabel={activeColumns[0]}
                                lang={lang}
                                currentHighlight={hl?.color}
                                isBookmarked={bookmarkByVerse.has(v.verse)}
                                onHighlight={(color) => handleHighlight(v.verse, color)}
                                onToggleBookmark={() => handleToggleBookmark(v.verse)}
                                onAddNote={() => {
                                  setDrawerTab('notes');
                                  setDrawerOpen(true);
                                }}
                                onCompareVersions={enterParallel}
                                onOpenCommentary={() => {
                                  setDrawerTab('commentary');
                                  setDrawerOpen(true);
                                }}
                                onOpenStrongs={() => {
                                  setDrawerTab('wordstudy');
                                  setDrawerOpen(true);
                                }}
                                onClose={() => setSelectedVerse(null)}
                              />
                            </div>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {primaryVerses.map((v) => {
                      const hl = highlightByVerse.get(v.verse);
                      const isBookmarked = bookmarkByVerse.has(v.verse);
                      const noteCount = noteCountByVerse.get(v.verse) ?? 0;
                      const hasCrossRef = crossRefVerses.has(v.verse);
                      const hasWordStudy = wordStudyVerses.has(v.verse);
                      const isSelected = selectedVerse === v.verse;
                      const isPulsing = pulseVerse === v.verse;

                      return (
                        <div key={v.verse}>
                          {v.heading && (
                            <h3 className="text-xs font-sans font-semibold uppercase tracking-widest text-burgundy pt-4 pb-1.5 first:pt-0 border-b border-border/60 mb-2">
                              {v.heading}
                            </h3>
                          )}
                          <div
                            id={`verse-${bookId}-${chapter}-${v.verse}`}
                            onClick={() =>
                              setSelectedVerse((prev) => (prev === v.verse ? null : v.verse))
                            }
                            className={`group rounded-lg px-2.5 py-1.5 -mx-2.5 cursor-pointer transition-colors ${
                              hl ? `verse-hl-${hl.color}` : 'hover:bg-elevated/80'
                            } ${isSelected ? 'ring-1 ring-burgundy/50 bg-gold-soft/40' : ''} ${
                              isPulsing ? 'verse-focus-pulse' : ''
                            }`}
                          >
                            {settings.showVerseNumbers && (
                              <sup className="text-[0.65em] font-sans font-bold text-burgundy mr-2 select-none">
                                {v.verse}
                              </sup>
                            )}
                            <span
                              className={
                                settings.showRedLetter && v.isRedLetter ? 'text-redletter' : ''
                              }
                            >
                              {v.text}
                            </span>

                            {/* Subtle Study Badges */}
                            <span className="inline-flex items-center gap-1 ml-2 align-middle font-sans">
                              {isBookmarked && (
                                <Bookmark
                                  size={12}
                                  className="text-gold fill-current inline"
                                  aria-label="Bookmarked"
                                />
                              )}
                              {noteCount > 0 && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedVerse(v.verse);
                                    setDrawerTab('notes');
                                    setDrawerOpen(true);
                                  }}
                                  className="inline-flex items-center gap-0.5 px-1 py-0.5 rounded bg-burgundy-soft text-burgundy text-[10px] font-semibold"
                                  title={lang === 'ko' ? '묵상 노트 보기' : 'View verse notes'}
                                >
                                  <StickyNote size={10} /> {noteCount}
                                </button>
                              )}
                              {settings.showCrossRefsInline && hasCrossRef && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedVerse(v.verse);
                                    setDrawerTab('crossrefs');
                                    setDrawerOpen(true);
                                  }}
                                  className="inline-flex items-center px-1 py-0.5 rounded bg-subtle text-ink-muted hover:text-burgundy text-[10px]"
                                  title={lang === 'ko' ? '관주 보기' : 'Cross-references'}
                                >
                                  <Link2 size={10} />
                                </button>
                              )}
                              {settings.showCrossRefsInline && hasWordStudy && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedVerse(v.verse);
                                    setDrawerTab('wordstudy');
                                    setDrawerOpen(true);
                                  }}
                                  className="inline-flex items-center px-1 py-0.5 rounded bg-gold-soft text-gold hover:text-burgundy text-[10px]"
                                  title={lang === 'ko' ? '스트롱 원어 연구' : 'Strong’s word study'}
                                >
                                  <Languages size={10} />
                                </button>
                              )}
                            </span>
                          </div>

                          {isSelected && (
                            <div className="font-sans text-base leading-normal">
                              <VerseActionPopover
                                bookId={bookId}
                                chapter={chapter}
                                verse={v.verse}
                                verseText={v.text}
                                versionLabel={activeColumns[0]}
                                lang={lang}
                                currentHighlight={hl?.color}
                                isBookmarked={isBookmarked}
                                onHighlight={(color) => handleHighlight(v.verse, color)}
                                onToggleBookmark={() => handleToggleBookmark(v.verse)}
                                onAddNote={() => {
                                  setDrawerTab('notes');
                                  setDrawerOpen(true);
                                }}
                                onCompareVersions={enterParallel}
                                onOpenCommentary={() => {
                                  setDrawerTab('commentary');
                                  setDrawerOpen(true);
                                }}
                                onOpenStrongs={() => {
                                  setDrawerTab('wordstudy');
                                  setDrawerOpen(true);
                                }}
                                onClose={() => setSelectedVerse(null)}
                              />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              /* ================= PARALLEL MULTI-VERSION ALIGNED VIEW ================= */
              <div className="bg-surface rounded-2xl border border-border shadow-sm overflow-x-auto">
                <div style={{ minWidth: `${activeColumns.length * 240}px` }}>
                {/* Column Headers */}
                <div
                  className="grid border-b border-border bg-elevated sticky top-0 z-10"
                  style={{
                    gridTemplateColumns: `repeat(${activeColumns.length}, minmax(240px, 1fr))`,
                  }}
                >
                  {activeColumns.map((ver, idx) => (
                    <div
                      key={`${ver}-${idx}`}
                      className="px-3 py-2.5 flex items-center justify-between gap-2 border-r last:border-r-0 border-border"
                    >
                      <select
                        value={ver}
                        onChange={(e) => setParallelColumnVersion(idx, e.target.value)}
                        className="flex-1 min-w-0 bg-surface border border-border rounded-lg px-2 py-1 text-xs font-semibold text-ink focus:outline-none focus:border-burgundy"
                      >
                        {allVersions.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.label} ({opt.fullName})
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => removeParallelColumn(idx)}
                        className="p-1 rounded text-ink-muted hover:text-ink hover:bg-subtle shrink-0"
                        title={lang === 'ko' ? '열 닫기' : 'Remove column'}
                      >
                        <X size={13} />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Verse-Aligned Rows */}
                <div className="divide-y divide-border">
                  {allVerseNumbers.map((vNum) => {
                    const hl = highlightByVerse.get(vNum);
                    const isSelected = selectedVerse === vNum;
                    const isPulsing = pulseVerse === vNum;
                    const firstVerseObj = chaptersByVersion[activeColumns[0]]?.verses.find(
                      (x) => x.verse === vNum
                    );

                    return (
                      <div
                        key={vNum}
                        id={`verse-${bookId}-${chapter}-${vNum}`}
                        className={`${hl ? `verse-hl-${hl.color}` : ''} ${
                          isPulsing ? 'verse-focus-pulse' : ''
                        }`}
                      >
                        <div
                          onClick={() =>
                            setSelectedVerse((prev) => (prev === vNum ? null : vNum))
                          }
                          className={`grid cursor-pointer hover:bg-elevated/60 transition-colors ${
                            isSelected ? 'bg-gold-soft/35' : ''
                          }`}
                          style={{
                            gridTemplateColumns: `repeat(${activeColumns.length}, minmax(240px, 1fr))`,
                          }}
                        >
                          {activeColumns.map((ver, colIdx) => {
                            const vObj = chaptersByVersion[ver]?.verses.find(
                              (x) => x.verse === vNum
                            );
                            return (
                              <div
                                key={`${ver}-${colIdx}`}
                                className={`p-3.5 sm:p-4 border-r last:border-r-0 border-border ${fontClass} ${
                                  settings.showRedLetter && vObj?.isRedLetter
                                    ? 'text-redletter'
                                    : 'text-ink'
                                }`}
                                style={{
                                  fontSize: `${Math.max(15, settings.fontSize - 1)}px`,
                                  lineHeight: settings.lineHeight,
                                }}
                              >
                                {settings.showVerseNumbers && (
                                  <sup className="text-[0.65em] font-sans font-bold text-burgundy mr-1.5 select-none">
                                    {vNum}
                                  </sup>
                                )}
                                {vObj?.text ?? '—'}
                              </div>
                            );
                          })}
                        </div>

                        {isSelected && firstVerseObj && (
                          <div className="px-4 pb-3 font-sans">
                            <VerseActionPopover
                              bookId={bookId}
                              chapter={chapter}
                              verse={vNum}
                              verseText={firstVerseObj.text}
                              versionLabel={activeColumns[0]}
                              lang={lang}
                              currentHighlight={hl?.color}
                              isBookmarked={bookmarkByVerse.has(vNum)}
                              onHighlight={(color) => handleHighlight(vNum, color)}
                              onToggleBookmark={() => handleToggleBookmark(vNum)}
                              onAddNote={() => {
                                setDrawerTab('notes');
                                setDrawerOpen(true);
                              }}
                              onCompareVersions={() => addParallelColumn()}
                              onOpenCommentary={() => {
                                setDrawerTab('commentary');
                                setDrawerOpen(true);
                              }}
                              onOpenStrongs={() => {
                                setDrawerTab('wordstudy');
                                setDrawerOpen(true);
                              }}
                              onClose={() => setSelectedVerse(null)}
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
                </div>
              </div>
            )}

            {/* Bottom Chapter Navigation */}
            <div className="mt-8 pt-5 border-t border-border flex items-center justify-between gap-3">
              {prevChapter ? (
                <button
                  type="button"
                  onClick={() => onNavigate(prevChapter.bookId, prevChapter.chapter)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface border border-border hover:border-burgundy text-sm font-medium text-ink transition-colors"
                >
                  <ChevronLeft size={16} className="text-burgundy" />
                  <span>
                    {formatReference(
                      { bookId: prevChapter.bookId, chapter: prevChapter.chapter },
                      lang
                    )}
                  </span>
                </button>
              ) : (
                <div />
              )}

              <button
                type="button"
                onClick={() => setPickerOpen(true)}
                className="text-xs text-ink-muted hover:text-burgundy font-medium"
              >
                {lang === 'ko' ? '다른 권/장 선택' : 'All 66 Books'}
              </button>

              {nextChapter ? (
                <button
                  type="button"
                  onClick={() => onNavigate(nextChapter.bookId, nextChapter.chapter)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface border border-border hover:border-burgundy text-sm font-medium text-ink transition-colors"
                >
                  <span>
                    {formatReference(
                      { bookId: nextChapter.bookId, chapter: nextChapter.chapter },
                      lang
                    )}
                  </span>
                  <ChevronRight size={16} className="text-burgundy" />
                </button>
              ) : (
                <div />
              )}
            </div>
          </div>
        </div>

        {/* Right-Hand Study Drawer (Docked at xl >=1280px, clean slide-over below 1280px) */}
        {drawerOpen && (
          <>
            <div
              className="xl:hidden fixed inset-0 z-30 bg-black/40"
              onClick={() => setDrawerOpen(false)}
            />
            <div className="fixed xl:static right-0 top-0 bottom-0 z-40 w-[90vw] max-w-sm xl:w-[370px] 2xl:w-[410px] shrink-0 h-full min-h-0 shadow-2xl xl:shadow-none">
              <StudyDrawer
                bookId={bookId}
                chapter={chapter}
                selectedVerse={selectedVerse ?? undefined}
                lang={lang}
                primaryVersion={activeColumns[0]}
                activeTab={drawerTab}
                onTabChange={setDrawerTab}
                activeScholar={settings.activeScholar}
                onScholarChange={(scholar: ScholarId) =>
                  onUpdateSettings({ activeScholar: scholar })
                }
                initialStrongsNumber={initialStrongsNumber}
                notes={notes}
                onSaveNote={onSaveNote}
                onDeleteNote={onDeleteNote}
                onNavigateToVerse={(b, c, v) => onNavigate(b, c, v)}
                smartMapSlot={smartMapSlot}
                onClose={() => setDrawerOpen(false)}
              />
            </div>
          </>
        )}
      </div>

      {/* Book & Chapter Picker Modal */}
      <BookChapterPicker
        isOpen={pickerOpen}
        onClose={() => setPickerOpen(false)}
        currentBookId={bookId}
        currentChapter={chapter}
        lang={lang}
        onSelect={(b, c) => onNavigate(b, c)}
      />
    </div>
  );
};
