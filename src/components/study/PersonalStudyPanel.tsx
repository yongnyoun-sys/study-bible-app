import React, { useMemo, useState } from 'react';
import {
  Highlighter,
  Bookmark,
  StickyNote,
  NotebookPen,
  Trash2,
  ArrowRight,
  Plus,
  Save,
  Download,
  Search,
  BookOpen,
} from 'lucide-react';
import type {
  BibleVersionId,
  HighlightColor,
  SermonNote,
  UiLanguage,
  UserBookmark,
  UserHighlight,
  VerseNote,
  VerseReference,
} from '../../../shared/types';
import { formatReference, parseVerseReference } from '../../data/books';
import { getVersePreview, useOfflineBibleReady } from '../../data/offlineBible';
import { HIGHLIGHT_SWATCHES } from '../reader/VerseActionPopover';

type PersonalTab = 'highlights' | 'bookmarks' | 'notes' | 'sermons';

export interface PersonalStudyPanelProps {
  lang: UiLanguage;
  primaryVersion: BibleVersionId | string;
  highlights: UserHighlight[];
  bookmarks: UserBookmark[];
  notes: VerseNote[];
  sermons: SermonNote[];
  onDeleteHighlight: (id: string) => void;
  onDeleteBookmark: (id: string) => void;
  onSaveNote: (note: VerseNote) => void;
  onDeleteNote: (id: string) => void;
  onSaveSermon: (sermon: SermonNote) => void;
  onDeleteSermon: (id: string) => void;
  onNavigateToVerse: (bookId: number, chapter: number, verse?: number) => void;
}

