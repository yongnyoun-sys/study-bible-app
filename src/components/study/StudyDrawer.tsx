import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Link2,
  Languages,
  StickyNote,
  MapPin,
  Search,
  Plus,
  Trash2,
  Save,
  X,
  ArrowRight,
  GraduationCap,
} from 'lucide-react';
import type {
  BibleVersionId,
  CommentaryEntry,
  ScholarId,
  StrongsEntry,
  UiLanguage,
  VerseNote,
} from '../../../shared/types';
import { formatReference, getBookById } from '../../data/books';
import {
  SCHOLARS,
  SCHOLAR_BY_ID,
  fetchCommentaryWithFallback,
  getAllScholarsCommentaries,
} from '../../data/commentaries';
import { getCrossReferencesForChapter } from '../../data/topicsAndRefs';
import { getVersePreview, useOfflineBibleReady } from '../../data/offlineBible';
import {
  getStrongsEntry,
  getWordStudiesForChapter,
  searchStrongs,
} from '../../data/strongs';

export type StudyDrawerTab = 'commentary' | 'crossrefs' | 'wordstudy' | 'notes' | 'map';

export interface StudyDrawerProps {
  bookId: number;
  chapter: number;
  selectedVerse?: number;
  lang: UiLanguage;
  primaryVersion: BibleVersionId | string;
  activeTab: StudyDrawerTab;
  onTabChange: (tab: StudyDrawerTab) => void;
  activeScholar: ScholarId;
  onScholarChange: (scholar: ScholarId) => void;
  initialStrongsNumber?: string | null;
  notes: VerseNote[];
  onSaveNote: (note: VerseNote) => void;
  onDeleteNote: (id: string) => void;
  onNavigateToVerse: (bookId: number, chapter: number, verse?: number) => void;
  smartMapSlot?: React.ReactNode;
  onClose?: () => void;
}

