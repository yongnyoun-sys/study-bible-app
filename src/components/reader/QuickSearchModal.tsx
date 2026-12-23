import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  X,
  BookOpen,
  Tag,
  Languages,
  Music,
  ArrowRight,
  Keyboard,
  Sparkles,
} from 'lucide-react';
import type { BibleVersionId, SearchResult, UiLanguage } from '../../../shared/types';
import { api } from '../../lib/api';
import { formatReference, parseVerseReference } from '../../data/books';
import { searchOfflineBible, useOfflineBibleReady } from '../../data/offlineBible';
import { searchTopics } from '../../data/topicsAndRefs';
import { searchStrongs } from '../../data/strongs';

export interface QuickSearchHymnHit {
  number: number;
  titleKo: string;
  titleEn: string;
}

export interface QuickSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: UiLanguage;
  primaryVersion: BibleVersionId | string;
  onNavigateToVerse: (bookId: number, chapter: number, verse?: number) => void;
  onSelectTopic?: (topicId: string) => void;
  onSelectStrongs?: (strongsNumber: string) => void;
  onSelectHymn?: (hymnNumber: number) => void;
  searchHymns?: (query: string) => QuickSearchHymnHit[];
}

export const QuickSearchModal: React.FC<QuickSearchModalProps> = ({
  isOpen,
  onClose,
  lang,
  primaryVersion,
  onNavigateToVerse,
  onSelectTopic,
  onSelectStrongs,
  onSelectHymn,
  searchHymns,
}) => {
  const [query, setQuery] = useState('');
  const [liveResults, setLiveResults] = useState<SearchResult[]>([]);
  const [isSearchingLive, setIsSearchingLive] = useState(false);
  const offlineReady = useOfflineBibleReady(primaryVersion);

  // Global Cmd/Ctrl+K shortcut handled here as a fallback if not handled in App, plus Escape to close
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const parsedRef = useMemo(() => parseVerseReference(query), [query]);

  const offlineVerses = useMemo(() => {
    if (!query.trim() || query.trim().length < 2) return [];
    void offlineReady;
    return searchOfflineBible(query, primaryVersion, 12);
  }, [query, primaryVersion, offlineReady]);

  const topicHits = useMemo(() => {
    if (!query.trim()) return [];
    return searchTopics(query).slice(0, 5);
  }, [query]);

  const strongsHits = useMemo(() => {
    if (!query.trim()) return [];
    return searchStrongs(query).slice(0, 5);
  }, [query]);

  const hymnHits = useMemo(() => {
    if (!query.trim() || !searchHymns) return [];
    return searchHymns(query).slice(0, 5);
  }, [query, searchHymns]);

  // Optionally try live backend search when typing keywords
  useEffect(() => {
    const q = query.trim();
    if (!isOpen || q.length < 3 || parsedRef) {
      setLiveResults([]);
      return;
    }
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      setIsSearchingLive(true);
      try {
        const res = await api.searchBible(q, primaryVersion);
        if (!cancelled && res.results && res.results.length > 0 && !res.fallbackNeeded) {
          setLiveResults(res.results.slice(0, 10));
        } else if (!cancelled) {
          setLiveResults([]);
        }
      } catch {
        if (!cancelled) setLiveResults([]);
      } finally {
        if (!cancelled) setIsSearchingLive(false);
      }
    }, 260);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [query, isOpen, primaryVersion, parsedRef]);

  const displayedVerses = liveResults.length > 0 ? liveResults : offlineVerses;

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (parsedRef) {
      onNavigateToVerse(parsedRef.bookId, parsedRef.chapter, parsedRef.verse);
      onClose();
      return;
    }
    if (displayedVerses.length > 0) {
      const first = displayedVerses[0];
      onNavigateToVerse(first.bookId, first.chapter, first.verse);
      onClose();
    }
  };

  const quickExamples = [
    { label: 'John 3:16', bookId: 43, chapter: 3, verse: 16 },
    { label: '시 23:1', bookId: 19, chapter: 23, verse: 1 },
    { label: 'Rom 8:28', bookId: 45, chapter: 8, verse: 28 },
    { label: '창 1:1', bookId: 1, chapter: 1, verse: 1 },
    { label: 'Phil 4:13', bookId: 50, chapter: 4, verse: 13 },
    { label: '사 53:5', bookId: 23, chapter: 53, verse: 5 },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-3 sm:px-6 bg-black/55 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-surface border border-border-strong shadow-2xl overflow-hidden flex flex-col max-h-[78vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <form onSubmit={handleSubmit} className="flex items-center gap-3 px-4 py-3.5 border-b border-border bg-elevated">
          <Search size={19} className="text-burgundy shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            placeholder={
              lang === 'ko'
                ? '구절 바로가기 (요 3:16, 롬 8:28), 성경 검색, 주제, 스트롱(G3056), 찬송가...'
                : 'Jump to verse (John 3:16, 요 3:16, Ps 23), search Scripture, topics, Strong’s, hymns...'
            }
            className="flex-1 bg-transparent text-sm sm:text-base text-ink placeholder:text-ink-muted focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="p-1 rounded text-ink-muted hover:text-ink"
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}
          <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 text-[11px] font-mono rounded bg-subtle text-ink-muted border border-border">
            ESC
          </kbd>
        </form>

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-4 space-y-5">
          {/* Direct Reference Jump */}
          {parsedRef && (
            <button
              type="button"
              onClick={() => {
                onNavigateToVerse(parsedRef.bookId, parsedRef.chapter, parsedRef.verse);
                onClose();
              }}
              className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-burgundy-soft border border-burgundy/40 hover:bg-burgundy hover:text-white text-ink transition-all group"
            >
              <div className="flex items-center gap-3">
                <BookOpen size={18} className="text-burgundy group-hover:text-white" />
                <div className="text-left">
                  <div className="text-sm font-semibold">
                    {lang === 'ko' ? '구절로 바로 이동: ' : 'Jump to Passage: '}
                    {formatReference(parsedRef, lang)}
                  </div>
                  <div className="text-xs text-ink-muted group-hover:text-white/80">
                    {formatReference(parsedRef, lang === 'ko' ? 'en' : 'ko')}
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium">
                {lang === 'ko' ? '열기' : 'Open'} <ArrowRight size={14} />
              </span>
            </button>
          )}

          {/* Empty state with quick jumps */}
          {!query.trim() && (
            <div className="space-y-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2.5 flex items-center gap-1.5">
                  <Sparkles size={13} className="text-gold" />
                  {lang === 'ko' ? '빠른 성경 구절 이동' : 'Quick Scripture Jumps'}
                </div>
                <div className="flex flex-wrap gap-2">
                  {quickExamples.map((ex) => (
                    <button
                      key={ex.label}
                      type="button"
                      onClick={() => {
                        onNavigateToVerse(ex.bookId, ex.chapter, ex.verse);
                        onClose();
                      }}
                      className="px-3 py-1.5 rounded-lg bg-canvas border border-border hover:border-burgundy text-xs font-medium text-ink transition-colors"
                    >
                      {ex.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="rounded-xl bg-canvas border border-border p-3.5 text-xs text-ink-secondary space-y-1.5">
                <div className="font-semibold text-ink">
                  {lang === 'ko' ? '검색 팁' : 'Search Tips'}
                </div>
                <p>
                  • {lang === 'ko' ? '영문/한글 구절 입력: ' : 'Verse jump: '}
                  <code className="px-1 py-0.5 rounded bg-subtle">John 3:16</code>,{' '}
                  <code className="px-1 py-0.5 rounded bg-subtle">요 3:16</code>,{' '}
                  <code className="px-1 py-0.5 rounded bg-subtle">Ps 23</code>,{' '}
                  <code className="px-1 py-0.5 rounded bg-subtle">롬 8:28</code>
                </p>
                <p>
                  • {lang === 'ko' ? '원어 스트롱 코드: ' : 'Strong’s lexicon: '}
                  <code className="px-1 py-0.5 rounded bg-subtle">G3056</code>,{' '}
                  <code className="px-1 py-0.5 rounded bg-subtle">H2617</code>,{' '}
                  <code className="px-1 py-0.5 rounded bg-subtle">agape</code>,{' '}
                  <code className="px-1 py-0.5 rounded bg-subtle">shalom</code>
                </p>
                <p>
                  • {lang === 'ko' ? '본문 단어, 주제, 찬송가 제목/번호 검색 지원' : 'Keyword search across English & Korean Scripture, Nave’s Topics, and Hymns'}
                </p>
              </div>
            </div>
          )}

          {/* Scripture Keyword Matches */}
          {displayedVerses.length > 0 && (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <BookOpen size={13} className="text-burgundy" />
                  {lang === 'ko' ? '성경 본문 검색 결과' : 'Scripture Matches'} ({displayedVerses.length})
                </span>
                {isSearchingLive && (
                  <span className="text-[11px] text-gold">
                    {lang === 'ko' ? '실시간 검색 중...' : 'Checking live...'}
                  </span>
                )}
              </div>
              <div className="space-y-1.5">
                {displayedVerses.map((hit, idx) => (
                  <button
                    key={`${hit.bookId}-${hit.chapter}-${hit.verse}-${idx}`}
                    type="button"
                    onClick={() => {
                      onNavigateToVerse(hit.bookId, hit.chapter, hit.verse);
                      onClose();
                    }}
                    className="w-full text-left p-3 rounded-xl bg-canvas/80 hover:bg-elevated border border-border hover:border-border-strong transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-semibold text-burgundy">
                        {formatReference(
                          { bookId: hit.bookId, chapter: hit.chapter, verse: hit.verse },
                          lang
                        )}
                      </span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-subtle text-ink-muted">
                        {hit.version}
                      </span>
                    </div>
                    <p className="text-sm text-ink scripture-text line-clamp-2 leading-relaxed">
                      {hit.text}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Strong's Lexicon Matches */}
          {strongsHits.length > 0 && (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2 flex items-center gap-1.5">
                <Languages size={13} className="text-gold" />
                {lang === 'ko' ? '스트롱 원어 사전' : 'Strong’s Hebrew & Greek Lexicon'}
              </div>
              <div className="space-y-1.5">
                {strongsHits.map((entry) => (
                  <button
                    key={entry.strongsNumber}
                    type="button"
                    onClick={() => {
                      if (onSelectStrongs) {
                        onSelectStrongs(entry.strongsNumber);
                      } else if (entry.keyRefs?.[0]) {
                        onNavigateToVerse(
                          entry.keyRefs[0].bookId,
                          entry.keyRefs[0].chapter,
                          entry.keyRefs[0].verse
                        );
                      }
                      onClose();
                    }}
                    className="w-full text-left p-2.5 rounded-xl bg-canvas/80 hover:bg-elevated border border-border flex items-center justify-between gap-3 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-burgundy">
                          {entry.strongsNumber}
                        </span>
                        <span className="text-base font-semibold text-ink">{entry.lemma}</span>
                        <span className="text-xs italic text-ink-muted">{entry.transliteration}</span>
                      </div>
                      <p className="text-xs text-ink-secondary truncate mt-0.5">
                        {lang === 'ko' ? entry.shortDefKo : entry.shortDef}
                      </p>
                    </div>
                    <ArrowRight size={14} className="text-ink-muted shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Topic Matches */}
          {topicHits.length > 0 && (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2 flex items-center gap-1.5">
                <Tag size={13} className="text-burgundy" />
                {lang === 'ko' ? '주제별 성경 색인' : 'Topical Bible Index'}
              </div>
              <div className="space-y-1.5">
                {topicHits.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => {
                      if (onSelectTopic) {
                        onSelectTopic(topic.id);
                      } else if (topic.references[0]) {
                        onNavigateToVerse(
                          topic.references[0].bookId,
                          topic.references[0].chapter,
                          topic.references[0].verse
                        );
                      }
                      onClose();
                    }}
                    className="w-full text-left p-2.5 rounded-xl bg-canvas/80 hover:bg-elevated border border-border flex items-center justify-between gap-3 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-ink">
                        {lang === 'ko' ? topic.titleKo : topic.title}
                      </div>
                      <p className="text-xs text-ink-muted truncate">
                        {lang === 'ko' ? topic.summaryKo : topic.summary}
                      </p>
                    </div>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-gold-soft text-gold shrink-0">
                      {topic.references.length} {lang === 'ko' ? '구절' : 'refs'}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Hymn Matches */}
          {hymnHits.length > 0 && (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2 flex items-center gap-1.5">
                <Music size={13} className="text-gold" />
                {lang === 'ko' ? '찬송가' : 'Korean Hymn Book'}
              </div>
              <div className="space-y-1.5">
                {hymnHits.map((hymn) => (
                  <button
                    key={hymn.number}
                    type="button"
                    onClick={() => {
                      onSelectHymn?.(hymn.number);
                      onClose();
                    }}
                    className="w-full text-left p-2.5 rounded-xl bg-canvas/80 hover:bg-elevated border border-border flex items-center justify-between gap-3 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="px-2 py-0.5 rounded-md bg-burgundy-soft text-burgundy text-xs font-bold shrink-0">
                        #{hymn.number}
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-ink truncate">{hymn.titleKo}</div>
                        <div className="text-xs text-ink-muted truncate">{hymn.titleEn}</div>
                      </div>
                    </div>
                    <ArrowRight size={14} className="text-ink-muted shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* No results */}
          {query.trim().length >= 2 &&
            !parsedRef &&
            displayedVerses.length === 0 &&
            topicHits.length === 0 &&
            strongsHits.length === 0 &&
            hymnHits.length === 0 &&
            !isSearchingLive && (
              <div className="text-center py-8 text-sm text-ink-muted">
                {lang === 'ko'
                  ? `"${query}"에 대한 검색 결과가 없습니다.`
                  : `No matches found for "${query}".`}
              </div>
            )}
        </div>

        {/* Footer hint */}
        <div className="px-4 py-2 border-t border-border bg-elevated text-[11px] text-ink-muted flex items-center justify-between">
          <span>
            {lang === 'ko'
              ? '영문/한글 성경, 주제, 스트롱 원어, 찬송가 통합 검색'
              : 'Universal search across Scripture, Topics, Strong’s & Hymns'}
          </span>
          <span className="hidden sm:inline-flex items-center gap-1">
            <Keyboard size={11} /> {lang === 'ko' ? 'Enter로 바로 열기' : 'Enter to open'}
          </span>
        </div>
      </div>
    </div>
  );
};
