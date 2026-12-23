import React from 'react';
import {
  Anchor,
  ArrowUpRight,
  BookOpen,
  Church,
  Compass,
  Landmark,
  MapPin,
  Mountain,
  Sparkles,
  Swords,
  Waves,
  X,
} from 'lucide-react';
import type {
  BibleMapEraId,
  MapLocationType,
  UiLanguage,
  VerseReference,
} from '../../../shared/types';
import { getEraById, type AtlasLocation } from '../../data/bibleMaps';

export interface LocationDetailCardProps {
  location: AtlasLocation;
  currentEraId: BibleMapEraId;
  lang: UiLanguage;
  onClose: () => void;
  onNavigateToVerse: (bookId: number, chapter: number, verse?: number) => void;
  onSelectEra?: (eraId: BibleMapEraId, locationId: string) => void;
}

function getCategoryMeta(type: MapLocationType) {
  switch (type) {
    case 'mountain':
      return { Icon: Mountain, en: 'Biblical Mountain', ko: '성경 산', color: '#78552b' };
    case 'water':
      return { Icon: Waves, en: 'Sea / River / Pool', ko: '바다·강·못', color: '#1d6fa5' };
    case 'church':
      return { Icon: Church, en: 'Early Church', ko: '초대 교회', color: '#7c2d36' };
    case 'temple':
      return { Icon: Landmark, en: 'Temple / Sanctuary', ko: '성전·성막', color: '#b8860b' };
    case 'battle':
      return { Icon: Swords, en: 'Battle & Conquest', ko: '전투·정복', color: '#b91c1c' };
    case 'miracle':
      return { Icon: Sparkles, en: 'Site of Miracle', ko: '이적의 현장', color: '#b45309' };
    case 'port':
      return { Icon: Anchor, en: 'Ancient Harbor', ko: '고대 항구', color: '#0f766e' };
    case 'landmark':
      return { Icon: Landmark, en: 'Biblical Landmark', ko: '성경 유적', color: '#9c6b19' };
    case 'wilderness':
      return { Icon: Compass, en: 'Wilderness Station', ko: '광야 진영', color: '#92612b' };
    default:
      return { Icon: MapPin, en: 'Biblical City', ko: '성경 성읍', color: '#8b2635' };
  }
}

function formatRefLabel(v: VerseReference, lang: UiLanguage): string {
  if (lang === 'ko' && v.labelKo) return v.labelKo;
  if (v.labelEn) return v.labelEn;
  if (v.label) return v.label;
  return `${v.bookId}:${v.chapter}${v.verse ? `:${v.verse}` : ''}`;
}

