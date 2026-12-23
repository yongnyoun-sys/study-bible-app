import React, { useEffect, useMemo, useState } from 'react';
import {
  Compass,
  Eye,
  EyeOff,
  Layers,
  Map as MapIcon,
  MapPin,
  Route as RouteIcon,
  Search,
  X,
} from 'lucide-react';
import type { BibleMapEraId, UiLanguage } from '../../../shared/types';
import {
  BIBLE_MAP_ERAS,
  BIBLE_MAP_LOCATIONS,
  getEraById,
  getLocationById,
  getLocationsForEra,
  getRegionsForEra,
  getRoutesForEra,
  searchAtlasLocations,
  type AtlasLocation,
} from '../../data/bibleMaps';
import { t } from '../../lib/i18n';
import { InteractiveSvgMap } from './InteractiveSvgMap';
import { LocationDetailCard } from './LocationDetailCard';

export interface BibleAtlasViewProps {
  lang: UiLanguage;
  initialEraId?: string;
  initialLocationId?: string;
  onNavigateToVerse: (bookId: number, chapter: number, verse?: number) => void;
}

export const BibleAtlasView: React.FC<BibleAtlasViewProps> = ({
  lang,
  initialEraId,
  initialLocationId,
  onNavigateToVerse,
}) => {
  const resolvedInitialEra = useMemo<BibleMapEraId>(() => {
    if (initialEraId && BIBLE_MAP_ERAS.some((e) => e.id === initialEraId)) {
      return initialEraId as BibleMapEraId;
    }
    if (initialLocationId) {
      const loc = getLocationById(initialLocationId);
      if (loc && loc.eras.length > 0) return loc.eras[0];
    }
    return 'patriarchs';
  }, [initialEraId, initialLocationId]);

  const [activeEraId, setActiveEraId] = useState<BibleMapEraId>(resolvedInitialEra);
  const [selectedLocationId, setSelectedLocationId] = useState<string | null>(
    initialLocationId ?? null
  );
  const [showRegions, setShowRegions] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchFocused, setSearchFocused] = useState<boolean>(false);

  // Per-era visible routes state (all routes ON by default)
  const [visibleRoutesByEra, setVisibleRoutesByEra] = useState<
    Partial<Record<BibleMapEraId, string[]>>
  >({});

  // Sync if caller opens atlas targeting a specific era/location from the Bible Reader
  useEffect(() => {
    if (initialEraId && BIBLE_MAP_ERAS.some((e) => e.id === initialEraId)) {
      setActiveEraId(initialEraId as BibleMapEraId);
    }
    if (initialLocationId) {
      setSelectedLocationId(initialLocationId);
    }
  }, [initialEraId, initialLocationId]);

  const activeEra = useMemo(() => getEraById(activeEraId), [activeEraId]);
  const eraLocations = useMemo(() => getLocationsForEra(activeEraId), [activeEraId]);
  const eraRoutes = useMemo(() => getRoutesForEra(activeEraId), [activeEraId]);
  const eraRegions = useMemo(() => getRegionsForEra(activeEraId), [activeEraId]);

  const visibleRouteIds = useMemo(() => {
    const stored = visibleRoutesByEra[activeEraId];
    if (stored !== undefined) return stored;
    return eraRoutes.map((r) => r.id);
  }, [visibleRoutesByEra, activeEraId, eraRoutes]);

  const selectedLocation = useMemo<AtlasLocation | null>(() => {
    if (!selectedLocationId) return null;
    return eraLocations.find((l) => l.id === selectedLocationId) ?? null;
  }, [selectedLocationId, eraLocations]);

  const otEras = useMemo(() => BIBLE_MAP_ERAS.filter((e) => e.testament === 'OT'), []);
  const ntEras = useMemo(() => BIBLE_MAP_ERAS.filter((e) => e.testament === 'NT'), []);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return searchAtlasLocations(searchQuery).slice(0, 12);
  }, [searchQuery]);

  const handleSelectEra = (eraId: BibleMapEraId, keepLocationId?: string) => {
    setActiveEraId(eraId);
    setSelectedLocationId(keepLocationId ?? null);
  };

  const handleToggleRoute = (routeId: string) => {
    setVisibleRoutesByEra((prev) => {
      const current = prev[activeEraId] ?? eraRoutes.map((r) => r.id);
      const next = current.includes(routeId)
        ? current.filter((id) => id !== routeId)
        : [...current, routeId];
      return { ...prev, [activeEraId]: next };
    });
  };

  const handleSetAllRoutes = (showAll: boolean) => {
    setVisibleRoutesByEra((prev) => ({
      ...prev,
      [activeEraId]: showAll ? eraRoutes.map((r) => r.id) : [],
    }));
  };

  const handleJumpToSearchResult = (loc: AtlasLocation) => {
    const targetEra = loc.eras.includes(activeEraId) ? activeEraId : loc.eras[0];
    setActiveEraId(targetEra);
    setSelectedLocationId(loc.id);
    setSearchQuery('');
    setSearchFocused(false);
  };

  return (
    <div
      className="flex flex-col h-full w-full overflow-hidden"
      style={{ backgroundColor: 'var(--bg-canvas)' }}
    >
      {/* Top Header Bar */}
      <header
        className="shrink-0 px-4 lg:px-6 py-3 border-b border-border flex flex-wrap items-center justify-between gap-3"
        style={{ backgroundColor: 'var(--bg-surface)' }}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center border border-border shrink-0"
            style={{ backgroundColor: 'var(--accent-burgundy-soft)', color: 'var(--accent-burgundy)' }}
          >
            <MapIcon size={18} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-base lg:text-lg font-bold text-ink scripture-text truncate">
                {t('maps.title', lang)}
              </h1>
              <span
                className="text-[11px] font-semibold px-2 py-0.5 rounded-full border border-border text-gold"
                style={{ backgroundColor: 'var(--accent-gold-soft)' }}
              >
                {BIBLE_MAP_ERAS.length} {lang === 'ko' ? '시대' : 'Eras'} · {BIBLE_MAP_LOCATIONS.length}{' '}
                {lang === 'ko' ? '성경 지명' : 'Sites'}
              </span>
            </div>
            <p className="text-xs text-ink-muted truncate">
              {lang === 'ko'
                ? activeEra.subtitleKo ?? activeEra.descriptionKo
                : activeEra.subtitle ?? activeEra.description}
            </p>
          </div>
        </div>

        {/* Bilingual Place Search + Layer Controls */}
        <div className="flex items-center gap-2 w-full sm:w-auto min-w-0 justify-end">
          <div className="relative flex-1 sm:flex-initial sm:w-64 lg:w-72 min-w-0">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === 'ko'
                  ? '지명 검색 (예: 예루살렘, 시내산, 에베소, Rome)...'
                  : 'Search places (e.g. Jerusalem, Sinai, Ephesus, 갈릴리)...'
              }
              className="w-full pl-8 pr-8 py-1.5 rounded-lg border border-border text-xs text-ink focus:outline-none focus:border-burgundy transition-colors"
              style={{ backgroundColor: 'var(--bg-canvas)' }}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink"
              >
                <X size={13} />
              </button>
            )}

            {/* Search Dropdown Results */}
            {searchFocused && searchQuery.trim().length > 0 && (
              <div
                className="absolute left-0 right-0 top-full mt-1.5 rounded-xl border border-border-strong shadow-xl z-40 max-h-80 overflow-y-auto"
                style={{ backgroundColor: 'var(--bg-surface)' }}
              >
                {searchResults.length === 0 ? (
                  <div className="px-3 py-4 text-xs text-ink-muted text-center">
                    {lang === 'ko' ? '일치하는 성경 지명이 없습니다.' : 'No matching biblical locations.'}
                  </div>
                ) : (
                  <div className="py-1">
                    {searchResults.map((loc) => {
                      const primaryEra = getEraById(loc.eras[0]);
                      return (
                        <button
                          key={loc.id}
                          type="button"
                          onMouseDown={() => handleJumpToSearchResult(loc)}
                          className="w-full text-left px-3 py-2 hover:bg-elevated flex items-center justify-between gap-2 transition-colors"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-ink truncate">
                              {lang === 'ko' ? loc.nameKo : loc.name}
                              <span className="text-ink-muted font-normal ml-1.5">
                                {lang === 'ko' ? loc.name : loc.nameKo}
                              </span>
                            </div>
                            <div className="text-[11px] text-ink-muted truncate">
                              {lang === 'ko' ? primaryEra.nameKo : primaryEra.name}
                            </div>
                          </div>
                          <MapPin size={13} className="text-burgundy shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>

          {eraRegions.length > 0 && (
            <button
              type="button"
              onClick={() => setShowRegions((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors shrink-0 ${
                showRegions
                  ? 'border-gold text-ink'
                  : 'border-border text-ink-muted hover:text-ink'
              }`}
              style={{
                backgroundColor: showRegions ? 'var(--accent-gold-soft)' : 'var(--bg-canvas)',
              }}
            >
              <Layers size={14} />
              <span className="hidden md:inline">
                {lang === 'ko' ? '영역 표시' : 'Territories'}
              </span>
            </button>
          )}
        </div>
      </header>

      {/* Main Responsive Atlas Workspace */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
        {/* Left Sidebar: Era Selector (OT / NT) + Route Toggles */}
        <aside
          className="lg:w-56 xl:w-64 shrink-0 border-b lg:border-b-0 lg:border-r border-border flex flex-col min-h-0 overflow-hidden"
          style={{ backgroundColor: 'var(--bg-surface)' }}
        >
          {/* Mobile Horizontal Era Strip */}
          <div className="flex lg:hidden overflow-x-auto gap-1.5 p-2 border-b border-border">
            {BIBLE_MAP_ERAS.map((era) => {
              const active = era.id === activeEraId;
              return (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => handleSelectEra(era.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap border transition-colors shrink-0 ${
                    active
                      ? 'border-burgundy text-white'
                      : 'border-border text-ink-secondary hover:bg-elevated'
                  }`}
                  style={
                    active ? { backgroundColor: 'var(--accent-burgundy)' } : undefined
                  }
                >
                  {lang === 'ko' ? era.nameKo : era.name}
                </button>
              );
            })}
          </div>

          {/* Desktop Era List + Route Controls */}
          <div className="hidden lg:flex flex-col flex-1 min-h-0 overflow-y-auto p-2.5 space-y-3.5">
            {/* Old Testament Eras */}
            <div>
              <div className="px-2 mb-1.5 flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-gold">
                  {lang === 'ko' ? '구약 시대 지도 (OT)' : 'Old Testament Maps'}
                </span>
                <span className="text-[10px] text-ink-muted">4</span>
              </div>
              <div className="space-y-1">
                {otEras.map((era) => {
                  const active = era.id === activeEraId;
                  const count = getLocationsForEra(era.id).length;
                  return (
                    <button
                      key={era.id}
                      type="button"
                      onClick={() => handleSelectEra(era.id)}
                      className={`w-full text-left px-2.5 py-2 rounded-lg border transition-all ${
                        active
                          ? 'border-burgundy shadow-sm'
                          : 'border-transparent hover:bg-elevated'
                      }`}
                      style={
                        active
                          ? { backgroundColor: 'var(--accent-burgundy-soft)' }
                          : undefined
                      }
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span
                          className={`text-xs font-semibold truncate ${
                            active ? 'text-burgundy' : 'text-ink'
                          }`}
                        >
                          {lang === 'ko' ? era.nameKo : era.name}
                        </span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-subtle text-ink-muted shrink-0">
                          {count}
                        </span>
                      </div>
                      <div className="text-[11px] text-ink-muted mt-0.5 truncate">
                        {lang === 'ko' ? era.periodKo : era.period}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* New Testament Eras */}
            <div>
              <div className="px-2 mb-1.5 flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-gold">
                  {lang === 'ko' ? '신약 시대 지도 (NT)' : 'New Testament Maps'}
                </span>
                <span className="text-[10px] text-ink-muted">4</span>
              </div>
              <div className="space-y-1">
                {ntEras.map((era) => {
                  const active = era.id === activeEraId;
                  const count = getLocationsForEra(era.id).length;
                  return (
                    <button
                      key={era.id}
                      type="button"
                      onClick={() => handleSelectEra(era.id)}
                      className={`w-full text-left px-2.5 py-2 rounded-lg border transition-all ${
                        active
                          ? 'border-burgundy shadow-sm'
                          : 'border-transparent hover:bg-elevated'
                      }`}
                      style={
                        active
                          ? { backgroundColor: 'var(--accent-burgundy-soft)' }
                          : undefined
                      }
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span
                          className={`text-xs font-semibold truncate ${
                            active ? 'text-burgundy' : 'text-ink'
                          }`}
                        >
                          {lang === 'ko' ? era.nameKo : era.name}
                        </span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-subtle text-ink-muted shrink-0">
                          {count}
                        </span>
                      </div>
                      <div className="text-[11px] text-ink-muted mt-0.5 truncate">
                        {lang === 'ko' ? era.periodKo : era.period}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Toggleable Routes & Journeys Legend */}
            {eraRoutes.length > 0 && (
              <div className="pt-3 border-t border-border">
                <div className="px-1 mb-2 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-gold">
                    <RouteIcon size={12} />
                    <span>{t('maps.routes', lang)}</span>
                  </span>
                  {eraRoutes.length > 1 && (
                    <div className="flex items-center gap-1.5 text-[10px]">
                      <button
                        type="button"
                        onClick={() => handleSetAllRoutes(true)}
                        className="text-ink-muted hover:text-burgundy underline"
                      >
                        {lang === 'ko' ? '모두' : 'All'}
                      </button>
                      <span className="text-border-strong">·</span>
                      <button
                        type="button"
                        onClick={() => handleSetAllRoutes(false)}
                        className="text-ink-muted hover:text-burgundy underline"
                      >
                        {lang === 'ko' ? '숨김' : 'None'}
                      </button>
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  {eraRoutes.map((route) => {
                    const isOn = visibleRouteIds.includes(route.id);
                    return (
                      <button
                        key={route.id}
                        type="button"
                        onClick={() => handleToggleRoute(route.id)}
                        className={`w-full text-left px-2 py-2 rounded-lg border transition-all flex items-start gap-2 ${
                          isOn
                            ? 'border-border-strong'
                            : 'border-border opacity-55 hover:opacity-85'
                        }`}
                        style={{
                          backgroundColor: isOn ? 'var(--bg-canvas)' : 'transparent',
                        }}
                      >
                        <span
                          className="mt-1 w-3.5 h-1.5 rounded-full shrink-0"
                          style={{
                            backgroundColor: route.color,
                            border: route.dashed ? '1px dashed #fff' : undefined,
                          }}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-semibold text-ink leading-snug">
                            {lang === 'ko' ? route.nameKo : route.name}
                          </div>
                          <div className="text-[11px] text-ink-muted mt-0.5 line-clamp-2">
                            {lang === 'ko' ? route.descriptionKo : route.description}
                          </div>
                        </div>
                        <span className="text-ink-muted shrink-0 mt-0.5">
                          {isOn ? <Eye size={13} /> : <EyeOff size={13} />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Center Interactive Cartographic Canvas + Quick Location Chips */}
        <main className="flex-1 flex flex-col min-w-0 min-h-0 p-2.5 lg:p-3.5 gap-2.5 overflow-hidden relative">
          {/* Mobile Route Toggle Chips */}
          {eraRoutes.length > 0 && (
            <div className="flex lg:hidden flex-wrap gap-1.5 shrink-0">
              {eraRoutes.map((route) => {
                const isOn = visibleRouteIds.includes(route.id);
                return (
                  <button
                    key={route.id}
                    type="button"
                    onClick={() => handleToggleRoute(route.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border transition-all ${
                      isOn ? 'border-border-strong text-ink' : 'border-border text-ink-muted opacity-55'
                    }`}
                    style={{ backgroundColor: 'var(--bg-surface)' }}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: route.color }}
                    />
                    <span>{lang === 'ko' ? route.nameKo : route.name}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Main SVG Map Viewport (with slide-over Detail Card on < xl) */}
          <div className="flex-1 min-h-0 relative overflow-hidden">
            <InteractiveSvgMap
              era={activeEra}
              locations={eraLocations}
              routes={eraRoutes}
              regions={eraRegions}
              visibleRouteIds={visibleRouteIds}
              showRegions={showRegions}
              selectedLocationId={selectedLocationId}
              lang={lang}
              onSelectLocation={(loc) => setSelectedLocationId(loc.id)}
            />

            {/* Slide-Over Location Detail Panel on < xl (<1280px) so the SVG map always has generous width */}
            {selectedLocation && (
              <div className="xl:hidden absolute top-2 bottom-2 right-2 left-2 sm:left-auto sm:w-80 z-30 flex flex-col min-h-0">
                <LocationDetailCard
                  location={selectedLocation}
                  currentEraId={activeEraId}
                  lang={lang}
                  onClose={() => setSelectedLocationId(null)}
                  onNavigateToVerse={onNavigateToVerse}
                  onSelectEra={(eraId, locId) => handleSelectEra(eraId, locId)}
                />
              </div>
            )}
          </div>

          {/* Bottom Clickable Sites Ribbon for Quick Hopping */}
          <div
            className="shrink-0 min-w-0 rounded-xl border border-border px-3 py-2 flex items-center gap-2 overflow-x-auto"
            style={{ backgroundColor: 'var(--bg-surface)' }}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-gold shrink-0 flex items-center gap-1 whitespace-nowrap">
              <MapPin size={12} />
              <span>
                {lang === 'ko'
                  ? `주요 지명 (${eraLocations.length})`
                  : `Sites (${eraLocations.length})`}
              </span>
            </span>
            <div className="flex items-center gap-1.5">
              {eraLocations.map((loc) => {
                const selected = loc.id === selectedLocationId;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => setSelectedLocationId(loc.id)}
                    className={`px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap border transition-colors shrink-0 ${
                      selected
                        ? 'border-burgundy text-white'
                        : 'border-border text-ink-secondary hover:border-gold hover:text-ink'
                    }`}
                    style={
                      selected
                        ? { backgroundColor: 'var(--accent-burgundy)' }
                        : { backgroundColor: 'var(--bg-canvas)' }
                    }
                  >
                    {lang === 'ko' ? loc.nameKo.split('(')[0].trim() : loc.name.split('(')[0].trim()}
                  </button>
                );
              })}
            </div>
          </div>
        </main>

        {/* Docked Right Panel on >= xl (>=1280px): Full Height, Zero Cutoff */}
        <div className="hidden xl:flex xl:flex-col xl:w-80 2xl:w-96 shrink-0 h-full min-h-0 p-3.5 pl-0 overflow-hidden">
          {selectedLocation ? (
            <LocationDetailCard
              location={selectedLocation}
              currentEraId={activeEraId}
              lang={lang}
              onClose={() => setSelectedLocationId(null)}
              onNavigateToVerse={onNavigateToVerse}
              onSelectEra={(eraId, locId) => handleSelectEra(eraId, locId)}
            />
          ) : (
            <aside
              className="flex flex-col h-full min-h-0 rounded-xl border border-border overflow-hidden shadow-sm"
              style={{ backgroundColor: 'var(--bg-surface)' }}
            >
              <div
                className="shrink-0 px-4 py-3.5 border-b border-border"
                style={{ backgroundColor: 'var(--bg-elevated)' }}
              >
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-gold">
                  <Compass size={13} />
                  <span>{lang === 'ko' ? activeEra.periodKo : activeEra.period}</span>
                </div>
                <h2 className="text-base font-bold text-ink scripture-text mt-1">
                  {lang === 'ko' ? activeEra.nameKo : activeEra.name}
                </h2>
                <p className="text-xs text-ink-muted mt-0.5">
                  {lang === 'ko' ? activeEra.name : activeEra.nameKo}
                </p>
              </div>

              <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4">
                <p className="text-sm text-ink-secondary leading-relaxed scripture-text">
                  {lang === 'ko' ? activeEra.descriptionKo : activeEra.description}
                </p>

                <div
                  className="rounded-lg border border-border p-3 text-xs text-ink-secondary space-y-1.5"
                  style={{ backgroundColor: 'var(--bg-canvas)' }}
                >
                  <div className="font-semibold text-ink">
                    {lang === 'ko' ? '지도 사용 안내' : 'Atlas Controls'}
                  </div>
                  <p className="text-ink-muted leading-relaxed">
                    {lang === 'ko'
                      ? '지도 위의 지명 핀을 클릭하면 역사적 배경과 관련 성경 구절을 바로 열 수 있습니다. 마우스 휠로 확대/축소하고 드래그하여 이동하세요.'
                      : 'Click any biblical pin on the map to explore historical background, key events, and jump directly to Scripture passages. Scroll to zoom and drag to pan.'}
                  </p>
                </div>

                {/* Featured Highlights List for the Current Era */}
                <div>
                  <h3 className="text-[11px] font-bold uppercase tracking-wider text-gold mb-2">
                    {lang === 'ko' ? '이 시대의 핵심 성지' : 'Featured Locations'}
                  </h3>
                  <div className="space-y-1.5">
                    {eraLocations.slice(0, 8).map((loc) => (
                      <button
                        key={loc.id}
                        type="button"
                        onClick={() => setSelectedLocationId(loc.id)}
                        className="w-full text-left px-3 py-2 rounded-lg border border-border hover:border-burgundy transition-colors flex items-center justify-between gap-2"
                        style={{ backgroundColor: 'var(--bg-canvas)' }}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-ink truncate">
                            {lang === 'ko' ? loc.nameKo : loc.name}
                          </div>
                          <div className="text-[11px] text-ink-muted truncate">
                            {lang === 'ko' ? loc.name : loc.nameKo}
                          </div>
                        </div>
                        <MapPin size={13} className="text-burgundy shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
};
