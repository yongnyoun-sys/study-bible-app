import React, { useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  Copy,
  Check,
  PenLine,
  BookOpen,
  Languages,
  Columns2,
  X,
} from 'lucide-react';
import type { HighlightColor, UiLanguage } from '../../../shared/types';
import { formatReference } from '../../data/books';

export const HIGHLIGHT_SWATCHES: Array<{
  color: HighlightColor;
  labelEn: string;
  labelKo: string;
  dotClass: string;
}> = [
  { color: 'gold', labelEn: 'Gold', labelKo: '황금', dotClass: 'bg-amber-300 border-amber-500' },
  { color: 'sage', labelEn: 'Sage', labelKo: '세이지', dotClass: 'bg-emerald-300 border-emerald-600' },
  { color: 'sky', labelEn: 'Sky', labelKo: '하늘', dotClass: 'bg-sky-300 border-sky-600' },
  { color: 'rose', labelEn: 'Rose', labelKo: '장미', dotClass: 'bg-rose-300 border-rose-500' },
  { color: 'lavender', labelEn: 'Lavender', labelKo: '라벤더', dotClass: 'bg-purple-300 border-purple-500' },
];

export interface VerseActionPopoverProps {
  bookId: number;
  chapter: number;
  verse: number;
  verseText: string;
  versionLabel: string;
  lang: UiLanguage;
  currentHighlight?: HighlightColor;
  isBookmarked: boolean;
  onHighlight: (color: HighlightColor | null) => void;
  onToggleBookmark: () => void;
  onAddNote: () => void;
  onCompareVersions: () => void;
  onOpenCommentary: () => void;
  onOpenStrongs: () => void;
  onClose: () => void;
}

export const VerseActionPopover: React.FC<VerseActionPopoverProps> = ({
  bookId,
  chapter,
  verse,
  verseText,
  versionLabel,
  lang,
  currentHighlight,
  isBookmarked,
  onHighlight,
  onToggleBookmark,
  onAddNote,
  onCompareVersions,
  onOpenCommentary,
  onOpenStrongs,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);
  const refLabel = formatReference({ bookId, chapter, verse }, lang);

  const handleCopy = async () => {
    const citation = `"${verseText}" — ${refLabel} (${versionLabel})`;
    try {
      await navigator.clipboard.writeText(citation);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Fallback copy
      const ta = document.createElement('textarea');
      ta.value = citation;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    }
  };

  return (
    <div
      className="my-2.5 p-3 rounded-xl bg-surface border border-border-strong shadow-lg flex flex-col gap-2.5"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Top Row: Reference + Highlight Swatches + Close */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-border">
        <span className="text-xs font-semibold text-burgundy tracking-wide">{refLabel}</span>

        <div className="flex items-center gap-1.5">
          <span className="text-[11px] text-ink-muted mr-1">
            {lang === 'ko' ? '형광펜' : 'Highlight'}
          </span>
          {HIGHLIGHT_SWATCHES.map((sw) => {
            const active = currentHighlight === sw.color;
            return (
              <button
                key={sw.color}
                type="button"
                title={lang === 'ko' ? sw.labelKo : sw.labelEn}
                onClick={() => onHighlight(active ? null : sw.color)}
                className={`w-6 h-6 rounded-full border-2 transition-transform flex items-center justify-center ${
                  sw.dotClass
                } ${active ? 'scale-110 ring-2 ring-burgundy' : 'hover:scale-105'}`}
              >
                {active && <Check size={12} className="text-stone-900" />}
              </button>
            );
          })}
          {currentHighlight && (
            <button
              type="button"
              onClick={() => onHighlight(null)}
              className="text-[11px] px-1.5 py-0.5 rounded text-ink-muted hover:text-ink hover:bg-subtle"
              title={lang === 'ko' ? '하이라이트 제거' : 'Remove highlight'}
            >
              {lang === 'ko' ? '해제' : 'Clear'}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="ml-1 p-1 rounded-md text-ink-muted hover:text-ink hover:bg-subtle"
            aria-label="Close verse actions"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Action Buttons Row */}
      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        <button
          type="button"
          onClick={onToggleBookmark}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition-colors ${
            isBookmarked
              ? 'bg-gold-soft border-gold text-ink font-medium'
              : 'bg-canvas border-border text-ink-secondary hover:text-ink hover:bg-elevated'
          }`}
        >
          {isBookmarked ? <BookmarkCheck size={14} className="text-gold" /> : <Bookmark size={14} />}
          {isBookmarked
            ? lang === 'ko' ? '책갈피됨' : 'Bookmarked'
            : lang === 'ko' ? '책갈피' : 'Bookmark'}
        </button>

        <button
          type="button"
          onClick={onAddNote}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-canvas border border-border text-ink-secondary hover:text-ink hover:bg-elevated transition-colors"
        >
          <PenLine size={14} className="text-burgundy" />
          {lang === 'ko' ? '묵상 노트' : 'Add Note'}
        </button>

        <button
          type="button"
          onClick={onOpenCommentary}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-canvas border border-border text-ink-secondary hover:text-ink hover:bg-elevated transition-colors"
        >
          <BookOpen size={14} className="text-burgundy" />
          {lang === 'ko' ? '주석 보기' : 'Commentary'}
        </button>

        <button
          type="button"
          onClick={onOpenStrongs}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-canvas border border-border text-ink-secondary hover:text-ink hover:bg-elevated transition-colors"
        >
          <Languages size={14} className="text-gold" />
          {lang === 'ko' ? '스트롱 원어' : 'Strong’s'}
        </button>

        <button
          type="button"
          onClick={onCompareVersions}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-canvas border border-border text-ink-secondary hover:text-ink hover:bg-elevated transition-colors"
        >
          <Columns2 size={14} />
          {lang === 'ko' ? '역본 비교' : 'Compare'}
        </button>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-canvas border border-border text-ink-secondary hover:text-ink hover:bg-elevated transition-colors"
        >
          {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
          {copied
            ? lang === 'ko' ? '복사됨!' : 'Copied!'
            : lang === 'ko' ? '구절 복사' : 'Copy'}
        </button>
      </div>
    </div>
  );
};