export const PersonalStudyPanel: React.FC<PersonalStudyPanelProps> = ({
  lang,
  primaryVersion,
  highlights,
  bookmarks,
  notes,
  sermons,
  onDeleteHighlight,
  onDeleteBookmark,
  onSaveNote,
  onDeleteNote,
  onSaveSermon,
  onDeleteSermon,
  onNavigateToVerse,
}) => {
  const [activeTab, setActiveTab] = useState<PersonalTab>('highlights');
  const [colorFilter, setColorFilter] = useState<'all' | HighlightColor>('all');
  const [searchQuery, setSearchQuery] = useState('');
  useOfflineBibleReady(primaryVersion);

  // Sermon Editor State
  const [editingSermonId, setEditingSermonId] = useState<string | null>(null);
  const [sermonTitle, setSermonTitle] = useState('');
  const [sermonDate, setSermonDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [sermonSpeaker, setSermonSpeaker] = useState('');
  const [sermonRefsInput, setSermonRefsInput] = useState('');
  const [sermonOutline, setSermonOutline] = useState('');
  const [sermonContent, setSermonContent] = useState('');
  const [showSermonForm, setShowSermonForm] = useState(false);

  const filteredHighlights = useMemo(() => {
    return highlights.filter((h) => {
      if (colorFilter !== 'all' && h.color !== colorFilter) return false;
      if (!searchQuery.trim()) return true;
      const refStr = formatReference(h, lang).toLowerCase();
      const preview = (getVersePreview(h.bookId, h.chapter, h.verse, primaryVersion) ?? '').toLowerCase();
      return refStr.includes(searchQuery.toLowerCase()) || preview.includes(searchQuery.toLowerCase());
    });
  }, [highlights, colorFilter, searchQuery, lang, primaryVersion]);

  const filteredBookmarks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return bookmarks;
    return bookmarks.filter(
      (b) =>
        b.label.toLowerCase().includes(q) ||
        formatReference(b, lang).toLowerCase().includes(q)
    );
  }, [bookmarks, searchQuery, lang]);

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return notes;
    return notes.filter(
      (n) =>
        (n.title ?? '').toLowerCase().includes(q) ||
        n.content.toLowerCase().includes(q) ||
        formatReference(n, lang).toLowerCase().includes(q)
    );
  }, [notes, searchQuery, lang]);

  const filteredSermons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return sermons;
    return sermons.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        (s.speaker ?? '').toLowerCase().includes(q) ||
        s.content.toLowerCase().includes(q)
    );
  }, [sermons, searchQuery]);

  const handleSaveSermon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sermonTitle.trim() || !sermonContent.trim()) return;
    const refs: VerseReference[] = sermonRefsInput
      .split(/[,;\n]+/)
      .map((part) => parseVerseReference(part.trim()))
      .filter((r): r is VerseReference => Boolean(r));

    const now = new Date().toISOString();
    const existing = editingSermonId ? sermons.find((s) => s.id === editingSermonId) : undefined;
    const payload: SermonNote = {
      id: existing?.id ?? `sermon-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: sermonTitle.trim(),
      date: sermonDate || now.slice(0, 10),
      speaker: sermonSpeaker.trim() || undefined,
      passageRefs: refs,
      outline: sermonOutline.trim() || undefined,
      content: sermonContent.trim(),
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    };
    onSaveSermon(payload);
    setEditingSermonId(null);
    setSermonTitle('');
    setSermonSpeaker('');
    setSermonRefsInput('');
    setSermonOutline('');
    setSermonContent('');
    setShowSermonForm(false);
  };

  const startEditSermon = (s: SermonNote) => {
    setEditingSermonId(s.id);
    setSermonTitle(s.title);
    setSermonDate(s.date);
    setSermonSpeaker(s.speaker ?? '');
    setSermonRefsInput(s.passageRefs.map((r) => formatReference(r, lang)).join(', '));
    setSermonOutline(s.outline ?? '');
    setSermonContent(s.content);
    setShowSermonForm(true);
  };

  const exportMarkdown = () => {
    const lines: string[] = [
      `# ${lang === 'ko' ? '로고스 스터디 성경 — 개인 묵상 및 설교 노트' : 'Logos Study Bible — Personal Study Export'}`,
      `Exported: ${new Date().toLocaleDateString()}`,
      '',
    ];
    if (sermons.length > 0) {
      lines.push(`## ${lang === 'ko' ? '설교 / 경건 노트' : 'Sermon & Devotional Notebook'}`, '');
      for (const s of sermons) {
        lines.push(`### ${s.title} (${s.date}${s.speaker ? ` · ${s.speaker}` : ''})`);
        if (s.passageRefs.length > 0) {
          lines.push(`**Passages:** ${s.passageRefs.map((r) => formatReference(r, lang)).join(', ')}`);
        }
        if (s.outline) lines.push('', `> ${s.outline}`);
        lines.push('', s.content, '');
      }
    }
    if (notes.length > 0) {
      lines.push(`## ${lang === 'ko' ? '구절 묵상 노트' : 'Verse Notes'}`, '');
      for (const n of notes) {
        lines.push(`### ${formatReference(n, lang)}${n.title ? ` — ${n.title}` : ''}`, n.content, '');
      }
    }
    if (highlights.length > 0) {
      lines.push(`## ${lang === 'ko' ? '하이라이트' : 'Highlights'}`, '');
      for (const h of highlights) {
        const txt = getVersePreview(h.bookId, h.chapter, h.verse, primaryVersion) ?? '';
        lines.push(`- **${formatReference(h, lang)}** [${h.color}] ${txt}`);
      }
    }

    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `study-bible-notes-${new Date().toISOString().slice(0, 10)}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const tabs: Array<{ id: PersonalTab; labelEn: string; labelKo: string; count: number; icon: React.ReactNode }> = [
    { id: 'highlights', labelEn: 'Highlights', labelKo: '하이라이트', count: highlights.length, icon: <Highlighter size={15} /> },
    { id: 'bookmarks', labelEn: 'Bookmarks', labelKo: '책갈피', count: bookmarks.length, icon: <Bookmark size={15} /> },
    { id: 'notes', labelEn: 'Verse Notes', labelKo: '구절 묵상', count: notes.length, icon: <StickyNote size={15} /> },
    { id: 'sermons', labelEn: 'Sermon Notebook', labelKo: '설교 노트', count: sermons.length, icon: <NotebookPen size={15} /> },
  ];

  return (
    <div className="h-full min-h-0 flex flex-col bg-canvas overflow-hidden">
      {/* Header */}
      <div className="px-4 sm:px-8 py-4 sm:py-5 border-b border-border bg-surface shrink-0">
        <div className="max-w-5xl mx-auto space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-gold font-semibold">
                {lang === 'ko' ? '개인 성경 연구실' : 'Personal Study Suite'}
              </div>
              <h1 className="text-2xl font-semibold text-ink scripture-text mt-0.5">
                {lang === 'ko' ? '묵상 · 하이라이트 · 설교 노트' : 'Highlights, Notes & Sermon Notebook'}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={lang === 'ko' ? '내 기록 검색...' : 'Filter my study items...'}
                  className="pl-8 pr-3 py-1.5 text-xs rounded-lg bg-canvas border border-border text-ink placeholder:text-ink-muted focus:outline-none focus:border-burgundy w-44 sm:w-56"
                />
              </div>
              <button
                type="button"
                onClick={exportMarkdown}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-elevated border border-border hover:border-burgundy text-xs font-medium text-ink transition-colors whitespace-nowrap"
              >
                <Download size={14} className="text-burgundy" />
                <span className="hidden sm:inline">{lang === 'ko' ? 'Markdown 내보내기' : 'Export .md'}</span>
              </button>
            </div>
          </div>

          {/* Sub-navigation Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-burgundy text-white border-burgundy shadow-sm'
                      : 'bg-canvas border-border text-ink-secondary hover:bg-elevated'
                  }`}
                >
                  {tab.icon}
                  <span>{lang === 'ko' ? tab.labelKo : tab.labelEn}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                      active ? 'bg-white/20 text-white' : 'bg-subtle text-ink-muted'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-8 py-6 pb-14">
        <div className="max-w-5xl mx-auto space-y-5">
          {/* ================= HIGHLIGHTS ================= */}
          {activeTab === 'highlights' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setColorFilter('all')}
                  className={`px-3 py-1 rounded-full text-xs font-medium border ${
                    colorFilter === 'all'
                      ? 'bg-burgundy text-white border-burgundy'
                      : 'bg-surface border-border text-ink-secondary'
                  }`}
                >
                  {lang === 'ko' ? '전체 색상' : 'All Colors'}
                </button>
                {HIGHLIGHT_SWATCHES.map((sw) => (
                  <button
                    key={sw.color}
                    type="button"
                    onClick={() => setColorFilter(sw.color)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${
                      colorFilter === sw.color
                        ? 'bg-elevated border-burgundy text-ink'
                        : 'bg-surface border-border text-ink-secondary'
                    }`}
                  >
                    <span className={`w-3 h-3 rounded-full border ${sw.dotClass}`} />
                    {lang === 'ko' ? sw.labelKo : sw.labelEn}
                  </button>
                ))}
              </div>

              {filteredHighlights.length === 0 ? (
                <EmptyState lang={lang} />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {filteredHighlights.map((h) => {
                    const preview = getVersePreview(h.bookId, h.chapter, h.verse, primaryVersion);
                    return (
                      <div
                        key={h.id}
                        className={`p-4 rounded-xl border border-border bg-surface space-y-2`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => onNavigateToVerse(h.bookId, h.chapter, h.verse)}
                            className="text-sm font-semibold text-burgundy hover:underline inline-flex items-center gap-1"
                          >
                            {formatReference(h, lang)}
                            <ArrowRight size={13} />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteHighlight(h.id)}
                            className="p-1 rounded text-ink-muted hover:text-red-600"
                            aria-label="Remove highlight"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        {preview && (
                          <p className={`text-sm text-ink scripture-text p-2.5 rounded-lg verse-hl-${h.color}`}>
                            {preview}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ================= BOOKMARKS ================= */}
          {activeTab === 'bookmarks' && (
            <div className="space-y-3">
              {filteredBookmarks.length === 0 ? (
                <EmptyState lang={lang} />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {filteredBookmarks.map((b) => {
                    const preview = b.verse
                      ? getVersePreview(b.bookId, b.chapter, b.verse, primaryVersion)
                      : null;
                    return (
                      <div
                        key={b.id}
                        className="p-4 rounded-xl bg-surface border border-border flex flex-col justify-between gap-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => onNavigateToVerse(b.bookId, b.chapter, b.verse)}
                            className="inline-flex items-center gap-2 text-sm font-semibold text-burgundy hover:underline"
                          >
                            <Bookmark size={14} className="text-gold fill-current" />
                            <span>{formatReference(b, lang)}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteBookmark(b.id)}
                            className="p-1 rounded text-ink-muted hover:text-red-600"
                            aria-label="Remove bookmark"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        {preview && (
                          <p className="text-xs text-ink-secondary scripture-text line-clamp-2">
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

          {/* ================= VERSE NOTES ================= */}
          {activeTab === 'notes' && (
            <div className="space-y-3">
              {filteredNotes.length === 0 ? (
                <EmptyState lang={lang} />
              ) : (
                filteredNotes.map((n) => (
                  <div
                    key={n.id}
                    className="p-4 rounded-xl bg-surface border border-border space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onNavigateToVerse(n.bookId, n.chapter, n.verse)}
                        className="text-sm font-semibold text-burgundy hover:underline inline-flex items-center gap-1"
                      >
                        <BookOpen size={14} />
                        {formatReference(n, lang)}
                        {n.title ? ` — ${n.title}` : ''}
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteNote(n.id)}
                        className="p-1 rounded text-ink-muted hover:text-red-600"
                        aria-label="Delete verse note"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <p className="text-sm text-ink-secondary whitespace-pre-wrap leading-relaxed">
                      {n.content}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}

          {/* ================= SERMON & DEVOTIONAL NOTEBOOK ================= */}
          {activeTab === 'sermons' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-ink">
                  {lang === 'ko' ? '설교 및 경건 노트북' : 'Sermon & Devotional Notebook'}
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setEditingSermonId(null);
                    setSermonTitle('');
                    setSermonSpeaker('');
                    setSermonRefsInput('');
                    setSermonOutline('');
                    setSermonContent('');
                    setShowSermonForm((v) => !v);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-burgundy text-white text-xs font-medium hover:bg-burgundy-hover transition-colors"
                >
                  <Plus size={14} />
                  {lang === 'ko' ? '새 설교 노트' : 'New Sermon Note'}
                </button>
              </div>

              {showSermonForm && (
                <form
                  onSubmit={handleSaveSermon}
                  className="p-5 rounded-2xl bg-surface border border-border-strong shadow-sm space-y-3"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      required
                      value={sermonTitle}
                      onChange={(e) => setSermonTitle(e.target.value)}
                      placeholder={lang === 'ko' ? '설교 / 묵상 제목*' : 'Sermon / Devotional Title*'}
                      className="sm:col-span-2 px-3 py-2 text-sm rounded-lg bg-canvas border border-border text-ink focus:outline-none focus:border-burgundy"
                    />
                    <input
                      type="date"
                      value={sermonDate}
                      onChange={(e) => setSermonDate(e.target.value)}
                      className="px-3 py-2 text-sm rounded-lg bg-canvas border border-border text-ink focus:outline-none focus:border-burgundy"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={sermonSpeaker}
                      onChange={(e) => setSermonSpeaker(e.target.value)}
                      placeholder={lang === 'ko' ? '설교자 (선택)' : 'Preacher / Speaker (optional)'}
                      className="px-3 py-2 text-xs rounded-lg bg-canvas border border-border text-ink focus:outline-none focus:border-burgundy"
                    />
                    <input
                      type="text"
                      value={sermonRefsInput}
                      onChange={(e) => setSermonRefsInput(e.target.value)}
                      placeholder={
                        lang === 'ko'
                          ? '본문 구절 연결 (예: 요 3:16, 롬 8:28)'
                          : 'Link passages (e.g. John 3:16, Rom 8:28)'
                      }
                      className="px-3 py-2 text-xs rounded-lg bg-canvas border border-border text-ink focus:outline-none focus:border-burgundy"
                    />
                  </div>
                  <input
                    type="text"
                    value={sermonOutline}
                    onChange={(e) => setSermonOutline(e.target.value)}
                    placeholder={lang === 'ko' ? '핵심 요지 / 대지 요약 (선택)' : 'Key theme or outline summary (optional)'}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-canvas border border-border text-ink focus:outline-none focus:border-burgundy"
                  />
                  <textarea
                    rows={6}
                    required
                    value={sermonContent}
                    onChange={(e) => setSermonContent(e.target.value)}
                    placeholder={
                      lang === 'ko'
                        ? '설교 내용, 받은 은혜, 삶의 적용점을 자유롭게 작성하세요...'
                        : 'Write your sermon notes, exposition points, and personal application...'
                    }
                    className="w-full px-3 py-2 text-sm rounded-lg bg-canvas border border-border text-ink focus:outline-none focus:border-burgundy resize-y"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowSermonForm(false)}
                      className="px-3 py-1.5 rounded-lg text-xs text-ink-muted hover:text-ink"
                    >
                      {lang === 'ko' ? '취소' : 'Cancel'}
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-burgundy text-white text-xs font-medium hover:bg-burgundy-hover"
                    >
                      <Save size={13} />
                      {lang === 'ko' ? '저장하기' : 'Save Sermon'}
                    </button>
                  </div>
                </form>
              )}

              {filteredSermons.length === 0 && !showSermonForm ? (
                <div className="p-8 rounded-2xl bg-surface border border-border text-center text-sm text-ink-muted">
                  {lang === 'ko'
                    ? '아직 작성된 설교 노트가 없습니다. 상단의 "새 설교 노트" 버튼을 눌러 시작해 보세요.'
                    : 'No sermon notes yet. Click "New Sermon Note" above to start your devotional notebook.'}
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredSermons.map((s) => (
                    <article
                      key={s.id}
                      className="p-5 rounded-2xl bg-surface border border-border space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-base font-semibold text-ink scripture-text">
                            {s.title}
                          </h3>
                          <div className="text-xs text-ink-muted mt-0.5">
                            {s.date}
                            {s.speaker ? ` • ${s.speaker}` : ''}
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => startEditSermon(s)}
                            className="text-xs px-2 py-1 rounded-lg bg-canvas border border-border text-ink-secondary hover:text-ink"
                          >
                            {lang === 'ko' ? '편집' : 'Edit'}
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteSermon(s.id)}
                            className="p-1.5 rounded text-ink-muted hover:text-red-600"
                            aria-label="Delete sermon note"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>

                      {s.passageRefs.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {s.passageRefs.map((ref, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => onNavigateToVerse(ref.bookId, ref.chapter, ref.verse)}
                              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gold-soft text-gold hover:bg-burgundy hover:text-white text-xs font-medium transition-colors"
                            >
                              {formatReference(ref, lang)}
                              <ArrowRight size={11} />
                            </button>
                          ))}
                        </div>
                      )}

                      {s.outline && (
                        <div className="text-xs italic text-burgundy border-l-2 border-burgundy/40 pl-3">
                          {s.outline}
                        </div>
                      )}

                      <p className="text-sm text-ink-secondary whitespace-pre-wrap leading-relaxed">
                        {s.content}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const EmptyState: React.FC<{ lang: UiLanguage }> = ({ lang }) => (
  <div className="p-10 rounded-2xl bg-surface border border-border text-center text-sm text-ink-muted">
    {lang === 'ko'
      ? '아직 저장된 항목이 없습니다. 성경을 읽으며 구절을 클릭해 형광펜, 책갈피 또는 묵상 노트를 추가해 보세요.'
      : 'No saved items yet. Click any verse in the Bible Reader to highlight, bookmark, or add a study note.'}
  </div>
);
