import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  MapPin,
  Maximize2,
  Sparkles,
} from 'lucide-react';
import type { UiLanguage, VerseReference } from '../../../shared/types';
import {
  getLocationsForChapter,
  getLocationsForEra,
  getRegionsForEra,
  getRoutesForEra,
  type AtlasLocation,
} from '../../data/bibleMaps';
import { t } from '../../lib/i18n';
import { InteractiveSvgMap } from './InteractiveSvgMap';

export interface SmartChapterMapPanelProps {
  bookId: number;
  chapter: number;
  verseTexts?: string[];
  lang: UiLanguage;
  onNavigateToVerse: (bookId: number, chapter: number, verse?: number) => void;
  onOpenFullAtlas: (eraId: string, locationId?: string) => void;
}

function formatRefLabel(v: VerseReference, lang: UiLanguage): string {
  if (lang === 'ko' && v.labelKo) return v.labelKo;
  if (v.labelEn) return v.labelEn;
  if (v.label) return v.label;
  return `${v.bookId}:${v.chapter}${v.verse ? `:${v.verse}` : ''}`;
}

export const SmartChapterMapPanel: React.FC<SmartChapterMapPanelProps> = ({
  bookId,
  chapter,
  verseTexts,
  lang,
  onNavigateToVerse,
  onOpenFullAtlas,
}) => {
  const match = useMemo(
    () => getLocationsForChapter(bookId, chapter, verseTexts),
    [bookId, chapter, verseTexts]
  );

  const eraLocations = useMemo(() => getLocationsForEra(match.era.id), [match.era.id]);
  const eraRoutes = useMemo(() => getRoutesForEra(match.era.id), [match.era.id]);
  const eraRegions = useMemo(() => getRegionsForEra(match.era.id), [match.era.id]);
  const allRouteIds = useMemo(() => eraRoutes.map((r) => r.id), [eraRoutes]);
  const detectedSet = useMemo(() => new Set(match.detectedFromTextIds), [match.detectedFromTextIds]);

  const [selectedLocId, setSelectedLocId] = useState<string | null>(
    match.locations[0]?.id ?? null
  );

  // Reset active highlight when book/chapter changes
  useEffect(() => {
    setSelectedLocId(match.locations[0]?.id ?? null);
  }, [bookId, chapter, match.era.id]);

  const selectedLocation = useMemo<AtlasLocation | null>(() => {
    if (!selectedLocId) return null;
    return eraLocations.find((l) => l.id === selectedLocId) ?? null;
  }, [selectedLocId, eraLocations]);

  return (
    <div className="flex flex-col gap-3">
      {/* Contextual Era Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-gold">
            <Compass size={12} />
            <span>{lang === 'ko' ? match.era.periodKo : match.era.period}</span>
          </div>
          <h3 className="text-sm font-bold text-ink scripture-text mt-0.5 truncate">
            {lang === 'ko' ? match.era.nameKo : match.era.name}
          </h3>
        </div>
        <button
          type="button"
          onClick={() => onOpenFullAtlas(match.era.id, selectedLocId ?? undefined)}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border border-burgundy text-burgundy hover:bg-burgundy hover:text-white transition-colors shrink-0"
          style={{ backgroundColor: 'var(--accent-burgundy-soft)' }}
        >
          <Maximize2 size={11} />
          <span>{t('maps.openFullAtlas', lang)}</span>
        </button>
      </div>

      {/* Interactive Mini-Map Canvas */}
      <div className="w-full h-56 sm:h-60 relative">
        <InteractiveSvgMap
          era={match.era}
          locations={eraLocations}
          routes={eraRoutes}
          regions={eraRegions}
          visibleRouteIds={allRouteIds}
          showRegions={true}
          selectedLocationId={selectedLocId}
          highlightedLocationIds={match.matchedLocationIds}
          lang={lang}
          compact={true}
          onSelectLocation={(loc) => setSelectedLocId(loc.id)}
        />
      </div>

      {/* Selected Location Quick Historical Snippet */}
      {selectedLocation && (
        <div
          className="rounded-xl border border-border-strong p-3 space-y-2 shadow-sm"
          style={{ backgroundColor: 'var(--bg-canvas)' }}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-sm font-bold text-ink scripture-text">
                  {lang === 'ko' ? selectedLocation.nameKo : selectedLocation.name}
                </span>
                <span className="text-[11px] text-ink-muted">
                  {lang === 'ko' ? selectedLocation.name : selectedLocation.nameKo}
                </span>
              </div>
              {selectedLocation.modernName && (
                <div className="text-[11px] text-ink-muted mt-0.5">
                  {selectedLocation.modernName}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => onOpenFullAtlas(match.era.id, selectedLocation.id)}
              title={t('maps.openFullAtlas', lang)}
              className="p-1 rounded text-burgundy hover:bg-burgundy-soft transition-colors shrink-0"
            >
              <ArrowUpRight size={14} />
            </button>
          </div>

          <p className="text-xs text-ink-secondary leading-relaxed scripture-text">
            {lang === 'ko' ? selectedLocation.summaryKo : selectedLocation.summary}
          </p>

          {selectedLocation.scriptureRefs.length > 0 && (
            <div className="flex flex-wrap gap-1 pt-1">
              {selectedLocation.scriptureRefs.slice(0, 4).map((vref, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onNavigateToVerse(vref.bookId, vref.chapter, vref.verse)}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium border border-border text-burgundy hover:bg-burgundy hover:text-white transition-colors"
                  style={{ backgroundColor: 'var(--accent-burgundy-soft)' }}
                >
                  <BookOpen size={10} />
                  <span>{formatRefLabel(vref, lang)}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Detected / Relevant Places List */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-gold flex items-center gap-1">
            <MapPin size={11} />
            <span>{t('maps.smartChapterMap', lang)}</span>
          </span>
          <span className="text-[10px] text-ink-muted">
            {match.locations.length} {lang === 'ko' ? '곳' : 'sites'}
          </span>
        </div>

        <div className="space-y-1.5">
          {match.locations.map((loc) => {
            const isActive = loc.id === selectedLocId;
            const fromText = detectedSet.has(loc.id);
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => setSelectedLocId(loc.id)}
                className={`w-full text-left px-2.5 py-2 rounded-lg border transition-all flex items-center justify-between gap-2 ${
                  isActive
                    ? 'border-burgundy shadow-sm'
                    : 'border-border hover:border-gold'
                }`}
                style={{
                  backgroundColor: isActive
                    ? 'var(--accent-burgundy-soft)'
                    : 'var(--bg-surface)',
                }}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`text-xs font-semibold truncate ${
                        isActive ? 'text-burgundy' : 'text-ink'
                      }`}
                    >
                      {lang === 'ko' ? loc.nameKo : loc.name}
                    </span>
                    {fromText && (
                      <span
                        className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] font-semibold text-gold shrink-0"
                        style={{ backgroundColor: 'var(--accent-gold-soft)' }}
                      >
                        <Sparkles size={9} />
                        <span>{lang === 'ko' ? '본문 감지' : 'In text'}</span>
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-ink-muted truncate mt-0.5">
                    {lang === 'ko' ? loc.summaryKo : loc.summary}
                  </div>
                </div>
                <MapPin
                  size={13}
                  className={isActive ? 'text-burgundy shrink-0' : 'text-ink-muted shrink-0'}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