export const StudyDrawer: React.FC<StudyDrawerProps> = ({
  bookId,
  chapter,
  selectedVerse,
  lang,
  primaryVersion,
  activeTab,
  onTabChange,
  activeScholar,
  onScholarChange,
  initialStrongsNumber,
  notes,
  onSaveNote,
  onDeleteNote,
  onNavigateToVerse,
  smartMapSlot,
  onClose,
}) => {
  // Subscribe to compressed full-Bible readiness for instant verse previews across all 31,102 verses
  useOfflineBibleReady(primaryVersion);

  // Commentary state
  const [compareAllScholars, setCompareAllScholars] = useState(false);
  const [commentaries, setCommentaries] = useState<CommentaryEntry[]>([]);
  const [commentarySource, setCommentarySource] = useState<'live' | 'cache' | 'bundled'>('bundled');
  const [loadingCommentary, setLoadingCommentary] = useState(false);

  // Word Study state
  const [strongsQuery, setStrongsQuery] = useState('');
  const [activeStrongs, setActiveStrongs] = useState<StrongsEntry | null>(null);

  // Verse Notes composer state
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteVerse, setNoteVerse] = useState<number>(selectedVerse ?? 1);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');

  useEffect(() => {
    if (selectedVerse) setNoteVerse(selectedVerse);
  }, [selectedVerse]);

  useEffect(() => {
    if (initialStrongsNumber) {
      const found = getStrongsEntry(initialStrongsNumber);
      if (found) setActiveStrongs(found);
    }
  }, [initialStrongsNumber]);

  // Fetch commentary for active scholar
  useEffect(() => {
    let cancelled = false;
    setLoadingCommentary(true);
    fetchCommentaryWithFallback(activeScholar, bookId, chapter).then((res) => {
      if (cancelled) return;
      setCommentaries(res.entries);
      setCommentarySource(res.source);
      setLoadingCommentary(false);
    });
    return () => {
      cancelled = true;
    };
  }, [activeScholar, bookId, chapter]);

  const allScholarNotes = useMemo(
    () => (compareAllScholars ? getAllScholarsCommentaries(bookId, chapter) : null),
    [compareAllScholars, bookId, chapter]
  );

  // Cross-References
  const chapterCrossRefs = useMemo(
    () => getCrossReferencesForChapter(bookId, chapter),
    [bookId, chapter]
  );
  const filteredCrossRefs = useMemo(() => {
    if (!selectedVerse) return chapterCrossRefs;
    const exact = chapterCrossRefs.filter((c) => c.fromVerse === selectedVerse);
    return exact.length > 0 ? exact : chapterCrossRefs;
  }, [chapterCrossRefs, selectedVerse]);

  // Word Study
  const chapterWordStudies = useMemo(
    () => getWordStudiesForChapter(bookId, chapter),
    [bookId, chapter]
  );
  const strongsResults = useMemo(() => searchStrongs(strongsQuery), [strongsQuery]);

  // Notes for this chapter
  const chapterNotes = useMemo(
    () =>
      notes
        .filter((n) => n.bookId === bookId && n.chapter === chapter)
        .sort((a, b) => a.verse - b.verse),
    [notes, bookId, chapter]
  );

  const book = getBookById(bookId);
  const chapterTitle = lang === 'ko'
    ? `${book?.nameKo ?? ''} ${chapter}장`
    : `${book?.name ?? ''} ${chapter}`;

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteContent.trim()) return;
    const now = new Date().toISOString();
    const existing = editingNoteId ? notes.find((n) => n.id === editingNoteId) : undefined;
    const payload: VerseNote = {
      id: existing?.id ?? `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      bookId,
      chapter,
      verse: Math.max(1, noteVerse || 1),
      title: noteTitle.trim() || undefined,
      content: noteContent.trim(),
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    };
    onSaveNote(payload);
    setEditingNoteId(null);
    setNoteTitle('');
    setNoteContent('');
  };

  const tabs: Array<{ id: StudyDrawerTab; labelEn: string; labelKo: string; icon: React.ReactNode }> = [
    { id: 'commentary', labelEn: 'Comm.', labelKo: '주석', icon: <GraduationCap size={14} /> },
    { id: 'crossrefs', labelEn: 'Refs', labelKo: '관주', icon: <Link2 size={14} /> },
    { id: 'wordstudy', labelEn: 'Words', labelKo: '원어', icon: <Languages size={14} /> },
    { id: 'notes', labelEn: 'Notes', labelKo: '노트', icon: <StickyNote size={14} /> },
  ];
  if (smartMapSlot) {
    tabs.push({ id: 'map', labelEn: 'Map', labelKo: '지도', icon: <MapPin size={14} /> });
  }

  return (
    <aside className="h-full min-h-0 flex flex-col bg-surface border-l border-border overflow-hidden">
      {/* Drawer Header */}
      <div className="px-4 py-3 border-b border-border bg-elevated flex items-center justify-between gap-2 shrink-0">
        <div className="min-w-0">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-gold">
            {lang === 'ko' ? '스터디 성경 연구 패널' : 'Study Bible Companion'}
          </div>
          <div className="text-sm font-semibold text-ink truncate">
            {chapterTitle}
            {selectedVerse ? `:${selectedVerse}` : ''}
          </div>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-ink-muted hover:text-ink hover:bg-subtle transition-colors shrink-0"
            aria-label="Close study drawer"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Tab Bar — Equal-width grid so all 5 tabs (Commentary/Refs/Words/Notes/Map) are always 100% visible */}
      <div
        className={`grid border-b border-border bg-canvas px-1.5 pt-1.5 gap-0.5 shrink-0 ${
          tabs.length === 5 ? 'grid-cols-5' : 'grid-cols-4'
        }`}
      >
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              title={
                tab.id === 'commentary'
                  ? lang === 'ko' ? '5대 클래식 주석' : 'Classic Commentaries'
                  : tab.id === 'crossrefs'
                  ? lang === 'ko' ? '성경 관주 (TSK)' : 'Cross-References (TSK)'
                  : tab.id === 'wordstudy'
                  ? lang === 'ko' ? '스트롱 원어 연구' : 'Strong’s Word Study'
                  : tab.id === 'notes'
                  ? lang === 'ko' ? '내 묵상 노트' : 'My Verse Notes'
                  : lang === 'ko' ? '이 장의 성경 지도' : 'Smart Chapter Map'
              }
              className={`min-w-0 flex flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-[11px] font-medium rounded-t-lg border-b-2 transition-colors relative ${
                active
                  ? 'border-burgundy text-burgundy bg-surface'
                  : 'border-transparent text-ink-muted hover:text-ink'
              }`}
            >
              <span className="flex items-center justify-center gap-0.5">
                {tab.icon}
                {tab.id === 'notes' && chapterNotes.length > 0 && (
                  <span className="px-1 rounded-full text-[9px] bg-burgundy-soft text-burgundy font-bold">
                    {chapterNotes.length}
                  </span>
                )}
              </span>
              <span className="truncate max-w-full leading-tight">
                {lang === 'ko' ? tab.labelKo : tab.labelEn}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab Body */}
      <div className="flex-1 min-h-0 overflow-y-auto p-4 pb-10 space-y-4">
        {/* ================= COMMENTARY TAB ================= */}
        {activeTab === 'commentary' && (
          <div className="space-y-4">
            {/* Scholar Selector Pills */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  {lang === 'ko' ? '5대 클래식 주석가' : 'Five Classic Scholars'}
                </span>
                <button
                  type="button"
                  onClick={() => setCompareAllScholars((v) => !v)}
                  className={`text-[11px] px-2 py-0.5 rounded-full border transition-colors ${
                    compareAllScholars
                      ? 'bg-burgundy text-white border-burgundy'
                      : 'bg-canvas border-border text-ink-secondary hover:border-border-strong'
                  }`}
                >
                  {compareAllScholars
                    ? lang === 'ko' ? '단일 주석 보기' : 'Single View'
                    : lang === 'ko' ? '5인 비교' : 'Compare All 5'}
                </button>
              </div>

              {!compareAllScholars && (
                <div className="flex flex-wrap gap-1.5">
                  {SCHOLARS.map((scholar) => {
                    const active = scholar.id === activeScholar;
                    return (
                      <button
                        key={scholar.id}
                        type="button"
                        onClick={() => onScholarChange(scholar.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                          active
                            ? 'bg-burgundy text-white border-burgundy shadow-sm'
                            : 'bg-canvas border-border text-ink-secondary hover:bg-elevated hover:text-ink'
                        }`}
                      >
                        {lang === 'ko' ? scholar.nameKo : scholar.name}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {!compareAllScholars ? (
              <>
                {/* Active Scholar Bio Card */}
                {(() => {
                  const meta = SCHOLAR_BY_ID[activeScholar];
                  return (
                    <div className="p-3 rounded-xl bg-canvas border border-border space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-ink">
                          {lang === 'ko' ? meta.nameKo : meta.name}
                        </span>
                        <span className="text-[11px] text-gold font-medium">{meta.years}</span>
                      </div>
                      <div className="text-xs italic text-burgundy">
                        {lang === 'ko' ? meta.workTitleKo : meta.workTitle}
                      </div>
                      <p className="text-xs text-ink-secondary leading-relaxed">
                        {lang === 'ko' ? meta.bioKo : meta.bio}
                      </p>
                    </div>
                  );
                })()}

                {/* Entries */}
                {loadingCommentary ? (
                  <div className="py-6 text-center text-xs text-ink-muted">
                    {lang === 'ko' ? '주석을 불러오는 중...' : 'Loading commentary...'}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {commentaries.map((entry) => (
                      <article
                        key={entry.id}
                        className="p-3.5 rounded-xl bg-canvas/70 border border-border space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-gold-soft text-gold">
                            {lang === 'ko'
                              ? entry.verseEnd && entry.verseEnd > entry.verseStart
                                ? `${entry.verseStart}–${entry.verseEnd}절`
                                : `${entry.verseStart}절`
                              : entry.verseEnd && entry.verseEnd > entry.verseStart
                              ? `vv. ${entry.verseStart}–${entry.verseEnd}`
                              : `v. ${entry.verseStart}`}
                          </span>
                          <span className="text-[10px] text-ink-muted uppercase">
                            {commentarySource === 'bundled'
                              ? lang === 'ko' ? '스터디 에디션' : 'Study Edition'
                              : commentarySource}
                          </span>
                        </div>
                        {(entry.title || entry.titleKo) && (
                          <h4 className="text-sm font-semibold text-ink scripture-text">
                            {lang === 'ko' ? entry.titleKo ?? entry.title : entry.title}
                          </h4>
                        )}
                        <p className="text-sm text-ink-secondary leading-relaxed scripture-text">
                          {lang === 'ko' ? entry.textKo ?? entry.text : entry.text}
                        </p>
                      </article>
                    ))}
                  </div>
                )}
              </>
            ) : (
              /* Compare All 5 Scholars Side-by-Side Stack */
              <div className="space-y-3">
                {SCHOLARS.map((meta) => {
                  const list = allScholarNotes?.[meta.id] ?? [];
                  return (
                    <div
                      key={meta.id}
                      className="p-3.5 rounded-xl bg-canvas/80 border border-border space-y-2"
                    >
                      <div className="flex items-center justify-between border-b border-border pb-1.5">
                        <span className="text-xs font-bold text-burgundy">
                          {lang === 'ko' ? meta.nameKo : meta.name}
                        </span>
                        <span className="text-[10px] text-ink-muted">{meta.years}</span>
                      </div>
                      {list.map((entry) => (
                        <div key={entry.id} className="space-y-1">
                          {(entry.title || entry.titleKo) && (
                            <div className="text-xs font-semibold text-ink">
                              {lang === 'ko' ? entry.titleKo ?? entry.title : entry.title}
                            </div>
                          )}
                          <p className="text-xs text-ink-secondary leading-relaxed">
                            {lang === 'ko' ? entry.textKo ?? entry.text : entry.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ================= CROSS-REFERENCES TAB ================= */}
        {activeTab === 'crossrefs' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                {lang === 'ko'
                  ? '성경 관주 (Treasury of Scripture Knowledge)'
                  : 'Treasury of Scripture Knowledge'}
              </div>
              <span className="text-[11px] text-gold font-medium">
                {filteredCrossRefs.length} {lang === 'ko' ? '연결' : 'links'}
              </span>
            </div>

            {filteredCrossRefs.length === 0 ? (
              <div className="p-5 rounded-xl bg-canvas border border-border text-center text-xs text-ink-muted space-y-2">
                <BookOpen size={20} className="mx-auto opacity-60" />
                <p>
                  {lang === 'ko'
                    ? '이 장에 등록된 관주가 아직 없습니다. 창세기 1장, 시편 23편, 요한복음 3장, 로마서 8장 등 핵심 장에서 풍부한 관주를 탐색해 보세요.'
                    : 'No TSK cross-references indexed for this chapter yet. Explore Genesis 1, Psalm 23, John 3, Romans 8, or Ephesians 2 for rich cross-references.'}
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {filteredCrossRefs.map((ref, idx) => {
                  const targetLabel = formatReference(
                    {
                      bookId: ref.toBookId,
                      chapter: ref.toChapter,
                      verse: ref.toVerse,
                      endVerse: ref.toEndVerse,
                    },
                    lang
                  );
                  const preview = getVersePreview(
                    ref.toBookId,
                    ref.toChapter,
                    ref.toVerse,
                    primaryVersion
                  );
                  return (
                    <div
                      key={`${ref.fromVerse}-${ref.toBookId}-${ref.toChapter}-${ref.toVerse}-${idx}`}
                      className="p-3 rounded-xl bg-canvas/80 border border-border hover:border-border-strong transition-colors space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded bg-subtle text-ink-secondary">
                            {lang === 'ko' ? `${ref.fromVerse}절` : `v.${ref.fromVerse}`}
                          </span>
                          <ArrowRight size={12} className="text-ink-muted" />
                          <button
                            type="button"
                            onClick={() =>
                              onNavigateToVerse(ref.toBookId, ref.toChapter, ref.toVerse)
                            }
                            className="text-xs font-semibold text-burgundy hover:underline"
                          >
                            {targetLabel}
                          </button>
                        </div>
                        {ref.category && (
                          <span className="text-[10px] uppercase tracking-wide px-1.5 py-0.5 rounded-full bg-gold-soft text-gold">
                            {ref.category}
                          </span>
                        )}
                      </div>
                      {(ref.note || ref.noteKo) && (
                        <div className="text-xs text-ink-muted">
                          {lang === 'ko' ? ref.noteKo ?? ref.note : ref.note}
                        </div>
                      )}
                      {preview && (
                        <p className="text-xs text-ink scripture-text italic leading-relaxed border-l-2 border-gold/60 pl-2.5">
                          “{preview}”
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ================= STRONG'S WORD STUDY TAB ================= */}
        {activeTab === 'wordstudy' && (
          <div className="space-y-4">
            {/* Search Strong's Lexicon */}
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
              <input
                type="text"
                value={strongsQuery}
                onChange={(e) => setStrongsQuery(e.target.value)}
                placeholder={
                  lang === 'ko'
                    ? '스트롱 코드 또는 원어 검색 (G3056, H2617, 아가페)...'
                    : 'Search Strong’s (G3056, H7225, agape, shalom)...'
                }
                className="w-full pl-8 pr-3 py-2 text-xs rounded-lg bg-canvas border border-border text-ink placeholder:text-ink-muted focus:outline-none focus:border-burgundy"
              />
            </div>

            {/* Active Selected Strong's Card */}
            {activeStrongs && (
              <div className="p-4 rounded-xl bg-elevated border border-gold/60 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-burgundy text-white text-xs font-mono font-bold">
                        {activeStrongs.strongsNumber}
                      </span>
                      <span className="text-[11px] uppercase text-gold font-semibold">
                        {activeStrongs.language === 'hebrew'
                          ? lang === 'ko' ? '히브리어 (구약)' : 'Hebrew (OT)'
                          : lang === 'ko' ? '헬라어 (신약)' : 'Greek (NT)'}
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-baseline gap-2.5 flex-wrap">
                      <span className="text-2xl font-semibold text-ink">{activeStrongs.lemma}</span>
                      <span className="text-sm italic text-burgundy font-medium">
                        {activeStrongs.transliteration}
                      </span>
                      <span className="text-xs text-ink-muted">({activeStrongs.pronunciation})</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveStrongs(null)}
                    className="p-1 rounded text-ink-muted hover:text-ink"
                    aria-label="Close lexicon detail"
                  >
                    <X size={14} />
                  </button>
                </div>

                <div className="text-xs font-semibold text-ink">
                  {activeStrongs.partOfSpeech} —{' '}
                  {lang === 'ko' ? activeStrongs.shortDefKo : activeStrongs.shortDef}
                </div>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  {lang === 'ko'
                    ? activeStrongs.fullDefKo ?? activeStrongs.fullDef
                    : activeStrongs.fullDef}
                </p>
                {activeStrongs.kjvUsage && (
                  <div className="text-[11px] text-ink-muted pt-1 border-t border-border">
                    <span className="font-semibold">KJV Usage:</span> {activeStrongs.kjvUsage}
                    {activeStrongs.occurrences ? ` (${activeStrongs.occurrences}x)` : ''}
                  </div>
                )}
                {activeStrongs.keyRefs && activeStrongs.keyRefs.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {activeStrongs.keyRefs.map((r, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => onNavigateToVerse(r.bookId, r.chapter, r.verse)}
                        className="text-[11px] px-2 py-0.5 rounded-md bg-surface border border-border hover:border-burgundy text-burgundy font-medium"
                      >
                        {formatReference(r, lang, true)}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Chapter Interlinear Word Studies */}
            {!strongsQuery.trim() && chapterWordStudies.length > 0 && (
              <div className="space-y-3">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  {lang === 'ko' ? '이 장의 원어 분해 (인터리니어)' : 'Chapter Interlinear Breakdown'}
                </div>
                {chapterWordStudies.map((vws) => (
                  <div
                    key={`${vws.bookId}-${vws.chapter}-${vws.verse}`}
                    className="p-3 rounded-xl bg-canvas border border-border space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-burgundy">
                        {formatReference(
                          { bookId: vws.bookId, chapter: vws.chapter, verse: vws.verse },
                          lang
                        )}
                      </span>
                      <span className="text-[10px] uppercase text-ink-muted">
                        {vws.language === 'hebrew' ? 'Hebrew' : 'Greek'}
                      </span>
                    </div>
                    <div
                      dir={vws.language === 'hebrew' ? 'rtl' : 'ltr'}
                      className="text-base font-serif text-ink bg-surface px-3 py-2 rounded-lg border border-border leading-relaxed"
                    >
                      {vws.originalText}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {vws.tokens.map((tok, i) => {
                        const hasEntry = tok.strongsNumber
                          ? Boolean(getStrongsEntry(tok.strongsNumber))
                          : false;
                        return (
                          <button
                            key={i}
                            type="button"
                            disabled={!hasEntry}
                            onClick={() => {
                              if (tok.strongsNumber) {
                                const entry = getStrongsEntry(tok.strongsNumber);
                                if (entry) setActiveStrongs(entry);
                              }
                            }}
                            className={`text-left px-2.5 py-1.5 rounded-lg border text-xs transition-colors ${
                              hasEntry
                                ? 'bg-surface border-border hover:border-burgundy cursor-pointer'
                                : 'bg-subtle/50 border-border/60 opacity-85 cursor-default'
                            }`}
                          >
                            <div className="flex items-center gap-1.5">
                              <span className="font-semibold text-ink">{tok.lemma ?? tok.surface}</span>
                              {tok.strongsNumber && (
                                <span className="text-[10px] font-mono text-burgundy font-bold">
                                  {tok.strongsNumber}
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-ink-muted">
                              {lang === 'ko' ? tok.glossKo ?? tok.gloss : tok.gloss}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Lexicon Browse / Search Results */}
            <div className="space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                {strongsQuery.trim()
                  ? lang === 'ko'
                    ? `사전 검색 결과 (${strongsResults.length})`
                    : `Lexicon Matches (${strongsResults.length})`
                  : lang === 'ko'
                  ? '핵심 히브리어·헬라어 원어 사전'
                  : 'Essential Hebrew & Greek Lexicon'}
              </div>
              <div className="space-y-1.5">
                {strongsResults.slice(0, strongsQuery.trim() ? 25 : 12).map((entry) => (
                  <button
                    key={entry.strongsNumber}
                    type="button"
                    onClick={() => setActiveStrongs(entry)}
                    className={`w-full text-left p-2.5 rounded-xl border transition-colors ${
                      activeStrongs?.strongsNumber === entry.strongsNumber
                        ? 'bg-gold-soft border-gold'
                        : 'bg-canvas/70 border-border hover:bg-elevated'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-[11px] font-mono font-bold text-burgundy shrink-0">
                          {entry.strongsNumber}
                        </span>
                        <span className="text-sm font-semibold text-ink">{entry.lemma}</span>
                        <span className="text-xs italic text-ink-muted truncate">
                          {entry.transliteration}
                        </span>
                      </div>
                    </div>
                    <div className="text-xs text-ink-secondary truncate mt-0.5">
                      {lang === 'ko' ? entry.shortDefKo : entry.shortDef}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= MY NOTES TAB ================= */}
        {activeTab === 'notes' && (
          <div className="space-y-4">
            <form
              onSubmit={handleSaveNote}
              className="p-3.5 rounded-xl bg-canvas border border-border space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-burgundy flex items-center gap-1.5">
                  <Plus size={14} />
                  {editingNoteId
                    ? lang === 'ko' ? '묵상 노트 수정' : 'Edit Verse Note'
                    : lang === 'ko' ? '새 구절 묵상 노트' : 'New Verse Note'}
                </span>
                <div className="flex items-center gap-1.5 text-xs">
                  <label className="text-ink-muted">{lang === 'ko' ? '절:' : 'Verse:'}</label>
                  <input
                    type="number"
                    min={1}
                    max={176}
                    value={noteVerse}
                    onChange={(e) => setNoteVerse(Math.max(1, parseInt(e.target.value, 10) || 1))}
                    className="w-14 px-2 py-0.5 rounded bg-surface border border-border text-ink text-xs"
                  />
                </div>
              </div>

              <input
                type="text"
                value={noteTitle}
                onChange={(e) => setNoteTitle(e.target.value)}
                placeholder={lang === 'ko' ? '제목 (선택)...' : 'Note title (optional)...'}
                className="w-full px-3 py-1.5 text-xs rounded-lg bg-surface border border-border text-ink placeholder:text-ink-muted focus:outline-none focus:border-burgundy"
              />
              <textarea
                rows={4}
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                placeholder={
                  lang === 'ko'
                    ? '이 구절에 대한 묵상, 기도, 적용점을 기록하세요...'
                    : 'Write your study reflections, observations, or prayer for this verse...'
                }
                className="w-full px-3 py-2 text-xs rounded-lg bg-surface border border-border text-ink placeholder:text-ink-muted focus:outline-none focus:border-burgundy resize-y"
              />
              <div className="flex items-center justify-end gap-2">
                {editingNoteId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingNoteId(null);
                      setNoteTitle('');
                      setNoteContent('');
                    }}
                    className="px-3 py-1.5 rounded-lg text-xs text-ink-muted hover:text-ink"
                  >
                    {lang === 'ko' ? '취소' : 'Cancel'}
                  </button>
                )}
                <button
                  type="submit"
                  disabled={!noteContent.trim()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-burgundy text-white text-xs font-medium hover:bg-burgundy-hover disabled:opacity-50 transition-colors"
                >
                  <Save size={13} />
                  {lang === 'ko' ? '저장' : 'Save Note'}
                </button>
              </div>
            </form>

            {/* Saved notes for this chapter */}
            <div className="space-y-2.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                {lang === 'ko'
                  ? `${chapterTitle}의 묵상 노트 (${chapterNotes.length})`
                  : `Notes in ${chapterTitle} (${chapterNotes.length})`}
              </div>
              {chapterNotes.length === 0 ? (
                <p className="text-xs text-ink-muted text-center py-6">
                  {lang === 'ko'
                    ? '이 장에 작성된 노트가 아직 없습니다.'
                    : 'No notes in this chapter yet. Select a verse or write one above.'}
                </p>
              ) : (
                chapterNotes.map((n) => (
                  <div
                    key={n.id}
                    className="p-3 rounded-xl bg-canvas/80 border border-border space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onNavigateToVerse(n.bookId, n.chapter, n.verse)}
                        className="text-xs font-semibold text-burgundy hover:underline"
                      >
                        {formatReference({ bookId: n.bookId, chapter: n.chapter, verse: n.verse }, lang)}
                      </button>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingNoteId(n.id);
                            setNoteVerse(n.verse);
                            setNoteTitle(n.title ?? '');
                            setNoteContent(n.content);
                          }}
                          className="text-[11px] px-1.5 py-0.5 rounded text-ink-muted hover:text-ink hover:bg-subtle"
                        >
                          {lang === 'ko' ? '편집' : 'Edit'}
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteNote(n.id)}
                          className="p-1 rounded text-ink-muted hover:text-red-600"
                          aria-label="Delete note"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                    {n.title && <div className="text-xs font-semibold text-ink">{n.title}</div>}
                    <p className="text-xs text-ink-secondary whitespace-pre-wrap leading-relaxed">
                      {n.content}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ================= SMART CHAPTER MAP SLOT ================= */}
        {activeTab === 'map' && smartMapSlot && <div>{smartMapSlot}</div>}
      </div>
    </aside>
  );
};
