import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Compass,
  Minus,
  Plus,
  RotateCcw,
} from 'lucide-react';
import type {
  BibleMapEra,
  MapLocationType,
  MapRegion,
  MapRoute,
  UiLanguage,
} from '../../../shared/types';
import {
  ERA_CARTOGRAPHY,
  getLocationCoordsForEra,
  type AtlasLocation,
} from '../../data/bibleMaps';

export interface InteractiveSvgMapProps {
  era: BibleMapEra;
  locations: AtlasLocation[];
  routes: MapRoute[];
  regions: MapRegion[];
  visibleRouteIds: string[];
  showRegions: boolean;
  selectedLocationId: string | null;
  highlightedLocationIds?: string[];
  lang: UiLanguage;
  compact?: boolean;
  onSelectLocation: (location: AtlasLocation) => void;
}

interface ViewTransform {
  scale: number;
  tx: number;
  ty: number;
}

const MIN_ZOOM = 0.8;
const MAX_ZOOM = 3.5;

const TYPE_LABELS: Record<MapLocationType, { en: string; ko: string; color: string }> = {
  city: { en: 'Biblical City', ko: '성경 성읍', color: '#8b2635' },
  mountain: { en: 'Mountain', ko: '성경 산', color: '#78552b' },
  water: { en: 'Sea / River / Pool', ko: '바다·강·못', color: '#1d6fa5' },
  landmark: { en: 'Historic Site', ko: '역사 유적', color: '#9c6b19' },
  'region-center': { en: 'Region', ko: '지역 중심', color: '#6b4f35' },
  battle: { en: 'Battle / Conquest', ko: '전투·정복', color: '#b91c1c' },
  miracle: { en: 'Site of Miracle', ko: '이적의 현장', color: '#b45309' },
  church: { en: 'Early Church', ko: '초대 교회', color: '#7c2d36' },
  port: { en: 'Ancient Harbor', ko: '고대 항구', color: '#0f766e' },
  temple: { en: 'Sanctuary / Temple', ko: '성전·성막', color: '#b8860b' },
  wilderness: { en: 'Wilderness Camp', ko: '광야 진영', color: '#92612b' },
};

/** Build a smooth Catmull-Rom-inspired quadratic path through route waypoints */
function buildSmoothRoutePath(points: [number, number][]): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0][0]},${points[0][1]}`;
  if (points.length === 2) {
    return `M ${points[0][0]},${points[0][1]} L ${points[1][0]},${points[1][1]}`;
  }
  let d = `M ${points[0][0]},${points[0][1]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[i + 1];
    const midX = (x1 + x2) / 2;
    const midY = (y1 + y2) / 2;
    d += ` Q ${x1},${y1} ${midX},${midY}`;
  }
  const last = points[points.length - 1];
  d += ` L ${last[0]},${last[1]}`;
  return d;
}

/** Render engraved antique mountain cluster */
function renderMountainCluster(x: number, y: number, scale = 1, key: string) {
  const w = 18 * scale;
  const h = 11 * scale;
  return (
    <g key={key} transform={`translate(${x}, ${y})`} opacity={0.68}>
      <path
        d={`M ${-w},${h * 0.5} L ${-w * 0.28},${-h * 0.6} L ${w * 0.35},${h * 0.5} M ${-w * 0.05},${h * 0.2} L ${w * 0.42},${-h * 0.42} L ${w},${h * 0.5}`}
        fill="none"
        stroke="var(--map-mtn)"
        strokeWidth={1.25}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Shadow hatch side */}
      <path
        d={`M ${-w * 0.28},${-h * 0.6} L ${-w * 0.04},${h * 0.45} L ${w * 0.35},${h * 0.5} Z`}
        fill="var(--map-mtn)"
        fillOpacity={0.18}
      />
    </g>
  );
}

