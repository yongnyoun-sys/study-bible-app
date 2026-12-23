import React, { useMemo, useState } from 'react';
import { Music, AlignLeft, Columns2, Eye, EyeOff, Languages } from 'lucide-react';
import type { Hymn, HymnNote, UiLanguage } from '../../../shared/types';
import { t } from '../../lib/i18n';
import {
  isRestPitch,
  shouldUseFlatsForKey,
  transposeChord,
  transposeKeySignature,
  transposePitch,
} from '../../lib/hymnAudio';

export interface SheetNotationViewProps {
  hymn: Hymn;
  lang: UiLanguage;
  transpose: number;
  activeNoteIndex: number;
  isPlaying: boolean;
  onNoteClick: (noteIndex: number, note: HymnNote) => void;
}

type SheetViewMode = 'both' | 'lyrics' | 'staff';
type LyricLangMode = 'bilingual' | 'ko' | 'en';

interface StaffNoteItem {
  index: number;
  note: HymnNote;
  transposedPitch: string;
  transposedChord?: string;
}

interface MeasureChunk {
  measureNum: number;
  items: StaffNoteItem[];
}

const LETTER_INDEX: Record<string, number> = {
  C: 0,
  D: 1,
  E: 2,
  F: 3,
  G: 4,
  A: 5,
  B: 6,
};

const KEY_ACCIDENTALS: Record<string, { type: '#' | 'b'; pitches: string[] }> = {
  C: { type: '#', pitches: [] },
  G: { type: '#', pitches: ['F5'] },
  D: { type: '#', pitches: ['F5', 'C5'] },
  A: { type: '#', pitches: ['F5', 'C5', 'G5'] },
  E: { type: '#', pitches: ['F5', 'C5', 'G5', 'D5'] },
  B: { type: '#', pitches: ['F5', 'C5', 'G5', 'D5', 'A4'] },
  'F#': { type: '#', pitches: ['F5', 'C5', 'G5', 'D5', 'A4', 'E5'] },
  F: { type: 'b', pitches: ['B4'] },
  Bb: { type: 'b', pitches: ['B4', 'E5'] },
  Eb: { type: 'b', pitches: ['B4', 'E5', 'A4'] },
  Ab: { type: 'b', pitches: ['B4', 'E5', 'A4', 'D5'] },
  Db: { type: 'b', pitches: ['B4', 'E5', 'A4', 'D5', 'G4'] },
  Gb: { type: 'b', pitches: ['B4', 'E5', 'A4', 'D5', 'G4', 'C5'] },
};

