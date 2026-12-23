import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, BookOpen, Check, ChevronRight, Search, X } from 'lucide-react';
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
  const [step, setStep] = useState<'books' | 'chapters'>('books');
  const [selectedBook, setSelectedBook] = useState<BibleBook | null>(
    () => BIBLE_BOOKS.find((b) => b.id === currentBookId) ?? BIBLE_BOOKS[0]
  );

  const booksPanelRef = useRef<HTMLDivElement>(null);
  const chaptersPanelRef = useRef<HTMLDivElement>(null);

  // Sync active book, reset to Books step, and clear search every time modal opens
  useEffect(() => {
    if (!isOpen) return;
    const current = BIBLE_BOOKS.find((b) => b.id === currentBookId) ?? BIBLE_BOOKS[0];
    setSelectedBook(current);
    setStep('books');
    setQuery('');
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, currentBookId, onClose]);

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

  const activeBook =
    selectedBook ?? BIBLE_BOOKS.find((b) => b.id === currentBookId) ?? BIBLE_BOOKS[0];

  const handleBookClick = (book: BibleBook) => {
    setSelectedBook(book);
    setStep('chapters');
    if (chaptersPanelRef.current) {
      chaptersPanelRef.current.scrollTop = 0;
    }
  };

  const handleBackToBooks = () => {
    setStep('books');
    if (booksPanelRef.current) {
      booksPanelRef.current.scrollTop = 0;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] sm:max-h-[86vh] flex flex-col rounded-2xl bg-surface border border-border-strong shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-border bg-elevated shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <BookOpen size={18} className="text-burgundy shrink-0" />
            <h2 className="font-semibold text-sm sm:text-base text-ink truncate">
              {lang === 'ko' ? '성경 권 · 장 선택' : 'Select Book & Chapter'}
            </h2>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-gold-soft text-gold font-medium shrink-0">
              {lang === 'ko' ? '66권' : '66 Books'}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-ink-muted hover:text-ink hover:bg-subtle transition-colors shrink-0"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        {/* Mobile 2-Step Breadcrumb Bar (< md) */}
        <div className="grid grid-cols-2 border-b border-border bg-canvas p-1.5 gap-1.5 shrink-0 md:hidden">
          <button
            type="button"
            onClick={handleBackToBooks}
            className={`px-3 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 min-h-[40px] ${
              step === 'books'
                ? 'bg-burgundy text-white shadow-sm'
                : 'bg-surface border border-border text-ink-secondary hover:text-ink'
            }`}
          >
            <span>{lang === 'ko' ? '1. 성경 (66권)' : '1. Books (66)'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setStep('chapters');
              if (chaptersPanelRef.current) chaptersPanelRef.current.scrollTop = 0;
            }}
            className={`px-3 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1 min-h-[40px] min-w-0 ${
              step === 'chapters'
                ? 'bg-burgundy text-white shadow-sm'
                : 'bg-surface border border-border text-ink-secondary hover:text-ink'
            }`}
          >
            <span className="truncate">
              {lang === 'ko'
                ? `2. ${activeBook.nameKo} (${activeBook.chapters}장)`
                : `2. ${activeBook.name} (${activeBook.chapters})`}
            </span>
          </button>
        </div>

        {/* Search & Testament Tabs — Always visible on desktop (>= md); on mobile shown on Books step only */}
        <div
          className={`px-4 sm:px-5 py-3 border-b border-border bg-canvas flex-wrap items-center gap-2.5 shrink-0 ${
            step === 'books' ? 'flex' : 'hidden md:flex'
          }`}
        >
          <div className="relative flex-1 min-w-[180px]">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === 'ko'
                  ? '성경 이름 검색 (예: 창세기, 시편, 요한)...'
                  : 'Filter books (e.g. Genesis, John, Ps, 요한)...'
              }
              className="w-full pl-9 pr-8 py-2 text-sm rounded-lg bg-surface border border-border text-ink placeholder:text-ink-muted focus:outline-none focus:border-burgundy"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded text-ink-muted hover:text-ink"
                aria-label="Clear filter"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="flex items-center rounded-lg border border-border bg-surface p-0.5 text-xs font-medium">
            {(
              [
                { id: 'ALL', en: 'All (66)', ko: '전체 (66)' },
                { id: 'OT', en: 'OT (39)', ko: '구약 (39)' },
                { id: 'NT', en: 'NT (27)', ko: '신약 (27)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTestament(tab.id)}
                className={`px-2.5 sm:px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${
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

        {/* Body: Mobile switches cleanly between Books & Chapters; Desktop (>= md) shows side-by-side split */}
        <div className="flex-1 min-h-0 flex flex-col md:grid md:grid-cols-12 overflow-hidden">
          {/* Books List Panel */}
          <div
            ref={booksPanelRef}
            className={`flex-1 min-h-0 overflow-y-auto p-4 pb-6 md:col-span-7 md:border-r border-border space-y-4 ${
              step === 'books' ? 'block' : 'hidden md:block'
            }`}
          >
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
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {group.books.map((book) => {
                      const isSelected = activeBook.id === book.id;
                      const isCurrent = currentBookId === book.id;
                      return (
                        <button
                          key={book.id}
                          type="button"
                          onClick={() => handleBookClick(book)}
                          className={`text-left px-3 py-2.5 min-h-[48px] rounded-xl border text-xs transition-all flex items-center justify-between gap-1.5 ${
                            isSelected
                              ? 'bg-burgundy text-white border-burgundy shadow-sm'
                              : isCurrent
                              ? 'bg-gold-soft border-gold text-ink font-medium'
                              : 'bg-canvas/70 border-border hover:border-border-strong hover:bg-elevated text-ink'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="font-semibold text-[13px] truncate">
                              {lang === 'ko' ? book.nameKo : book.name}
                            </div>
                            <div
                              className={`text-[10px] truncate ${
                                isSelected ? 'text-white/80' : 'text-ink-muted'
                              }`}
                            >
                              {lang === 'ko' ? book.name : book.nameKo}
                            </div>
                          </div>
                          <span
                            className={`text-[10px] shrink-0 px-1.5 py-0.5 rounded inline-flex items-center gap-0.5 ${
                              isSelected ? 'bg-white/20 text-white' : 'bg-subtle text-ink-muted'
                            }`}
                          >
                            {book.chapters}
                            <ChevronRight size={10} className="md:hidden" />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Chapters Grid Panel */}
          <div
            ref={chaptersPanelRef}
            className={`flex-1 min-h-0 overflow-y-auto p-4 pb-8 bg-canvas/50 md:col-span-5 flex-col ${
              step === 'chapters' ? 'flex' : 'hidden md:flex'
            }`}
          >
            {/* Mobile Back Button right at the top of the Chapters screen */}
            <div className="mb-3 md:hidden">
              <button
                type="button"
                onClick={handleBackToBooks}
                className="inline-flex items-center gap-2 px-3 py-2 min-h-[40px] rounded-xl bg-surface border border-border-strong text-xs font-semibold text-burgundy hover:bg-elevated transition-colors"
              >
                <ArrowLeft size={15} />
                <span>{lang === 'ko' ? '성경 목차로 돌아가기 (66권)' : 'All Books (66)'}</span>
              </button>
            </div>

            <div className="mb-3 pb-3 border-b border-border">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-lg sm:text-xl font-semibold text-ink scripture-text">
                  {lang === 'ko' ? activeBook.nameKo : activeBook.name}
                </h3>
                <span className="text-xs text-ink-muted">
                  {lang === 'ko' ? activeBook.name : activeBook.nameKo}
                </span>
              </div>
              <p className="text-xs text-ink-secondary mt-1 leading-relaxed">
                {lang === 'ko' ? activeBook.summaryKo : activeBook.summary}
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-[11px] text-ink-muted">
                <span>
                  {lang === 'ko' ? `저자: ${activeBook.authorKo}` : `Author: ${activeBook.author}`}
                </span>
                {activeBook.dateWritten && <span>• {activeBook.dateWritten}</span>}
              </div>
            </div>

            <div className="text-xs font-medium text-ink-secondary mb-2.5 flex items-center justify-between gap-2">
              <span>
                {lang === 'ko'
                  ? `장 선택 (1–${activeBook.chapters}장)`
                  : `Select Chapter (1–${activeBook.chapters})`}
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] text-gold whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-gold inline-block" />
                {lang === 'ko' ? '1,189장 전체 내장' : 'All 1,189 Chapters'}
              </span>
            </div>

            <div className="grid grid-cols-5 sm:grid-cols-6 gap-2">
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
                    className={`relative h-11 rounded-xl text-sm font-semibold border transition-all flex items-center justify-center ${
                      isActive
                        ? 'bg-burgundy text-white border-burgundy shadow-sm'
                        : bundled
                        ? 'bg-surface border-gold/60 text-ink hover:bg-gold-soft hover:border-gold'
                        : 'bg-surface/60 border-border text-ink-secondary hover:bg-elevated hover:text-ink'
                    }`}
                  >
                    {ch}
                    {bundled && !isActive && (
                      <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-gold" />
                    )}
                    {isActive && <Check size={11} className="absolute top-1 right-1" />}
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
