import React, { useEffect, useMemo, useState } from 'react';
import { Search, Tag, BookOpen, ArrowRight, Sparkles } from 'lucide-react';
import type { BibleVersionId, TopicEntry, UiLanguage } from '../../../shared/types';
import { TOPIC_CATEGORIES, TOPICS, searchTopics } from '../../data/topicsAndRefs';
import { formatReference } from '../../data/books';
import { getVersePreview, useOfflineBibleReady } from '../../data/offlineBible';

export interface TopicExplorerProps {
  lang: UiLanguage;
  primaryVersion: BibleVersionId | string;
  initialTopicId?: string | null;
  onNavigateToVerse: (bookId: number, chapter: number, verse?: number) => void;
}

export const TopicExplorer: React.FC<TopicExplorerProps> = ({
  lang,
  primaryVersion,
  initialTopicId,
  onNavigateToVerse,
}) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeTopicId, setActiveTopicId] = useState<string>(initialTopicId || TOPICS[0].id);
  useOfflineBibleReady(primaryVersion);

  useEffect(() => {
    if (initialTopicId) {
      setActiveTopicId(initialTopicId);
      const found = TOPICS.find((t) => t.id === initialTopicId);
      if (found) setSelectedCategory('all');
    }
  }, [initialTopicId]);

  const filteredTopics = useMemo(
    () => searchTopics(query, selectedCategory),
    [query, selectedCategory]
  );

  const activeTopic: TopicEntry | undefined = useMemo(() => {
    return (
      filteredTopics.find((t) => t.id === activeTopicId) ??
      TOPICS.find((t) => t.id === activeTopicId) ??
      filteredTopics[0]
    );
  }, [filteredTopics, activeTopicId]);

  const activeCategoryMeta = useMemo(
    () => TOPIC_CATEGORIES.find((c) => c.id === activeTopic?.categoryId),
    [activeTopic]
  );

  return (
    <div className="h-full min-h-0 flex flex-col bg-canvas overflow-hidden">
      {/* Header Banner */}
      <div className="px-4 sm:px-8 py-4 sm:py-5 border-b border-border bg-surface shrink-0">
        <div className="max-w-6xl mx-auto space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-gold font-semibold flex items-center gap-1.5">
                <Sparkles size={12} />
                {lang === 'ko' ? '네이브 · 토레이 주제별 성경 색인' : 'Nave’s & Torrey’s Topical Bible'}
              </div>
              <h1 className="text-2xl font-semibold text-ink scripture-text mt-0.5">
                {lang === 'ko' ? '주제별 성경 탐구' : 'Topical Bible Explorer'}
              </h1>
            </div>

            <div className="relative w-full sm:w-80">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === 'ko'
                    ? '주제 검색 (은혜, 기도, 평강, 사랑, 성령...)'
                    : 'Search topics (Grace, Prayer, Peace, Love, Spirit...)'
                }
                className="w-full pl-9 pr-3 py-2 text-sm rounded-xl bg-canvas border border-border text-ink placeholder:text-ink-muted focus:outline-none focus:border-burgundy"
              />
            </div>
          </div>

          {/* Category Filter Pills — wraps cleanly so zero pills clip at right edge */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border whitespace-nowrap transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-burgundy text-white border-burgundy'
                  : 'bg-canvas border-border text-ink-secondary hover:bg-elevated'
              }`}
            >
              {lang === 'ko' ? `전체 (${TOPICS.length})` : `All Topics (${TOPICS.length})`}
            </button>
            {TOPIC_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-burgundy text-white border-burgundy'
                      : 'bg-canvas border-border text-ink-secondary hover:bg-elevated'
                  }`}
                >
                  {lang === 'ko' ? cat.nameKo : cat.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Split View: Topics List + Selected Topic Passage Gallery */}
      <div className="flex-1 min-h-0 max-w-6xl w-full mx-auto flex flex-col lg:grid lg:grid-cols-12 overflow-y-auto lg:overflow-hidden">
        {/* Left Topic Directory */}
        <div className="lg:col-span-5 lg:min-h-0 lg:overflow-y-auto p-4 sm:p-5 border-b lg:border-b-0 lg:border-r border-border space-y-2">
          {filteredTopics.length === 0 ? (
            <div className="text-center py-12 text-sm text-ink-muted">
              {lang === 'ko' ? '일치하는 주제가 없습니다.' : 'No topics match your search.'}
            </div>
          ) : (
            filteredTopics.map((topic) => {
              const active = activeTopic?.id === topic.id;
              const cat = TOPIC_CATEGORIES.find((c) => c.id === topic.categoryId);
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setActiveTopicId(topic.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all ${
                    active
                      ? 'bg-surface border-burgundy shadow-sm ring-1 ring-burgundy/25'
                      : 'bg-surface/60 border-border hover:bg-surface hover:border-border-strong'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-ink">
                        {lang === 'ko' ? topic.titleKo : topic.title}
                      </div>
                      <div className="text-[11px] text-ink-muted mt-0.5">
                        {lang === 'ko' ? topic.title : topic.titleKo}
                      </div>
                    </div>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-gold-soft text-gold font-medium shrink-0">
                      {topic.references.length}
                    </span>
                  </div>
                  <p className="text-xs text-ink-secondary line-clamp-2 mt-1.5 leading-relaxed">
                    {lang === 'ko' ? topic.summaryKo : topic.summary}
                  </p>
                  {cat && (
                    <div className="mt-2 inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-ink-muted">
                      <Tag size={10} className="text-gold" />
                      {lang === 'ko' ? cat.nameKo : cat.name}
                    </div>
                  )}
                </button>
              );
            })
          )}
        </div>

        {/* Right Topic Detail & Clickable Verse Cards */}
        <div className="lg:col-span-7 lg:min-h-0 lg:overflow-y-auto p-5 sm:p-7 pb-12">
          {activeTopic ? (
            <div className="space-y-5">
              <div className="p-5 rounded-2xl bg-surface border border-border shadow-sm space-y-2">
                {activeCategoryMeta && (
                  <div className="text-[11px] uppercase tracking-widest text-gold font-semibold">
                    {lang === 'ko' ? activeCategoryMeta.nameKo : activeCategoryMeta.name}
                  </div>
                )}
                <h2 className="text-2xl font-semibold text-ink scripture-text">
                  {lang === 'ko' ? activeTopic.titleKo : activeTopic.title}
                </h2>
                <div className="text-xs text-ink-muted">
                  {lang === 'ko' ? activeTopic.title : activeTopic.titleKo}
                </div>
                <p className="text-sm text-ink-secondary leading-relaxed pt-1">
                  {lang === 'ko' ? activeTopic.summaryKo : activeTopic.summary}
                </p>
              </div>

              <div className="space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted flex items-center gap-1.5">
                  <BookOpen size={14} className="text-burgundy" />
                  {lang === 'ko'
                    ? `핵심 성경 구절 (${activeTopic.references.length})`
                    : `Key Scripture Passages (${activeTopic.references.length})`}
                </div>

                {activeTopic.references.map((ref, idx) => {
                  const refText = formatReference(ref, lang);
                  const previewEn = ref.verse
                    ? getVersePreview(ref.bookId, ref.chapter, ref.verse, primaryVersion)
                    : null;
                  const previewKo = ref.verse
                    ? getVersePreview(ref.bookId, ref.chapter, ref.verse, 'KRV')
                    : null;
                  const primaryPreview = lang === 'ko' ? previewKo ?? previewEn : previewEn ?? previewKo;

                  return (
                    <div
                      key={`${ref.bookId}-${ref.chapter}-${ref.verse ?? 1}-${idx}`}
                      className="p-4 rounded-xl bg-surface border border-border hover:border-burgundy/60 transition-all space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-burgundy">{refText}</span>
                        <button
                          type="button"
                          onClick={() => onNavigateToVerse(ref.bookId, ref.chapter, ref.verse)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-burgundy-soft text-burgundy hover:bg-burgundy hover:text-white text-xs font-medium transition-colors"
                        >
                          {lang === 'ko' ? '본문에서 보기' : 'Open in Reader'}
                          <ArrowRight size={12} />
                        </button>
                      </div>
                      {primaryPreview && (
                        <p className="text-base text-ink scripture-text leading-relaxed">
                          “{primaryPreview}”
                        </p>
                      )}
                      {previewEn && previewKo && previewEn !== previewKo && (
                        <p className="text-xs text-ink-muted scripture-text leading-relaxed border-t border-border/60 pt-1.5">
                          {lang === 'ko' ? previewEn : previewKo}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="text-center py-16 text-sm text-ink-muted">
              {lang === 'ko' ? '왼쪽에서 주제를 선택하세요.' : 'Select a topic to explore passages.'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