function parsePitchParts(pitch: string): { letter: string; accidental: string; octave: number; diatonic: number } | null {
  if (isRestPitch(pitch)) return null;
  const m = pitch.trim().match(/^([A-G])([#b]?)(-?\d)$/);
  if (!m) return null;
  const letter = m[1];
  const accidental = m[2] || '';
  const octave = parseInt(m[3], 10);
  const diatonic = octave * 7 + (LETTER_INDEX[letter] ?? 0);
  return { letter, accidental, octave, diatonic };
}

function diatonicToY(diatonic: number, staffTop: number): number {
  // E4 is diatonic 30 (4 * 7 + 2), sitting on the bottom line (staffTop + 40)
  return staffTop + 40 - (diatonic - 30) * 5;
}

function getKeyRoot(keySignature: string): string {
  const m = keySignature.trim().match(/^([A-G][#b]?)/);
  return m ? m[1] : 'C';
}

function transposeChordLine(line: string, semitones: number, preferFlat: boolean): string {
  if (semitones === 0) return line;
  return line
    .split(/(\s+|\|)/)
    .map((tok) => {
      if (!tok || /^\s+$/.test(tok) || tok === '|') return tok;
      return transposeChord(tok, semitones, preferFlat);
    })
    .join('');
}

function getBeatsPerMeasure(timeSignature: string): number {
  const [numStr, denStr] = timeSignature.split('/');
  const num = parseInt(numStr || '4', 10);
  const den = parseInt(denStr || '4', 10);
  if (den === 8) return Math.max(2, num / 2); // 6/8 -> 3 beat units
  return Math.max(2, num || 4);
}

export const SheetNotationView: React.FC<SheetNotationViewProps> = ({
  hymn,
  lang,
  transpose,
  activeNoteIndex,
  isPlaying,
  onNoteClick,
}) => {
  const [viewMode, setViewMode] = useState<SheetViewMode>('both');
  const [lyricLang, setLyricLang] = useState<LyricLangMode>('bilingual');
  const [showChords, setShowChords] = useState<boolean>(true);

  const hasMelody = hymn.melody.length > 0;
  const hasLyrics = hymn.verses.length > 0 || Boolean(hymn.chorus);
  const effectiveViewMode: SheetViewMode = !hasMelody
    ? 'lyrics'
    : !hasLyrics
      ? 'staff'
      : viewMode;

  const preferFlat = shouldUseFlatsForKey(hymn.keySignature, transpose);
  const transposedKeySig = transposeKeySignature(hymn.keySignature, transpose);
  const keyRoot = getKeyRoot(transposedKeySig);
  const keyAccInfo = KEY_ACCIDENTALS[keyRoot] ?? { type: '#', pitches: [] };

  // Map of letter -> key signature accidental so we only draw courtesy accidentals when needed
  const keyAccByLetter = useMemo(() => {
    const map: Record<string, string> = {};
    for (const p of keyAccInfo.pitches) {
      map[p[0]] = keyAccInfo.type;
    }
    return map;
  }, [keyAccInfo]);

  // Group melody into measures & 4-measure staff systems
  const systems = useMemo(() => {
    const bpmMeasure = getBeatsPerMeasure(hymn.timeSignature);
    const measures: MeasureChunk[] = [];
    let currentItems: StaffNoteItem[] = [];
    let accBeats = 0;
    let measureNum = 1;

    hymn.melody.forEach((note, index) => {
      const beats = note.beats || note.duration || 1;
      const item: StaffNoteItem = {
        index,
        note,
        transposedPitch: transposePitch(note.pitch, transpose, preferFlat),
        transposedChord: note.chord ? transposeChord(note.chord, transpose, preferFlat) : undefined,
      };

      // If adding this note significantly overflows the bar and we already have notes, start a new measure
      if (currentItems.length > 0 && accBeats + beats > bpmMeasure + 0.01 && accBeats >= bpmMeasure - 0.5) {
        measures.push({ measureNum, items: currentItems });
        measureNum += 1;
        currentItems = [item];
        accBeats = beats;
      } else {
        currentItems.push(item);
        accBeats += beats;
        if (accBeats >= bpmMeasure - 0.01) {
          measures.push({ measureNum, items: currentItems });
          measureNum += 1;
          currentItems = [];
          accBeats = 0;
        }
      }
    });

    if (currentItems.length > 0) {
      measures.push({ measureNum, items: currentItems });
    }

    const grouped: MeasureChunk[][] = [];
    const MEASURES_PER_SYSTEM = 4;
    for (let i = 0; i < measures.length; i += MEASURES_PER_SYSTEM) {
      grouped.push(measures.slice(i, i + MEASURES_PER_SYSTEM));
    }
    return grouped;
  }, [hymn, transpose, preferFlat]);

  // SVG Layout metrics
  const SVG_WIDTH = 820;
  const SYSTEM_HEIGHT = 128;
  const TOP_PADDING = 20;
  const totalSvgHeight = Math.max(150, TOP_PADDING + systems.length * SYSTEM_HEIGHT + 12);
  const [timeNum, timeDen] = hymn.timeSignature.split('/');

  return (
    <div className="space-y-4">
      {/* View Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-border">
        {/* View Mode Tabs */}
        {hasMelody && hasLyrics ? (
          <div className="inline-flex items-center rounded-lg border border-border bg-elevated p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setViewMode('both')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md font-medium transition-colors ${
                effectiveViewMode === 'both'
                  ? 'bg-surface text-burgundy shadow-sm'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              <Columns2 size={13} />
              <span>{lang === 'ko' ? '가사 + 악보' : 'Lead Sheet'}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('lyrics')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md font-medium transition-colors ${
                effectiveViewMode === 'lyrics'
                  ? 'bg-surface text-burgundy shadow-sm'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              <AlignLeft size={13} />
              <span>{lang === 'ko' ? '가사 및 코드' : 'Lyrics & Chords'}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('staff')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md font-medium transition-colors ${
                effectiveViewMode === 'staff'
                  ? 'bg-surface text-burgundy shadow-sm'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              <Music size={13} />
              <span>{t('hymns.showNotation', lang)}</span>
            </button>
          </div>
        ) : hasMelody ? (
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-burgundy">
            <Music size={14} />
            <span>
              {lang === 'ko'
                ? '코드 반주 오선 악보 (클릭 시 미리듣기)'
                : 'Chord Accompaniment Staff (Click Any Note)'}
            </span>
          </div>
        ) : (
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-burgundy">
            <AlignLeft size={14} />
            <span>{lang === 'ko' ? '가사 및 코드' : 'Lyrics & Chords'}</span>
          </div>
        )}

        {/* Right Controls: Language & Chords */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {hasLyrics && effectiveViewMode !== 'staff' && (
            <div className="inline-flex items-center rounded-lg border border-border bg-elevated p-0.5">
              <span className="px-1.5 text-ink-muted">
                <Languages size={13} />
              </span>
              {(
                [
                  { id: 'bilingual', label: lang === 'ko' ? '한/영' : 'EN+KO' },
                  { id: 'ko', label: '한국어' },
                  { id: 'en', label: 'EN' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLyricLang(opt.id)}
                  className={`px-2 py-1 rounded-md font-medium transition-colors ${
                    lyricLang === opt.id
                      ? 'bg-surface text-ink shadow-sm'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowChords((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border font-medium transition-colors ${
              showChords
                ? 'border-gold bg-gold-soft text-ink'
                : 'border-border bg-surface text-ink-muted hover:text-ink'
            }`}
          >
            {showChords ? <Eye size={13} /> : <EyeOff size={13} />}
            <span>{t('hymns.showChords', lang)}</span>
          </button>
        </div>
      </div>

      {/* SVG Musical Staff & Lead Sheet View */}
      {hasMelody && (effectiveViewMode === 'staff' || effectiveViewMode === 'both') && (
        <div className="rounded-xl border border-border bg-surface p-3 sm:p-4 shadow-parchment">
          <div className="flex items-center justify-between gap-2 mb-2 text-xs text-ink-muted">
            <div className="flex items-center gap-2">
              <Music size={14} className="text-burgundy" />
              <span className="font-semibold text-ink">
                {lang === 'ko' ? '멜로디 오선 악보' : 'Treble-Clef Melody Lead Sheet'}
              </span>
              <span className="px-1.5 py-0.5 rounded bg-elevated font-mono text-[11px] text-ink-secondary">
                {transposedKeySig} · {hymn.timeSignature} · ♩={hymn.tempo}
              </span>
            </div>
            <span className="hidden sm:inline text-[11px]">
              {lang === 'ko' ? '음표를 클릭하면 해당 위치부터 재생됩니다' : 'Click any note to preview or jump playback'}
            </span>
          </div>

          <div className="overflow-x-auto">
            <svg
              viewBox={`0 0 ${SVG_WIDTH} ${totalSvgHeight}`}
              className="w-full min-w-[640px] h-auto select-none"
              role="img"
              aria-label={`${hymn.titleEn} musical staff notation`}
            >
              {systems.map((sysMeasures, sysIdx) => {
                const staffTop = TOP_PADDING + sysIdx * SYSTEM_HEIGHT + 30;
                const leftMargin = 14;
                const rightEdge = SVG_WIDTH - 16;

                // Header width: clef + key sig + (time sig on first system)
                const accWidth = keyAccInfo.pitches.length * 9;
                const timeSigWidth = sysIdx === 0 ? 24 : 0;
                const contentStartX = leftMargin + 38 + accWidth + timeSigWidth + 8;
                const usableWidth = rightEdge - contentStartX;
                const measureWidth = usableWidth / sysMeasures.length;
                const isLastSystem = sysIdx === systems.length - 1;

                return (
                  <g key={sysIdx}>
                    {/* 5 Treble Staff Lines */}
                    {[0, 1, 2, 3, 4].map((lineIdx) => (
                      <line
                        key={lineIdx}
                        x1={leftMargin}
                        y1={staffTop + lineIdx * 10}
                        x2={rightEdge}
                        y2={staffTop + lineIdx * 10}
                        stroke="var(--border-strong)"
                        strokeWidth={1}
                      />
                    ))}

                    {/* Left Staff Bar */}
                    <line
                      x1={leftMargin}
                      y1={staffTop}
                      x2={leftMargin}
                      y2={staffTop + 40}
                      stroke="var(--text-secondary)"
                      strokeWidth={1.6}
                    />

                    {/* Treble Clef */}
                    <text
                      x={leftMargin + 5}
                      y={staffTop + 37}
                      fontSize={44}
                      fill="var(--text-primary)"
                      fontFamily="Georgia, 'Times New Roman', serif"
                    >
                      𝄞
                    </text>

                    {/* Key Signature Accidentals */}
                    {keyAccInfo.pitches.map((p, aIdx) => {
                      const parsed = parsePitchParts(p);
                      if (!parsed) return null;
                      const ay = diatonicToY(parsed.diatonic, staffTop);
                      return (
                        <text
                          key={aIdx}
                          x={leftMargin + 34 + aIdx * 9}
                          y={ay + 4}
                          fontSize={13}
                          fontWeight="700"
                          fill="var(--text-secondary)"
                          fontFamily="Georgia, serif"
                        >
                          {keyAccInfo.type === '#' ? '♯' : '♭'}
                        </text>
                      );
                    })}

                    {/* Time Signature (first system only) */}
                    {sysIdx === 0 && (
                      <g fill="var(--text-primary)" fontFamily="Georgia, serif" fontWeight="700" textAnchor="middle">
                        <text x={leftMargin + 46 + accWidth} y={staffTop + 17} fontSize={17}>
                          {timeNum || '4'}
                        </text>
                        <text x={leftMargin + 46 + accWidth} y={staffTop + 36} fontSize={17}>
                          {timeDen || '4'}
                        </text>
                      </g>
                    )}

                    {/* Measures & Notes */}
                    {sysMeasures.map((measure, mIdx) => {
                      const mStartX = contentStartX + mIdx * measureWidth;
                      const mEndX = mStartX + measureWidth;
                      const noteCount = Math.max(1, measure.items.length);
                      const padLeft = 14;
                      const padRight = 10;
                      const innerW = Math.max(20, measureWidth - padLeft - padRight);

                      // Proportional x placement by beat weight
                      const totalMBeats = measure.items.reduce(
                        (s, it) => s + (it.note.beats || it.note.duration || 1),
                        0
                      );
                      let beatCursor = 0;

                      return (
                        <g key={measure.measureNum}>
                          {/* Measure number on first bar of each system */}
                          {mIdx === 0 && (
                            <text
                              x={mStartX - 4}
                              y={staffTop - 16}
                              fontSize={9}
                              fill="var(--text-muted)"
                              fontFamily="ui-monospace, monospace"
                            >
                              {measure.measureNum}
                            </text>
                          )}

                          {/* Notes in Measure */}
                          {measure.items.map((item, iIdx) => {
                            const beats = item.note.beats || item.note.duration || 1;
                            const frac =
                              totalMBeats > 0
                                ? beatCursor / totalMBeats
                                : iIdx / noteCount;
                            beatCursor += beats;
                            const nx = mStartX + padLeft + frac * innerW;

                            const isActive = item.index === activeNoteIndex;
                            const parsed = parsePitchParts(item.transposedPitch);
                            const isHollow = beats >= 2;
                            const isWhole = beats >= 3.5;
                            const isEighth = beats < 0.99;
                            const isDotted =
                              Math.abs(beats - 1.5) < 0.05 ||
                              Math.abs(beats - 3) < 0.05 ||
                              Math.abs(beats - 0.75) < 0.05;

                            const noteColor = isActive
                              ? 'var(--accent-burgundy)'
                              : 'var(--text-primary)';

                            // Determine if accidental symbol needs to be drawn next to notehead
                            let drawnAcc = '';
                            if (parsed) {
                              const expected = keyAccByLetter[parsed.letter] || '';
                              if (parsed.accidental && parsed.accidental !== expected) {
                                drawnAcc = parsed.accidental === '#' ? '♯' : '♭';
                              } else if (!parsed.accidental && expected) {
                                drawnAcc = '♮';
                              }
                            }

                            const ny = parsed ? diatonicToY(parsed.diatonic, staffTop) : staffTop + 20;
                            const stemUp = parsed ? parsed.diatonic < 34 : true;

                            // Ledger lines below E4 (staffTop + 40) or above F5 (staffTop)
                            const ledgerYs: number[] = [];
                            if (parsed) {
                              if (ny >= staffTop + 50) {
                                for (let ly = staffTop + 50; ly <= ny; ly += 10) {
                                  ledgerYs.push(ly);
                                }
                              }
                              if (ny <= staffTop - 10) {
                                for (let ly = staffTop - 10; ly >= ny; ly -= 10) {
                                  ledgerYs.push(ly);
                                }
                              }
                            }

                            return (
                              <g
                                key={item.index}
                                onClick={() => onNoteClick(item.index, item.note)}
                                style={{ cursor: 'pointer' }}
                              >
                                {/* Click hit area */}
                                <rect
                                  x={nx - 12}
                                  y={staffTop - 26}
                                  width={24}
                                  height={102}
                                  fill="transparent"
                                />

                                {/* Active playback highlight halo */}
                                {isActive && (
                                  <rect
                                    x={nx - 11}
                                    y={staffTop - 24}
                                    width={22}
                                    height={98}
                                    rx={6}
                                    fill="var(--accent-gold-soft)"
                                    stroke="var(--accent-gold)"
                                    strokeWidth={1.2}
                                  />
                                )}

                                {/* Chord Symbol above staff */}
                                {showChords && item.transposedChord && (
                                  <text
                                    x={nx}
                                    y={staffTop - 13}
                                    textAnchor="middle"
                                    fontSize={11}
                                    fontWeight="700"
                                    fill={isActive ? 'var(--accent-burgundy)' : 'var(--accent-gold)'}
                                    fontFamily="ui-monospace, SFMono-Regular, monospace"
                                  >
                                    {item.transposedChord}
                                  </text>
                                )}

                                {/* Rest or Pitched Note */}
                                {!parsed ? (
                                  <text
                                    x={nx}
                                    y={staffTop + 27}
                                    textAnchor="middle"
                                    fontSize={20}
                                    fill={noteColor}
                                  >
                                    𝄽
                                  </text>
                                ) : (
                                  <>
                                    {/* Ledger lines */}
                                    {ledgerYs.map((ly) => (
                                      <line
                                        key={ly}
                                        x1={nx - 9}
                                        y1={ly}
                                        x2={nx + 9}
                                        y2={ly}
                                        stroke="var(--text-secondary)"
                                        strokeWidth={1.1}
                                      />
                                    ))}

                                    {/* Inline accidental */}
                                    {drawnAcc && (
                                      <text
                                        x={nx - 11}
                                        y={ny + 4}
                                        fontSize={12}
                                        fontWeight="700"
                                        fill={noteColor}
                                        fontFamily="Georgia, serif"
                                      >
                                        {drawnAcc}
                                      </text>
                                    )}

                                    {/* Notehead oval */}
                                    <ellipse
                                      cx={nx}
                                      cy={ny}
                                      rx={5.2}
                                      ry={3.8}
                                      transform={`rotate(-18 ${nx} ${ny})`}
                                      fill={isHollow ? 'var(--bg-surface)' : noteColor}
                                      stroke={noteColor}
                                      strokeWidth={isHollow ? 1.7 : 1}
                                    />

                                    {/* Augmentation dot */}
                                    {isDotted && (
                                      <circle
                                        cx={nx + 8.5}
                                        cy={ny % 10 === 0 ? ny - 2 : ny}
                                        r={1.7}
                                        fill={noteColor}
                                      />
                                    )}

                                    {/* Stem + Eighth Flag */}
                                    {!isWhole && (
                                      <>
                                        <line
                                          x1={stemUp ? nx + 4.8 : nx - 4.8}
                                          y1={ny}
                                          x2={stemUp ? nx + 4.8 : nx - 4.8}
                                          y2={stemUp ? ny - 26 : ny + 26}
                                          stroke={noteColor}
                                          strokeWidth={1.35}
                                        />
                                        {isEighth && (
                                          <path
                                            d={
                                              stemUp
                                                ? `M ${nx + 4.8} ${ny - 26} C ${nx + 12} ${ny - 21}, ${nx + 12} ${ny - 13}, ${nx + 7} ${ny - 9}`
                                                : `M ${nx - 4.8} ${ny + 26} C ${nx + 2} ${ny + 21}, ${nx + 2} ${ny + 13}, ${nx - 2} ${ny + 9}`
                                            }
                                            fill="none"
                                            stroke={noteColor}
                                            strokeWidth={1.6}
                                          />
                                        )}
                                      </>
                                    )}
                                  </>
                                )}

                                {/* Korean Lyric Syllable below staff */}
                                {item.note.lyric && (
                                  <text
                                    x={nx}
                                    y={staffTop + 69}
                                    textAnchor="middle"
                                    fontSize={10.5}
                                    fontWeight={isActive ? '700' : '500'}
                                    fill={isActive ? 'var(--accent-burgundy)' : 'var(--text-secondary)'}
                                    fontFamily="'Noto Sans KR', Inter, sans-serif"
                                  >
                                    {item.note.lyric}
                                  </text>
                                )}
                              </g>
                            );
                          })}

                          {/* Bar Line at end of measure */}
                          {isLastSystem && mIdx === sysMeasures.length - 1 ? (
                            <g>
                              <line
                                x1={mEndX - 4}
                                y1={staffTop}
                                x2={mEndX - 4}
                                y2={staffTop + 40}
                                stroke="var(--text-primary)"
                                strokeWidth={1.1}
                              />
                              <line
                                x1={mEndX}
                                y1={staffTop}
                                x2={mEndX}
                                y2={staffTop + 40}
                                stroke="var(--text-primary)"
                                strokeWidth={3}
                              />
                            </g>
                          ) : (
                            <line
                              x1={mEndX}
                              y1={staffTop}
                              x2={mEndX}
                              y2={staffTop + 40}
                              stroke="var(--border-strong)"
                              strokeWidth={1.2}
                            />
                          )}
                        </g>
                      );
                    })}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      )}

      {/* Lyrics & Chords View */}
      {(effectiveViewMode === 'lyrics' || effectiveViewMode === 'both') && (
        <div className="space-y-4">
          {/* Live karaoke-style phrase ribbon when playing in lyrics-only mode */}
          {hasMelody && effectiveViewMode === 'lyrics' && isPlaying && activeNoteIndex >= 0 && (
            <div className="rounded-lg border border-gold bg-gold-soft/70 px-3.5 py-2 flex items-center gap-2 overflow-x-auto text-xs">
              <span className="font-semibold text-burgundy whitespace-nowrap">
                {lang === 'ko' ? '재생 중:' : 'Now Singing:'}
              </span>
              <div className="flex items-center gap-1 flex-wrap">
                {hymn.melody
                  .slice(Math.max(0, activeNoteIndex - 6), Math.min(hymn.melody.length, activeNoteIndex + 10))
                  .map((mn, offset) => {
                    const realIdx = Math.max(0, activeNoteIndex - 6) + offset;
                    const active = realIdx === activeNoteIndex;
                    if (!mn.lyric) return null;
                    return (
                      <span
                        key={realIdx}
                        className={`px-1 rounded transition-colors ${
                          active
                            ? 'bg-burgundy text-white font-bold'
                            : 'text-ink-secondary'
                        }`}
                      >
                        {mn.lyric}
                      </span>
                    );
                  })}
              </div>
            </div>
          )}

          {/* Stanzas */}
          <div className="space-y-4">
            {hymn.verses.map((verse) => (
              <div
                key={verse.number}
                className="rounded-xl border border-border bg-surface p-4 sm:p-5 shadow-parchment"
              >
                <div className="flex items-start gap-3.5">
                  {/* Classic Hymnal Stanza Numeral */}
                  <div className="shrink-0 w-7 h-7 rounded-full bg-burgundy-soft border border-burgundy/30 flex items-center justify-center font-serif font-bold text-sm text-burgundy">
                    {verse.number}
                  </div>

                  <div className="flex-1 space-y-3">
                    {verse.linesKo.map((koLine, lineIdx) => {
                      const enLine = verse.linesEn?.[lineIdx];
                      const chordLine = verse.chords?.[lineIdx];
                      const transposedLine = chordLine
                        ? transposeChordLine(chordLine, transpose, preferFlat)
                        : null;

                      return (
                        <div key={lineIdx} className="space-y-1">
                          {showChords && transposedLine && (
                            <div className="font-mono text-xs font-semibold text-burgundy tracking-wide">
                              {transposedLine}
                            </div>
                          )}

                          {lyricLang === 'bilingual' ? (
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-1">
                              <p className="scripture-text text-base sm:text-[17px] leading-relaxed text-ink">
                                {koLine}
                              </p>
                              {enLine && (
                                <p className="scripture-text text-[15px] sm:text-base leading-relaxed text-ink-secondary italic">
                                  {enLine}
                                </p>
                              )}
                            </div>
                          ) : lyricLang === 'ko' ? (
                            <p className="scripture-text text-base sm:text-lg leading-relaxed text-ink">
                              {koLine}
                            </p>
                          ) : (
                            <p className="scripture-text text-base sm:text-lg leading-relaxed text-ink">
                              {enLine || koLine}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}

            {/* Chorus / Refrain */}
            {hymn.chorus && (
              <div
                className="rounded-xl border border-gold/60 border-l-4 bg-elevated/60 p-4 sm:p-5 shadow-parchment"
                style={{ borderLeftColor: 'var(--accent-gold)' }}
              >
                <div className="flex items-center gap-2 mb-2.5">
                  <span className="px-2 py-0.5 rounded bg-gold-soft text-burgundy font-semibold text-xs tracking-wide uppercase">
                    {lang === 'ko' ? '후렴 · Refrain' : 'Refrain · 후렴'}
                  </span>
                </div>

                <div className="space-y-3 pl-1">
                  {hymn.chorus.linesKo.map((koLine, lineIdx) => {
                    const enLine = hymn.chorus?.linesEn?.[lineIdx];
                    const chordLine = hymn.chorus?.chords?.[lineIdx];
                    const transposedLine = chordLine
                      ? transposeChordLine(chordLine, transpose, preferFlat)
                      : null;

                    return (
                      <div key={lineIdx} className="space-y-1">
                        {showChords && transposedLine && (
                          <div className="font-mono text-xs font-semibold text-burgundy tracking-wide">
                            {transposedLine}
                          </div>
                        )}
                        {lyricLang === 'bilingual' ? (
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-1">
                            <p className="scripture-text text-base sm:text-[17px] leading-relaxed font-medium text-ink">
                              {koLine}
                            </p>
                            {enLine && (
                              <p className="scripture-text text-[15px] sm:text-base leading-relaxed text-ink-secondary italic">
                                {enLine}
                              </p>
                            )}
                          </div>
                        ) : lyricLang === 'ko' ? (
                          <p className="scripture-text text-base sm:text-lg leading-relaxed font-medium text-ink">
                            {koLine}
                          </p>
                        ) : (
                          <p className="scripture-text text-base sm:text-lg leading-relaxed font-medium text-ink">
                            {enLine || koLine}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