export const InteractiveSvgMap: React.FC<InteractiveSvgMapProps> = ({
  era,
  locations,
  routes,
  regions,
  visibleRouteIds,
  showRegions,
  selectedLocationId,
  highlightedLocationIds = [],
  lang,
  compact = false,
  onSelectLocation,
}) => {
  const [vbX, vbY, vbW, vbH] = era.viewBox;
  const carto = ERA_CARTOGRAPHY[era.id];
  const containerRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const animFrameRef = useRef<number | null>(null);

  const [view, setView] = useState<ViewTransform>({ scale: 1, tx: 0, ty: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{
    clientX: number;
    clientY: number;
    tx: number;
    ty: number;
    moved: boolean;
  } | null>(null);

  const [hoveredLocId, setHoveredLocId] = useState<string | null>(null);
  const [hoveredPos, setHoveredPos] = useState<{ x: number; y: number } | null>(null);

  const highlightedSet = useMemo(() => new Set(highlightedLocationIds), [highlightedLocationIds]);
  const visibleRouteSet = useMemo(() => new Set(visibleRouteIds), [visibleRouteIds]);

  const clampTransform = (scale: number, tx: number, ty: number): ViewTransform => {
    const s = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, scale));
    const maxOffsetX = vbW * 0.48 * s + 80;
    const maxOffsetY = vbH * 0.48 * s + 80;
    const clampedTx = Math.max(-maxOffsetX, Math.min(maxOffsetX, tx));
    const clampedTy = Math.max(-maxOffsetY, Math.min(maxOffsetY, ty));
    return { scale: s, tx: clampedTx, ty: clampedTy };
  };

  const animateToView = (target: ViewTransform, durationMs = 380) => {
    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    const startTime = performance.now();
    const startView = { ...view };
    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const ease = 1 - Math.pow(1 - progress, 3);
      setView({
        scale: startView.scale + (target.scale - startView.scale) * ease,
        tx: startView.tx + (target.tx - startView.tx) * ease,
        ty: startView.ty + (target.ty - startView.ty) * ease,
      });
      if (progress < 1) {
        animFrameRef.current = requestAnimationFrame(step);
      } else {
        animFrameRef.current = null;
      }
    };
    animFrameRef.current = requestAnimationFrame(step);
  };

  // Cleanup animation on unmount
  useEffect(() => {
    return () => {
      if (animFrameRef.current !== null) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  // Reset camera cleanly when switching eras (unless selecting a specific pin on the new era)
  useEffect(() => {
    setHoveredLocId(null);
    if (!selectedLocationId) {
      setView({ scale: 1, tx: 0, ty: 0 });
    }
  }, [era.id]);

  // Smooth zoom-to-selected-pin animation
  useEffect(() => {
    if (!selectedLocationId) return;
    const loc = locations.find((l) => l.id === selectedLocationId);
    if (!loc) return;
    const [lx, ly] = getLocationCoordsForEra(loc, era.id);
    const targetScale = compact ? 1.55 : Math.max(view.scale, 1.65);
    const clampedScale = Math.min(2.3, targetScale);
    const centerX = vbW / 2;
    const centerY = vbH / 2;
    const targetTx = centerX - lx * clampedScale;
    const targetTy = centerY - ly * clampedScale;
    animateToView(clampTransform(clampedScale, targetTx, targetTy), 420);
  }, [selectedLocationId, era.id]);

  // Zoom around SVG center for toolbar buttons
  const zoomBy = (factor: number) => {
    const newScale = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, view.scale * factor));
    const ratio = newScale / view.scale;
    const cx = vbW / 2;
    const cy = vbH / 2;
    const nextTx = cx - (cx - view.tx) * ratio;
    const nextTy = cy - (cy - view.ty) * ratio;
    animateToView(clampTransform(newScale, nextTx, nextTy), 220);
  };

  const resetView = () => {
    animateToView({ scale: 1, tx: 0, ty: 0 }, 300);
  };

  // Mouse wheel zoom centered at pointer
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const svgMouseX = ((e.clientX - rect.left) / rect.width) * vbW;
    const svgMouseY = ((e.clientY - rect.top) / rect.height) * vbH;

    const zoomFactor = e.deltaY < 0 ? 1.14 : 0.88;
    const newScale = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, view.scale * zoomFactor));
    const ratio = newScale / view.scale;

    const nextTx = svgMouseX - (svgMouseX - view.tx) * ratio;
    const nextTy = svgMouseY - (svgMouseY - view.ty) * ratio;
    setView(clampTransform(newScale, nextTx, nextTy));
  };

  // Drag-to-pan mouse handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    setIsDragging(true);
    dragStartRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      tx: view.tx,
      ty: view.ty,
      moved: false,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const dxPx = e.clientX - dragStartRef.current.clientX;
    const dyPx = e.clientY - dragStartRef.current.clientY;
    if (Math.abs(dxPx) > 3 || Math.abs(dyPx) > 3) {
      dragStartRef.current.moved = true;
    }
    const dxSvg = (dxPx / rect.width) * vbW;
    const dySvg = (dyPx / rect.height) * vbH;
    setView(clampTransform(view.scale, dragStartRef.current.tx + dxSvg, dragStartRef.current.ty + dySvg));
  };

  const endDrag = () => {
    setIsDragging(false);
    // Keep moved flag slightly for click guard, cleared on next pointer down
    setTimeout(() => {
      if (dragStartRef.current) dragStartRef.current.moved = false;
    }, 30);
  };

  const handlePinHover = (loc: AtlasLocation, e: React.MouseEvent) => {
    setHoveredLocId(loc.id);
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setHoveredPos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  const hoveredLoc = useMemo(
    () => (hoveredLocId ? locations.find((l) => l.id === hoveredLocId) ?? null : null),
    [hoveredLocId, locations]
  );

  // Active routes on this era
  const activeRoutes = useMemo(
    () => routes.filter((r) => visibleRouteSet.has(r.id)),
    [routes, visibleRouteSet]
  );

  // Scale-adjusted stroke & font multiplier so pins stay crisp at any zoom
  const invScale = 1 / Math.pow(view.scale, 0.55);

  return (
    <div
      ref={containerRef}
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={endDrag}
      onMouseLeave={endDrag}
      className={`relative w-full h-full overflow-hidden select-none rounded-xl border border-border ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      style={{
        backgroundColor: 'var(--bg-elevated)',
        touchAction: 'none',
      }}
    >
      {/* Theme-aware cartographic CSS tokens + animations */}
      <style>{`
        :root, [data-theme="ivory"] {
          --map-sea: #d4e4ec;
          --map-sea-deep: #c4d8e4;
          --map-land: #f5ebd4;
          --map-land-relief: #ead9b6;
          --map-coast: #8c7553;
          --map-river: #528aa8;
          --map-mtn: #9a805c;
          --map-grid: rgba(122, 98, 66, 0.14);
          --map-ink: #271e15;
          --map-ink-halo: rgba(248, 241, 226, 0.92);
          --map-water-ink: #36637e;
          --map-region-ink: rgba(102, 77, 47, 0.56);
          --map-wall: #6b4b32;
          --map-building: rgba(184, 134, 11, 0.24);
          --map-building-stroke: #8a6420;
          --map-valley: rgba(154, 128, 92, 0.18);
          --map-pool: #73aac7;
          --map-frame: #a8906a;
        }
        [data-theme="sepia"] {
          --map-sea: #c6b99c;
          --map-sea-deep: #b8a888;
          --map-land: #e8d8b5;
          --map-land-relief: #dac498;
          --map-coast: #715634;
          --map-river: #477185;
          --map-mtn: #7e613e;
          --map-grid: rgba(88, 64, 34, 0.16);
          --map-ink: #2a1d11;
          --map-ink-halo: rgba(235, 220, 186, 0.92);
          --map-water-ink: #325466;
          --map-region-ink: rgba(88, 61, 32, 0.62);
          --map-wall: #573b23;
          --map-building: rgba(157, 112, 8, 0.26);
          --map-building-stroke: #755312;
          --map-valley: rgba(118, 91, 56, 0.2);
          --map-pool: #5e8fa6;
          --map-frame: #8f7349;
        }
        [data-theme="dark"] {
          --map-sea: #111c26;
          --map-sea-deep: #0c141c;
          --map-land: #241f19;
          --map-land-relief: #2f2820;
          --map-coast: #75624a;
          --map-river: #4c86ab;
          --map-mtn: #7d6b53;
          --map-grid: rgba(217, 167, 52, 0.10);
          --map-ink: #efe6d8;
          --map-ink-halo: rgba(24, 20, 17, 0.94);
          --map-water-ink: #7baacc;
          --map-region-ink: rgba(217, 167, 52, 0.44);
          --map-wall: #a88f6c;
          --map-building: rgba(217, 167, 52, 0.2);
          --map-building-stroke: #c79a38;
          --map-valley: rgba(120, 102, 78, 0.16);
          --map-pool: #3f7a9e;
          --map-frame: #5c4d3a;
        }
        @keyframes atlasPinPulse {
          0% { transform: scale(1); opacity: 0.85; }
          70% { transform: scale(2.4); opacity: 0; }
          100% { transform: scale(2.4); opacity: 0; }
        }
        @keyframes atlasRouteFlow {
          from { stroke-dashoffset: 28; }
          to { stroke-dashoffset: 0; }
        }
        .atlas-pulse-ring {
          transform-box: fill-box;
          transform-origin: center;
          animation: atlasPinPulse 2.1s cubic-bezier(0.2, 0.8, 0.2, 1) infinite;
        }
        .atlas-route-animated {
          animation: atlasRouteFlow 1.6s linear infinite;
        }
      `}</style>

      <svg
        ref={svgRef}
        viewBox={`${vbX} ${vbY} ${vbW} ${vbH}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-full block"
      >
        <defs>
          {/* Subtle parchment radial vignette */}
          <radialGradient id={`atlas-vignette-${era.id}`} cx="50%" cy="50%" r="70%">
            <stop offset="60%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.14" />
          </radialGradient>

          {/* Soft glow filter for selected markers */}
          <filter id={`pin-glow-${era.id}`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Directional arrowhead markers per active route */}
          {routes.map((route) => (
            <marker
              key={`arrow-${route.id}`}
              id={`arrow-${era.id}-${route.id}`}
              viewBox="0 0 10 10"
              refX="7"
              refY="5"
              markerWidth="5.5"
              markerHeight="5.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={route.color} />
            </marker>
          ))}
        </defs>

        {/* Pan + Zoom Layer */}
        <g transform={`translate(${view.tx}, ${view.ty}) scale(${view.scale})`}>
          {/* 1. Base Canvas Fill (Sea or Parchment Land) */}
          <rect
            x={-200}
            y={-200}
            width={vbW + 400}
            height={vbH + 400}
            fill={carto.baseFill === 'sea' ? 'var(--map-sea)' : 'var(--map-land)'}
          />

          {/* 2. Landmasses */}
          {carto.landPaths.map((d, idx) => (
            <path
              key={`land-${idx}`}
              d={d}
              fill="var(--map-land)"
              stroke={carto.baseFill === 'sea' ? 'var(--map-coast)' : 'none'}
              strokeWidth={carto.baseFill === 'sea' ? 1.5 : 0}
              strokeLinejoin="round"
            />
          ))}

          {/* 3. Subtle Topographic Relief / Fertile Crescent Shading */}
          {carto.reliefPaths?.map((d, idx) => (
            <path
              key={`relief-${idx}`}
              d={d}
              fill="var(--map-land-relief)"
              fillOpacity={0.62}
            />
          ))}

          {/* 4. Water Bodies (Seas & Lakes) */}
          {carto.waterBodies.map((wb) => (
            <g key={wb.id}>
              {wb.path !== 'M 0,0' && (
                <path
                  d={wb.path}
                  fill="var(--map-sea)"
                  stroke="var(--map-coast)"
                  strokeWidth={wb.isLake ? 1.2 : 1.5}
                  strokeLinejoin="round"
                />
              )}
              {wb.labelEn && wb.labelX !== undefined && wb.labelY !== undefined && (
                <text
                  x={wb.labelX}
                  y={wb.labelY}
                  textAnchor="middle"
                  transform={
                    wb.labelRotate
                      ? `rotate(${wb.labelRotate} ${wb.labelX} ${wb.labelY})`
                      : undefined
                  }
                  fill="var(--map-water-ink)"
                  fontFamily="'EB Garamond', 'Crimson Pro', Georgia, serif"
                  fontStyle="italic"
                  fontSize={compact ? 13 : 14}
                  letterSpacing="1.6"
                  opacity={0.86}
                  pointerEvents="none"
                >
                  {lang === 'ko' && wb.labelKo ? wb.labelKo : wb.labelEn}
                </text>
              )}
            </g>
          ))}

          {/* 5. Antique Cartographic Latitude / Longitude Graticule */}
          <g stroke="var(--map-grid)" strokeWidth={0.8} strokeDasharray="3 5" pointerEvents="none">
            {[160, 320, 480, 640, 800].map((gx) => (
              <line key={`gx-${gx}`} x1={gx} y1={0} x2={gx} y2={vbH} />
            ))}
            {[140, 280, 420, 560].map((gy) => (
              <line key={`gy-${gy}`} x1={0} y1={gy} x2={vbW} y2={gy} />
            ))}
          </g>

          {/* 6. Toggleable Tribal / Kingdom / Province Regions */}
          {showRegions &&
            regions.map((region) => (
              <g key={region.id} pointerEvents="none">
                <path
                  d={region.path}
                  fill={region.fillColor}
                  stroke="var(--map-coast)"
                  strokeOpacity={0.42}
                  strokeWidth={1.1}
                  strokeDasharray="4 3"
                />
                <text
                  x={region.labelX}
                  y={region.labelY}
                  textAnchor="middle"
                  fill="var(--map-ink)"
                  fillOpacity={0.72}
                  fontFamily="'EB Garamond', 'Noto Serif KR', Georgia, serif"
                  fontWeight={700}
                  fontSize={compact ? 11.5 : 12.5}
                  letterSpacing="1.4"
                  stroke="var(--map-ink-halo)"
                  strokeWidth={2.5}
                  paintOrder="stroke"
                >
                  {lang === 'ko' ? region.nameKo : region.name.toUpperCase()}
                </text>
              </g>
            ))}

          {/* 7. Rivers & Waterways */}
          {carto.rivers.map((river) => (
            <g key={river.id} pointerEvents="none">
              <path
                d={river.path}
                fill="none"
                stroke="var(--map-river)"
                strokeWidth={river.strokeWidth ?? 2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={0.88}
              />
              {river.labelEn && river.labelX !== undefined && river.labelY !== undefined && (
                <text
                  x={river.labelX}
                  y={river.labelY}
                  textAnchor="middle"
                  transform={
                    river.labelRotate
                      ? `rotate(${river.labelRotate} ${river.labelX} ${river.labelY})`
                      : undefined
                  }
                  fill="var(--map-water-ink)"
                  fontFamily="'EB Garamond', Georgia, serif"
                  fontStyle="italic"
                  fontSize={10.5}
                  letterSpacing="0.8"
                  stroke="var(--map-ink-halo)"
                  strokeWidth={2.4}
                  paintOrder="stroke"
                >
                  {lang === 'ko' && river.labelKo ? river.labelKo : river.labelEn}
                </text>
              )}
            </g>
          ))}

          {/* 8. Architectural Layers (1st-Century Jerusalem Walls, Temple, Valleys, Pools) */}
          {carto.architecture?.map((arch) => {
            if (arch.kind === 'valley') {
              return (
                <g key={arch.id} pointerEvents="none">
                  <path d={arch.path} fill="var(--map-valley)" />
                  {arch.labelEn && arch.labelX && arch.labelY && (
                    <text
                      x={arch.labelX}
                      y={arch.labelY}
                      textAnchor="middle"
                      transform={
                        arch.labelRotate
                          ? `rotate(${arch.labelRotate} ${arch.labelX} ${arch.labelY})`
                          : undefined
                      }
                      fill="var(--map-region-ink)"
                      fontFamily="'EB Garamond', 'Noto Serif KR', serif"
                      fontSize={10.5}
                      fontWeight={600}
                      letterSpacing="2"
                    >
                      {lang === 'ko' && arch.labelKo ? arch.labelKo : arch.labelEn}
                    </text>
                  )}
                </g>
              );
            }
            if (arch.kind === 'wall') {
              return (
                <path
                  key={arch.id}
                  d={arch.path}
                  fill="none"
                  stroke="var(--map-wall)"
                  strokeWidth={3.6}
                  strokeLinejoin="miter"
                  strokeDasharray="10 2.5"
                />
              );
            }
            if (arch.kind === 'road') {
              return (
                <path
                  key={arch.id}
                  d={arch.path}
                  fill="none"
                  stroke="var(--map-wall)"
                  strokeWidth={1.6}
                  strokeDasharray="4 5"
                  opacity={0.55}
                />
              );
            }
            if (arch.kind === 'pool') {
              return (
                <path
                  key={arch.id}
                  d={arch.path}
                  fill="var(--map-pool)"
                  fillOpacity={0.78}
                  stroke="var(--map-water-ink)"
                  strokeWidth={1.2}
                />
              );
            }
            // building
            return (
              <path
                key={arch.id}
                d={arch.path}
                fill="var(--map-building)"
                stroke="var(--map-building-stroke)"
                strokeWidth={1.7}
              />
            );
          })}

          {/* 9. Engraved Mountain Ranges */}
          <g pointerEvents="none">
            {carto.mountains.map((m, idx) =>
              renderMountainCluster(m.x, m.y, m.scale ?? 1, `mtn-${idx}`)
            )}
          </g>

          {/* 10. Antique Tracked Terrain / Region Labels */}
          <g pointerEvents="none">
            {carto.terrainLabels.map((lbl, idx) => (
              <text
                key={`tl-${idx}`}
                x={lbl.x}
                y={lbl.y}
                textAnchor="middle"
                transform={
                  lbl.rotate ? `rotate(${lbl.rotate} ${lbl.x} ${lbl.y})` : undefined
                }
                fill="var(--map-region-ink)"
                fontFamily="'EB Garamond', 'Noto Serif KR', Georgia, serif"
                fontWeight={600}
                fontSize={lbl.size ?? 11.5}
                letterSpacing="2.4"
              >
                {lang === 'ko' ? lbl.ko : lbl.en}
              </text>
            ))}
          </g>

          {/* 11. Toggleable Routes & Journeys with Directional Arrowheads */}
          {activeRoutes.map((route) => {
            const d = buildSmoothRoutePath(route.points);
            return (
              <g key={route.id} pointerEvents="none">
                {/* Soft halo underneath route for legibility */}
                <path
                  d={d}
                  fill="none"
                  stroke="var(--map-ink-halo)"
                  strokeWidth={4.8 * invScale}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity={0.75}
                />
                {/* Main route path */}
                <path
                  d={d}
                  fill="none"
                  stroke={route.color}
                  strokeWidth={2.6 * invScale}
                  strokeDasharray={route.dashed ? `${8 * invScale} ${5 * invScale}` : `${12 * invScale} ${3 * invScale}`}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  markerEnd={`url(#arrow-${era.id}-${route.id})`}
                  className="atlas-route-animated"
                  opacity={0.92}
                />
              </g>
            );
          })}

          {/* 12. Clickable Biblical Location Pins */}
          {locations.map((loc) => {
            const [lx, ly] = getLocationCoordsForEra(loc, era.id);
            const isSelected = loc.id === selectedLocationId;
            const isHighlighted = highlightedSet.has(loc.id);
            const isHovered = loc.id === hoveredLocId;
            const isMajor = loc.tier === 'major';
            const typeMeta = TYPE_LABELS[loc.type] ?? TYPE_LABELS.city;

            const baseR = (isSelected ? 8.2 : isHighlighted ? 7.2 : isMajor ? 6.2 : 4.8) * invScale;
            const fillColor = isSelected
              ? 'var(--accent-burgundy)'
              : isHighlighted
              ? 'var(--accent-gold)'
              : typeMeta.color;

            const [offX, offY] = loc.labelOffset?.[era.id] ?? [0, -(baseR + 7 * invScale)];
            const displayLabel = lang === 'ko' ? loc.nameKo.split('(')[0].trim() : loc.name.split('(')[0].trim();

            return (
              <g
                key={loc.id}
                transform={`translate(${lx}, ${ly})`}
                style={{ cursor: 'pointer' }}
                onMouseEnter={(e) => handlePinHover(loc, e)}
                onMouseMove={(e) => handlePinHover(loc, e)}
                onMouseLeave={() => setHoveredLocId(null)}
                onClick={(e) => {
                  e.stopPropagation();
                  if (dragStartRef.current?.moved) return;
                  onSelectLocation(loc);
                }}
              >
                {/* Invisible generous hit area for effortless clicking */}
                <circle r={Math.max(14 * invScale, 12)} fill="transparent" />

                {/* Animated pulsing beacon for selected or smart-chapter highlighted locations */}
                {(isSelected || isHighlighted) && (
                  <circle
                    r={baseR * 1.15}
                    fill="none"
                    stroke={isSelected ? 'var(--accent-burgundy)' : 'var(--accent-gold)'}
                    strokeWidth={2.2 * invScale}
                    className="atlas-pulse-ring"
                  />
                )}

                {/* Outer parchment halo ring */}
                <circle
                  r={baseR + 2.4 * invScale}
                  fill="var(--map-ink-halo)"
                  stroke={isSelected || isHovered ? 'var(--accent-gold)' : 'var(--map-coast)'}
                  strokeWidth={(isSelected || isHovered ? 2.1 : 1.1) * invScale}
                  filter={isSelected ? `url(#pin-glow-${era.id})` : undefined}
                />

                {/* Distinct Category Marker Glyph */}
                {loc.type === 'mountain' ? (
                  <polygon
                    points={`0,${-baseR * 1.05} ${baseR * 1.05},${baseR * 0.85} ${-baseR * 1.05},${baseR * 0.85}`}
                    fill={fillColor}
                  />
                ) : loc.type === 'church' || loc.type === 'temple' ? (
                  <g>
                    <circle r={baseR} fill={fillColor} />
                    <path
                      d={`M 0,${-baseR * 0.58} L 0,${baseR * 0.58} M ${-baseR * 0.48},${-baseR * 0.12} L ${baseR * 0.48},${-baseR * 0.12}`}
                      stroke="#ffffff"
                      strokeWidth={1.6 * invScale}
                      strokeLinecap="round"
                    />
                  </g>
                ) : loc.type === 'battle' ? (
                  <rect
                    x={-baseR * 0.78}
                    y={-baseR * 0.78}
                    width={baseR * 1.56}
                    height={baseR * 1.56}
                    transform="rotate(45)"
                    fill={fillColor}
                  />
                ) : (
                  <g>
                    <circle r={baseR} fill={fillColor} />
                    {(isMajor || isSelected) && (
                      <circle r={baseR * 0.36} fill="#ffffff" />
                    )}
                  </g>
                )}

                {/* Crisp Cartographic Place Label with Halo */}
                {(!compact || isSelected || isHighlighted || isMajor || isHovered) && (
                  <text
                    x={offX}
                    y={offY}
                    textAnchor="middle"
                    fill="var(--map-ink)"
                    fontFamily="'Crimson Pro', 'Noto Serif KR', Georgia, serif"
                    fontWeight={isSelected || isHighlighted || isMajor ? 700 : 600}
                    fontSize={(isSelected ? 13 : isMajor || isHighlighted ? 11.8 : 10.6) * invScale}
                    stroke="var(--map-ink-halo)"
                    strokeWidth={3.4 * invScale}
                    strokeLinejoin="round"
                    paintOrder="stroke"
                    pointerEvents="none"
                  >
                    {displayLabel}
                  </text>
                )}
              </g>
            );
          })}
        </g>

        {/* 13. Static Overlay Frame: Vignette, Antique Neatline Border, Compass Rose & Scale Bar */}
        <rect
          x={0}
          y={0}
          width={vbW}
          height={vbH}
          fill={`url(#atlas-vignette-${era.id})`}
          pointerEvents="none"
        />

        {/* Double-line antique map border */}
        <rect
          x={8}
          y={8}
          width={vbW - 16}
          height={vbH - 16}
          fill="none"
          stroke="var(--map-frame)"
          strokeWidth={1.6}
          opacity={0.72}
          pointerEvents="none"
        />
        <rect
          x={13}
          y={13}
          width={vbW - 26}
          height={vbH - 26}
          fill="none"
          stroke="var(--map-frame)"
          strokeWidth={0.7}
          opacity={0.5}
          pointerEvents="none"
        />

        {/* Ornate 8-Point Antique Compass Rose */}
        {!compact && (
          <g
            transform={`translate(${carto.compassPos[0]}, ${carto.compassPos[1]})`}
            pointerEvents="none"
            opacity={0.86}
          >
            <circle r={30} fill="var(--map-ink-halo)" fillOpacity={0.72} stroke="var(--map-frame)" strokeWidth={1.1} />
            <circle r={24} fill="none" stroke="var(--map-frame)" strokeWidth={0.6} strokeDasharray="2 2" />
            {/* Diagonal minor points */}
            <polygon points="0,-20 4,-4 20,0 4,4 0,20 -4,4 -20,0 -4,-4" fill="var(--map-mtn)" fillOpacity={0.35} transform="rotate(45)" />
            {/* Cardinal major points */}
            <polygon points="0,-27 5,-5 0,0" fill="var(--accent-burgundy)" />
            <polygon points="0,-27 -5,-5 0,0" fill="var(--map-frame)" />
            <polygon points="0,27 5,5 0,0" fill="var(--map-frame)" />
            <polygon points="0,27 -5,5 0,0" fill="var(--map-ink)" fillOpacity={0.45} />
            <polygon points="27,0 5,5 0,0" fill="var(--map-frame)" />
            <polygon points="27,0 5,-5 0,0" fill="var(--map-ink)" fillOpacity={0.45} />
            <polygon points="-27,0 -5,5 0,0" fill="var(--map-ink)" fillOpacity={0.45} />
            <polygon points="-27,0 -5,-5 0,0" fill="var(--map-frame)" />
            <circle r={3} fill="var(--accent-gold)" />
            <text
              y={-33}
              textAnchor="middle"
              fill="var(--accent-burgundy)"
              fontFamily="'EB Garamond', Georgia, serif"
              fontWeight={700}
              fontSize={11}
            >
              N
            </text>
          </g>
        )}

        {/* Scale Bar */}
        {!compact && (
          <g
            transform={`translate(${carto.scaleBar.x}, ${carto.scaleBar.y})`}
            pointerEvents="none"
          >
            <rect
              x={-10}
              y={-18}
              width={carto.scaleBar.width + 20}
              height={34}
              rx={5}
              fill="var(--map-ink-halo)"
              fillOpacity={0.82}
              stroke="var(--map-frame)"
              strokeWidth={0.8}
            />
            <rect x={0} y={-2} width={carto.scaleBar.width / 2} height={4} fill="var(--map-ink)" opacity={0.78} />
            <rect
              x={carto.scaleBar.width / 2}
              y={-2}
              width={carto.scaleBar.width / 2}
              height={4}
              fill="none"
              stroke="var(--map-ink)"
              strokeWidth={1}
              opacity={0.78}
            />
            <text
              x={0}
              y={-6}
              fill="var(--map-ink)"
              fontSize={9}
              fontFamily="Inter, sans-serif"
            >
              0
            </text>
            <text
              x={carto.scaleBar.width}
              y={-6}
              textAnchor="end"
              fill="var(--map-ink)"
              fontSize={9}
              fontWeight={600}
              fontFamily="Inter, sans-serif"
            >
              {carto.scaleBar.milesLabel}
            </text>
            <text
              x={carto.scaleBar.width / 2}
              y={11}
              textAnchor="middle"
              fill="var(--map-ink)"
              fillOpacity={0.72}
              fontSize={8.5}
              fontFamily="Inter, sans-serif"
            >
              {carto.scaleBar.kmLabel}
            </text>
          </g>
        )}
      </svg>

      {/* Floating Map Zoom / Pan Toolbar */}
      <div
        className={`absolute ${
          compact ? 'top-2 right-2' : 'top-3.5 right-3.5'
        } flex flex-col gap-1.5 z-10`}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div
          className="flex flex-col rounded-lg border border-border overflow-hidden shadow-md"
          style={{ backgroundColor: 'var(--bg-surface)' }}
        >
          <button
            type="button"
            onClick={() => zoomBy(1.3)}
            title={lang === 'ko' ? '확대' : 'Zoom in'}
            className="p-2 text-ink hover:bg-elevated transition-colors border-b border-border"
          >
            <Plus size={compact ? 14 : 16} />
          </button>
          <button
            type="button"
            onClick={() => zoomBy(0.77)}
            title={lang === 'ko' ? '축소' : 'Zoom out'}
            className="p-2 text-ink hover:bg-elevated transition-colors border-b border-border"
          >
            <Minus size={compact ? 14 : 16} />
          </button>
          <button
            type="button"
            onClick={resetView}
            title={lang === 'ko' ? '화면 초기화' : 'Reset view'}
            className="p-2 text-ink hover:bg-elevated transition-colors"
          >
            <RotateCcw size={compact ? 14 : 15} />
          </button>
        </div>

        {!compact && (
          <div
            className="px-2 py-1 rounded-md border border-border text-[11px] font-medium text-center text-ink-secondary shadow-sm"
            style={{ backgroundColor: 'var(--bg-surface)' }}
          >
            {Math.round(view.scale * 100)}%
          </div>
        )}
      </div>

      {/* Subtle Era Cartouche Badge (Bottom-Right in Full Mode) */}
      {!compact && (
        <div
          className="hidden sm:block absolute bottom-3 right-3 max-w-[210px] rounded-lg border border-border px-2.5 py-1.5 shadow-sm pointer-events-none"
          style={{ backgroundColor: 'var(--bg-surface)', opacity: 0.94 }}
        >
          <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-semibold text-gold">
            <Compass size={11} className="shrink-0" />
            <span className="truncate">{lang === 'ko' ? era.periodKo : era.period}</span>
          </div>
          <div className="text-xs font-semibold text-ink scripture-text mt-0.5 truncate">
            {lang === 'ko' ? era.nameKo : era.name}
          </div>
        </div>
      )}

      {/* Rich Bilingual Hover Tooltip */}
      {hoveredLoc && hoveredPos && !isDragging && (
        <div
          className="absolute z-20 pointer-events-none rounded-lg border border-border-strong px-3 py-2 shadow-lg max-w-[240px]"
          style={{
            backgroundColor: 'var(--bg-surface)',
            left: Math.min(
              Math.max(12, hoveredPos.x + 14),
              (containerRef.current?.clientWidth ?? 360) - 245
            ),
            top: Math.max(12, hoveredPos.y - 64),
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-xs text-ink scripture-text">
              {lang === 'ko' ? hoveredLoc.nameKo : hoveredLoc.name}
            </span>
            <span
              className="text-[10px] px-1.5 py-0.5 rounded font-medium text-white shrink-0"
              style={{
                backgroundColor:
                  TYPE_LABELS[hoveredLoc.type]?.color ?? 'var(--accent-burgundy)',
              }}
            >
              {lang === 'ko'
                ? TYPE_LABELS[hoveredLoc.type]?.ko
                : TYPE_LABELS[hoveredLoc.type]?.en}
            </span>
          </div>
          <div className="text-[11px] text-ink-muted mt-0.5">
            {lang === 'ko' ? hoveredLoc.name : hoveredLoc.nameKo}
            {hoveredLoc.modernName ? ` · ${hoveredLoc.modernName}` : ''}
          </div>
          <div className="text-[10px] text-burgundy font-medium mt-1">
            {lang === 'ko'
              ? '클릭하여 역사 해설 및 성경 구절 보기 →'
              : 'Click for historical notes & verse links →'}
          </div>
        </div>
      )}
    </div>
  );
};