export const LocationDetailCard: React.FC<LocationDetailCardProps> = ({
  location,
  currentEraId,
  lang,
  onClose,
  onNavigateToVerse,
  onSelectEra,
}) => {
  const meta = getCategoryMeta(location.type);
  const Icon = meta.Icon;
  const otherEras = location.eras.filter((eid) => eid !== currentEraId);

  return (
    <aside
      className="flex flex-col h-full min-h-0 rounded-xl border border-border-strong shadow-xl overflow-hidden"
      style={{ backgroundColor: 'var(--bg-surface)' }}
    >
      {/* Header Banner */}
      <div
        className="shrink-0 px-4 py-3.5 border-b border-border flex items-start justify-between gap-3"
        style={{ backgroundColor: 'var(--bg-elevated)' }}
      >
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 mb-1">
            <span
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold text-white"
              style={{ backgroundColor: meta.color }}
            >
              <Icon size={11} />
              <span>{lang === 'ko' ? meta.ko : meta.en}</span>
            </span>
          </div>
          <h3 className="text-lg font-bold text-ink scripture-text leading-tight">
            {lang === 'ko' ? location.nameKo : location.name}
          </h3>
          <p className="text-xs text-ink-secondary mt-0.5">
            {lang === 'ko' ? location.name : location.nameKo}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          title={lang === 'ko' ? '닫기' : 'Close'}
          className="p-1.5 rounded-lg text-ink-muted hover:text-ink hover:bg-subtle transition-colors shrink-0"
        >
          <X size={16} />
        </button>
      </div>

      {/* Scrollable Historical & Scripture Content */}
      <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4">
        {/* Ancient & Modern Equivalent */}
        {(location.ancientName || location.modernName) && (
          <div
            className="grid grid-cols-1 gap-2 rounded-lg border border-border p-3 text-xs"
            style={{ backgroundColor: 'var(--bg-canvas)' }}
          >
            {location.ancientName && (
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-ink-muted font-medium shrink-0">
                  {lang === 'ko' ? '고대 지명' : 'Ancient Name'}
                </span>
                <span className="text-ink font-semibold text-right">{location.ancientName}</span>
              </div>
            )}
            {location.modernName && (
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-ink-muted font-medium shrink-0">
                  {lang === 'ko' ? '현대 위치' : 'Modern Site'}
                </span>
                <span className="text-ink font-medium text-right">{location.modernName}</span>
              </div>
            )}
          </div>
        )}

        {/* Historical & Biblical Significance */}
        <div>
          <h4 className="text-[11px] font-bold uppercase tracking-wider text-gold mb-1.5">
            {lang === 'ko' ? '역사적 · 성경적 의의' : 'Historical Significance'}
          </h4>
          <p className="text-sm text-ink-secondary leading-relaxed scripture-text">
            {lang === 'ko' ? location.summaryKo : location.summary}
          </p>
        </div>

        {/* Key Biblical Events */}
        {location.keyEvents.length > 0 && (
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-gold mb-2">
              {lang === 'ko' ? '주요 성경 사건' : 'Key Biblical Events'}
            </h4>
            <div className="space-y-2">
              {location.keyEvents.map((ev, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onNavigateToVerse(ev.ref.bookId, ev.ref.chapter, ev.ref.verse)}
                  className="w-full text-left rounded-lg border border-border px-3 py-2.5 hover:border-burgundy transition-all group"
                  style={{ backgroundColor: 'var(--bg-canvas)' }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-semibold text-ink group-hover:text-burgundy transition-colors leading-snug">
                      {lang === 'ko' ? ev.titleKo : ev.title}
                    </span>
                    <ArrowUpRight
                      size={13}
                      className="text-ink-muted group-hover:text-burgundy shrink-0 mt-0.5"
                    />
                  </div>
                  <div className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-burgundy">
                    <BookOpen size={11} />
                    <span>{formatRefLabel(ev.ref, lang)}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Clickable Verse Chips */}
        {location.scriptureRefs.length > 0 && (
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-gold mb-2">
              {lang === 'ko' ? '관련 성경 말씀 바로가기' : 'Jump to Scripture'}
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {location.scriptureRefs.map((vref, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onNavigateToVerse(vref.bookId, vref.chapter, vref.verse)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border border-border text-burgundy hover:bg-burgundy hover:text-white transition-colors"
                  style={{ backgroundColor: 'var(--accent-burgundy-soft)' }}
                >
                  <BookOpen size={11} />
                  <span>{formatRefLabel(vref, lang)}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Cross-Era Links (if this location appears in other historical eras) */}
        {otherEras.length > 0 && onSelectEra && (
          <div className="pt-2 border-t border-border">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-ink-muted mb-2">
              {lang === 'ko' ? '다른 시대 지도에서 보기' : 'Also Featured In'}
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {otherEras.map((eid) => {
                const eraObj = getEraById(eid);
                return (
                  <button
                    key={eid}
                    type="button"
                    onClick={() => onSelectEra(eid, location.id)}
                    className="px-2.5 py-1 rounded-md text-[11px] font-medium border border-border text-ink-secondary hover:border-gold hover:text-ink transition-colors"
                    style={{ backgroundColor: 'var(--bg-elevated)' }}
                  >
                    {lang === 'ko' ? eraObj.nameKo : eraObj.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
