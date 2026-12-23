import React, { useMemo, useState } from 'react';
import { BookOpen, Search, X, Check } from 'lucide-react';
import type { BibleBook, Testament, UiLanguage } from '../../../shared/types';
import { BIBLE_BOOKS, BOOK_CATEGORIES } from '../../data/books';
import { hasBundledChapter } from '../../data/offlineBible';

export interface BookChapterPickerProps {
  isOpen: boolean;
  onClose: () => void;
  currentBookId: number;
  currentChapter: number;
  lang: UiLanguage;
  onSelect: (bookId: number, chapter: number) => void;
}

export const BookChapterPicker: React.FC<BookChapterPickerProps> = ({
  isOpen,
  onClose,
  currentBookId,
  currentChapter,
  lang,
  onSelect,
}) => {
  const [query, setQuery] = useState('');
  const [activeTestament, setActiveTestament] = useState<'ALL' | Testament>('ALL');
  const [selectedBook, setSelectedBook] = useState<BibleBook | null>(
    () => BIBLE_BOOKS.find((b) => b.id === currentBookId) ?? BIBLE_BOOKS[0]
  );

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BIBLE_BOOKS.filter((book) => {
      if (activeTestament !== 'ALL' && book.testament !== activeTestament) return false;
      if (!q) return true;
      return (
        book.name.toLowerCase().includes(q) ||
        book.abbr.toLowerCase().includes(q) ||
        book.nameKo.includes(query.trim()) ||
        book.abbrKo.includes(query.trim()) ||
        book.category.toLowerCase().includes(q) ||
        book.categoryKo.includes(query.trim())
      );
    });
  }, [query, activeTestament]);

  const groupedBooks = useMemo(() => {
    return BOOK_CATEGORIES.map((cat) => ({
      ...cat,
      books: filteredBooks.filter((b) => b.category === cat.id),
    })).filter((g) => g.books.length > 0);
  }, [filteredBooks]);

  if (!isOpen) return null;

  const activeBook = selectedBook ?? BIBLE_BOOKS.find((b) => b.id === currentBookId) ?? BIBLE_BOOKS[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[86vh] flex flex-col rounded-2xl bg-surface border border-border-strong shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-border bg-elevated">
          <div className="flex items-center gap-2.5">
            <BookOpen size={19} className="text-burgundy" />
            <h2 className="font-semibold text-base text-ink">
              {lang === 'ko' ? '성경 권 · 장 선택' : 'Select Book & Chapter'}
            </h2>
            <span className="text-xs px-2 py-0.5 rounded-full bg-gold-soft text-gold font-medium">
              {lang === 'ko' ? '66권' : '66 Books'}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-ink-muted hover:text-ink hover:bg-subtle transition-colors"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        {/* Search & Testament Tabs */}
        <div className="px-5 py-3 border-b border-border bg-canvas flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === 'ko'
                  ? '성경 이름 검색 (예: 요한, 시편, 롬, John, Ps)...'
                  : 'Filter books in English or Korean (e.g. John, 요한, Ps, 시)...'
              }
              autoFocus
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg bg-surface border border-border text-ink placeholder:text-ink-muted focus:outline-none focus:border-burgundy"
            />
          </div>

          <div className="flex items-center rounded-lg border border-border bg-surface p-0.5 text-xs font-medium">
            {(
              [
                { id: 'ALL', en: 'All (66)', ko: '전체 (66)' },
                { id: 'OT', en: 'Old Testament (39)', ko: '구약 (39)' },
                { id: 'NT', en: 'New Testament (27)', ko: '신약 (27)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTestament(tab.id)}
                className={`px-3 py-1.5 rounded-md transition-colors ${
                  activeTestament === tab.id
                    ? 'bg-burgundy text-white'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {lang === 'ko' ? tab.ko : tab.en}
              </button>
            ))}
          </div>
        </div>

        {/* Split Body: Left Books, Right Chapters */}
        <div className="flex-1 min-h-0 flex flex-col md:grid md:grid-cols-12 overflow-y-auto md:overflow-hidden">
          {/* Books List */}
          <div className="md:col-span-7 md:min-h-0 md:overflow-y-auto p-4 border-b md:border-b-0 md:border-r border-border space-y-4">
            {groupedBooks.length === 0 ? (
              <p className="text-sm text-ink-muted text-center py-8">
                {lang === 'ko' ? '일치하는 성경 권이 없습니다.' : 'No books match your filter.'}
              </p>
            ) : (
              groupedBooks.map((group) => (
                <div key={group.id}>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-2 flex items-center justify-between">
                    <span>{lang === 'ko' ? group.nameKo : group.name}</span>
                    <span className="text-[10px] opacity-75">
                      {group.testament === 'OT'
                        ? lang === 'ko' ? '구약' : 'OT'
                        : lang === 'ko' ? '신약' : 'NT'}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                    {group.books.map((book) => {
                      const isSelected = activeBook.id === book.id;
                      const isCurrent = currentBookId === book.id;
                      return (
                        <button
                          key={book.id}
                          type="button"
                          onClick={() => setSelectedBook(book)}
                          className={`text-left px-2.5 py-2 rounded-lg border text-xs transition-all flex items-center justify-between gap-1 ${
                            isSelected
                              ? 'bg-burgundy text-white border-burgundy shadow-sm'
                              : isCurrent
                              ? 'bg-gold-soft border-gold text-ink font-medium'
                              : 'bg-canvas/70 border-border hover:border-border-strong hover:bg-elevated text-ink'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="font-medium truncate">
                              {lang === 'ko' ? book.nameKo : book.name}
                            </div>
                            <div
                              className={`text-[10px] truncate ${
                                isSelected ? 'text-white/75' : 'text-ink-muted'
                              }`}
                            >
                              {lang === 'ko' ? book.name : book.nameKo}
                            </div>
                          </div>
                          <span
                            className={`text-[10px] shrink-0 px-1.5 py-0.5 rounded ${
                              isSelected ? 'bg-white/20 text-white' : 'bg-subtle text-ink-muted'
                            }`}
                          >
                            {book.chapters}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Chapter Grid */}
          <div className="md:col-span-5 md:min-h-0 md:overflow-y-auto p-4 bg-canvas/50 flex flex-col">
            <div className="mb-3 pb-3 border-b border-border">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold text-ink scripture-text">
                  {lang === 'ko' ? activeBook.nameKo : activeBook.name}
                </h3>
                <span className="text-xs text-ink-muted">
                  {lang === 'ko' ? activeBook.name : activeBook.nameKo}
                </span>
              </div>
              <p className="text-xs text-ink-secondary mt-1 leading-relaxed">
                {lang === 'ko' ? activeBook.summaryKo : activeBook.summary}
              </p>
              <div className="flex items-center gap-3 mt-2 text-[11px] text-ink-muted">
                <span>
                  {lang === 'ko' ? `저자: ${activeBook.authorKo}` : `Author: ${activeBook.author}`}
                </span>
                {activeBook.dateWritten && <span>• {activeBook.dateWritten}</span>}
              </div>
            </div>

            <div className="text-xs font-medium text-ink-secondary mb-2 flex items-center justify-between">
              <span>
                {lang === 'ko'
                  ? `장 선택 (총 ${activeBook.chapters}장)`
                  : `Select Chapter (${activeBook.chapters})`}
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] text-gold">
                <span className="w-2 h-2 rounded-full bg-gold inline-block" />
                {lang === 'ko' ? '1,189장 전체 내장' : 'All 1,189 Chapters'}
              </span>
            </div>

            <div className="grid grid-cols-5 sm:grid-cols-6 gap-1.5">
              {Array.from({ length: activeBook.chapters }, (_, i) => i + 1).map((ch) => {
                const isActive = activeBook.id === currentBookId && ch === currentChapter;
                const bundled = hasBundledChapter(activeBook.id, ch);
                return (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => {
                      onSelect(activeBook.id, ch);
                      onClose();
                    }}
                    className={`relative h-9 rounded-lg text-xs font-medium border transition-all flex items-center justify-center ${
                      isActive
                        ? 'bg-burgundy text-white border-burgundy shadow-sm'
                        : bundled
                        ? 'bg-surface border-gold/60 text-ink hover:bg-gold-soft hover:border-gold'
                        : 'bg-surface/60 border-border text-ink-secondary hover:bg-elevated hover:text-ink'
                    }`}
                  >
                    {ch}
                    {bundled && !isActive && (
                      <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-gold" />
                    )}
                    {isActive && <Check size={10} className="absolute top-1 right-1" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
