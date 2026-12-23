import React, { useMemo, useState } from 'react';
import { Music, AlignLeft, Columns2, Eye, EyeOff, Languages, Palette } from 'lucide-react';
import type { Hymn, UiLanguage } from '../../../shared/types';
import { t } from '../../lib/i18n';
import {
  isRestPitch,
  shouldUseFlatsForKey,
  transposeChord,
  transposeKeySignature,
} from '../../lib/hymnAudio';
import {
  type SatbNote,
  type SatbVoice,
  type SatbVoiceMix,
  DEFAULT_SATB_MIX,
  buildSatbScore,
} from '../../lib/satbVoicing';

export interface SheetNotationViewProps {
  hymn: Hymn;
  lang: UiLanguage;
  transpose: number;
  activeNoteIndex: number;
  isPlaying: boolean;
  voiceMix?: SatbVoiceMix;
  soloVoice?: SatbVoice | null;
  onSatbNoteClick: (noteIndex: number, note: SatbNote) => void;
  onToggleVoice?: (voice: SatbVoice) => void;
}

type SheetViewMode = 'both' | 'lyrics' | 'staff';
type LyricLangMode = 'bilingual' | 'ko' | 'en';

interface StaffSatbItem {
  index: number;
  note: SatbNote;
}

interface MeasureChunk {
  measureNum: number;
  items: StaffSatbItem[];
}

export const SATB_VOICE_COLORS: Record<SatbVoice, string> = {
  soprano: '#8C232C', // Burgundy
  alto: '#B47218',    // Warm Amber / Gold
  tenor: '#0F766E',   // Deep Teal
  bass: '#3730A3',    // Royal Indigo
};

const LETTER_INDEX: Record<string, number> = {
  C: 0,
  D: 1,
  E: 2,
  F: 3,
  G: 4,
  A: 5,
  B: 6,
};

interface KeyAccSpec {
  type: '#' | 'b';
  treblePitches: string[];
  bassPitches: string[];
}

const KEY_ACCIDENTALS: Record<string, KeyAccSpec> = {
  C: { type: '#', treblePitches: [], bassPitches: [] },
  G: { type: '#', treblePitches: ['F5'], bassPitches: ['F3'] },
  D: { type: '#', treblePitches: ['F5', 'C5'], bassPitches: ['F3', 'C3'] },
  A: { type: '#', treblePitches: ['F5', 'C5', 'G5'], bassPitches: ['F3', 'C3', 'G3'] },
  E: { type: '#', treblePitches: ['F5', 'C5', 'G5', 'D5'], bassPitches: ['F3', 'C3', 'G3', 'D3'] },
  B: { type: '#', treblePitches: ['F5', 'C5', 'G5', 'D5', 'A4'], bassPitches: ['F3', 'C3', 'G3', 'D3', 'A2'] },
  'F#': { type: '#', treblePitches: ['F5', 'C5', 'G5', 'D5', 'A4', 'E5'], bassPitches: ['F3', 'C3', 'G3', 'D3', 'A2', 'E3'] },
  F: { type: 'b', treblePitches: ['B4'], bassPitches: ['B2'] },
  Bb: { type: 'b', treblePitches: ['B4', 'E5'], bassPitches: ['B2', 'E3'] },
  Eb: { type: 'b', treblePitches: ['B4', 'E5', 'A4'], bassPitches: ['B2', 'E3', 'A2'] },
  Ab: { type: 'b', treblePitches: ['B4', 'E5', 'A4', 'D5'], bassPitches: ['B2', 'E3', 'A2', 'D3'] },
  Db: { type: 'b', treblePitches: ['B4', 'E5', 'A4', 'D5', 'G4'], bassPitches: ['B2', 'E3', 'A2', 'D3', 'G2'] },
  Gb: { type: 'b', treblePitches: ['B4', 'E5', 'A4', 'D5', 'G4', 'C5'], bassPitches: ['B2', 'E3', 'A2', 'D3', 'G2', 'C3'] },
};

interface ParsedPitch {
  letter: string;
  accidental: string;
  octave: number;
  diatonic: number;
}

function parsePitchParts(pitch: string): ParsedPitch | null {
  if (isRestPitch(pitch)) return null;
  const m = pitch.trim().match(/^([A-G])([#b]?)(-?\d)$/);
  if (!m) return null;
  const letter = m[1];
  const accidental = m[2] || '';
  const octave = parseInt(m[3], 10);
  const diatonic = octave * 7 + (LETTER_INDEX[letter] ?? 0);
  return { letter, accidental, octave, diatonic };
}

// Treble clef: E4 (diatonic 30) sits on bottom line (staffTop + 40)
function trebleDiatonicToY(diatonic: number, staffTop: number): number {
  return staffTop + 40 - (diatonic - 30) * 5;
}

// Bass clef: G2 (diatonic 18) sits on bottom line (staffTop + 40), F3 (24) on 4th line (+10), A3 (26) on top line (+0)
function bassDiatonicToY(diatonic: number, staffTop: number): number {
  return staffTop + 40 - (diatonic - 18) * 5;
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
  if (den === 8) return Math.max(2, num / 2);
  return Math.max(2, num || 4);
}

function computeLedgerLines(ny: number, staffTop: number): number[] {
  const ys: number[] = [];
  if (ny >= staffTop + 50) {
    for (let ly = staffTop + 50; ly <= ny; ly += 10) {
      ys.push(ly);
    }
  }
  if (ny <= staffTop - 10) {
    for (let ly = staffTop - 10; ly >= ny; ly -= 10) {
      ys.push(ly);
    }
  }
  return ys;
}

function getCourtesyAccidental(parsed: ParsedPitch, keyAccByLetter: Record<string, string>): string {
  const expected = keyAccByLetter[parsed.letter] || '';
  if (parsed.accidental && parsed.accidental !== expected) {
    return parsed.accidental === '#' ? '♯' : '♭';
  }
  if (!parsed.accidental && expected) {
    return '♮';
  }
  return '';
}

export const SheetNotationView: React.FC<SheetNotationViewProps> = ({
  hymn,
  lang,
  transpose,
  activeNoteIndex,
  isPlaying,
  voiceMix = DEFAULT_SATB_MIX,
  soloVoice = null,
  onSatbNoteClick,
  onToggleVoice,
}) => {
  const [viewMode, setViewMode] = useState<SheetViewMode>('both');
  const [lyricLang, setLyricLang] = useState<LyricLangMode>('bilingual');
  const [showChords, setShowChords] = useState<boolean>(true);
  const [colorCoded, setColorCoded] = useState<boolean>(true);

  // Full 4-part SATB score (transposed live by semitones)
  const satbScore = useMemo(() => buildSatbScore(hymn, transpose), [hymn, transpose]);

  const hasMelody = satbScore.length > 0;
  const hasLyrics = hymn.verses.length > 0 || Boolean(hymn.chorus);
  const effectiveViewMode: SheetViewMode = !hasMelody
    ? 'lyrics'
    : !hasLyrics
      ? 'staff'
      : viewMode;

  const preferFlat = shouldUseFlatsForKey(hymn.keySignature, transpose);
  const transposedKeySig = transposeKeySignature(hymn.keySignature, transpose);
  const keyRoot = getKeyRoot(transposedKeySig);
  const keyAccInfo = KEY_ACCIDENTALS[keyRoot] ?? KEY_ACCIDENTALS.C;

  const keyAccByLetter = useMemo(() => {
    const map: Record<string, string> = {};
    for (const p of keyAccInfo.treblePitches) {
      map[p[0]] = keyAccInfo.type;
    }
    return map;
  }, [keyAccInfo]);

  // Group 4-part SATB chords into measures & 4-measure Grand Staff systems
  const systems = useMemo(() => {
    const bpmMeasure = getBeatsPerMeasure(hymn.timeSignature);
    const measures: MeasureChunk[] = [];
    let currentItems: StaffSatbItem[] = [];
    let accBeats = 0;
    let measureNum = 1;

    satbScore.forEach((note, index) => {
      const beats = note.beats || 1;
      const item: StaffSatbItem = { index, note };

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
  }, [satbScore, hymn.timeSignature]);

  // Grand Staff SVG Layout Metrics
  const SVG_WIDTH = 840;
  const TREBLE_TO_BASS_GAP = 96; // trebleTop -> bassTop (56px clear space between staves)
  const SYSTEM_HEIGHT = 216;
  const TOP_PADDING = 18;
  const totalSvgHeight = Math.max(220, TOP_PADDING + systems.length * SYSTEM_HEIGHT + 12);
  const [timeNum, timeDen] = hymn.timeSignature.split('/');

  const getVoiceColor = (voice: SatbVoice, isActive: boolean): string => {
    if (colorCoded) return SATB_VOICE_COLORS[voice];
    return isActive ? 'var(--accent-burgundy)' : 'var(--text-primary)';
  };

  const getVoiceOpacity = (voice: SatbVoice): number => {
    if (!voiceMix[voice]) return 0.2;
    if (soloVoice !== null && soloVoice !== voice) return 0.35;
    return 1;
  };

  const renderVoiceNote = (
    voice: SatbVoice,
    parsed: ParsedPitch,
    nx: number,
    ny: number,
    staffTop: number,
    beats: number,
    stemUp: boolean,
    isActive: boolean,
    dxOffset = 0
  ) => {
    const isHollow = beats >= 2;
    const isWhole = beats >= 3.5;
    const isEighth = beats < 0.99;
    const isDotted =
      Math.abs(beats - 1.5) < 0.05 ||
      Math.abs(beats - 3) < 0.05 ||
      Math.abs(beats - 0.75) < 0.05;

    const cx = nx + dxOffset;
    const color = getVoiceColor(voice, isActive);
    const opacity = getVoiceOpacity(voice);
    const ledgerYs = computeLedgerLines(ny, staffTop);
    const acc = getCourtesyAccidental(parsed, keyAccByLetter);
    const stemLen = 25;
    const stemX = stemUp ? cx + 4.6 : cx - 4.6;
    const strokeW = soloVoice === voice ? 1.8 : 1.35;

    return (
      <g key={voice} opacity={opacity}>
        {/* Ledger lines */}
        {ledgerYs.map((ly) => (
          <line
            key={ly}
            x1={cx - 8.5}
            y1={ly}
            x2={cx + 8.5}
            y2={ly}
            stroke="var(--text-secondary)"
            strokeWidth={1.1}
          />
        ))}

        {/* Inline courtesy accidental */}
        {acc && (
          <text
            x={cx - 11.5}
            y={ny + 3.8}
            fontSize={11.5}
            fontWeight="700"
            fill={color}
            fontFamily="Georgia, serif"
          >
            {acc}
          </text>
        )}

        {/* Notehead oval */}
        <ellipse
          cx={cx}
          cy={ny}
          rx={5.0}
          ry={3.6}
          transform={`rotate(-18 ${cx} ${ny})`}
          fill={isHollow ? 'var(--bg-surface)' : color}
          stroke={color}
          strokeWidth={isHollow ? 1.75 : 1}
        />

        {/* Augmentation dot */}
        {isDotted && (
          <circle
            cx={cx + 8.2}
            cy={ny % 10 === 0 ? ny - 2 : ny}
            r={1.6}
            fill={color}
          />
        )}

        {/* Stem + Eighth Flag */}
        {!isWhole && (
          <>
            <line
              x1={stemX}
              y1={ny}
              x2={stemX}
              y2={stemUp ? ny - stemLen : ny + stemLen}
              stroke={color}
              strokeWidth={strokeW}
            />
            {isEighth && (
              <path
                d={
                  stemUp
                    ? `M ${stemX} ${ny - stemLen} C ${stemX + 7} ${ny - stemLen + 5}, ${stemX + 7} ${ny - stemLen + 12}, ${stemX + 2.5} ${ny - stemLen + 16}`
                    : `M ${stemX} ${ny + stemLen} C ${stemX + 6.5} ${ny + stemLen - 5}, ${stemX + 6.5} ${ny + stemLen - 12}, ${stemX + 2} ${ny + stemLen - 16}`
                }
                fill="none"
                stroke={color}
                strokeWidth={1.55}
              />
            )}
          </>
        )}
      </g>
    );
  };

  const legendItems: Array<{ id: SatbVoice; labelEn: string; labelKo: string; short: string }> = [
    { id: 'soprano', labelEn: 'Soprano', labelKo: '소프라노', short: 'S' },
    { id: 'alto', labelEn: 'Alto', labelKo: '알토', short: 'A' },
    { id: 'tenor', labelEn: 'Tenor', labelKo: '테너', short: 'T' },
    { id: 'bass', labelEn: 'Bass', labelKo: '베이스', short: 'B' },
  ];

  return (
    <div className="space-y-4">
      {/* View Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-border">
        {/* View Mode Tabs */}
        {hasMelody && hasLyrics ? (
          <div className="inline-flex flex-wrap items-center rounded-lg border border-border bg-elevated p-0.5 text-xs">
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
              <span>{lang === 'ko' ? '4성부 악보 + 가사' : '4-Part SATB + Lyrics'}</span>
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
              <span>{lang === 'ko' ? '4성부 악보' : '4-Part Sheet Music'}</span>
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
          </div>
        ) : hasMelody ? (
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-burgundy">
            <Music size={14} />
            <span>
              {lang === 'ko'
                ? '4성부 큰보표 악보 (소프라노·알토·테너·베이스)'
                : '4-Part SATB Grand Staff (Soprano · Alto · Tenor · Bass)'}
            </span>
          </div>
        ) : (
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-burgundy">
            <AlignLeft size={14} />
            <span>{lang === 'ko' ? '가사 및 코드' : 'Lyrics & Chords'}</span>
          </div>
        )}

        {/* Right Controls: Language, SATB Color Toggle, Chords */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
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

          {hasMelody && effectiveViewMode !== 'lyrics' && (
            <button
              type="button"
              onClick={() => setColorCoded((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border font-medium transition-colors ${
                colorCoded
                  ? 'border-burgundy/40 bg-burgundy-soft text-burgundy'
                  : 'border-border bg-surface text-ink-muted hover:text-ink'
              }`}
              title={lang === 'ko' ? '4성부 색상 구분 / 클래식 흑백 전환' : 'Toggle SATB color coding vs classic ink'}
            >
              <Palette size={13} />
              <span>
                {colorCoded
                  ? lang === 'ko'
                    ? '4성부 색상'
                    : 'SATB Colors'
                  : lang === 'ko'
                    ? '클래식 흑백'
                    : 'Classic Ink'}
              </span>
            </button>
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

      {/* SVG 4-Part SATB Grand Staff (큰보표: Treble 𝄞 + Bass 𝄢) */}
      {hasMelody && (effectiveViewMode === 'staff' || effectiveViewMode === 'both') && (
        <div className="rounded-xl border border-border bg-surface p-3 sm:p-4 shadow-parchment space-y-2.5">
          {/* Staff Header + Interactive SATB Voice Legend */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <Music size={14} className="text-burgundy" />
              <span className="font-semibold text-ink">
                {lang === 'ko' ? '4성부 큰보표 악보 (SATB)' : '4-Part Choral Grand Staff (SATB)'}
              </span>
              <span className="px-1.5 py-0.5 rounded bg-elevated font-mono text-[11px] text-ink-secondary">
                {transposedKeySig} · {hymn.timeSignature} · ♩={hymn.tempo}
              </span>
            </div>

            {/* Interactive SATB Color Legend */}
            <div className="flex flex-wrap items-center gap-1.5">
              {legendItems.map((item) => {
                const enabled = voiceMix[item.id];
                const isSolo = soloVoice === item.id;
                const dotColor = colorCoded ? SATB_VOICE_COLORS[item.id] : 'var(--text-primary)';
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onToggleVoice?.(item.id)}
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] font-medium transition-opacity ${
                      isSolo
                        ? 'border-gold bg-gold-soft text-ink font-bold'
                        : 'border-border bg-elevated/70 text-ink-secondary hover:bg-subtle'
                    }`}
                    style={{ opacity: enabled ? 1 : 0.45 }}
                    title={
                      lang === 'ko'
                        ? `${item.labelKo} 파트 켜기/끄기`
                        : `Toggle ${item.labelEn} voice`
                    }
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: dotColor }}
                    />
                    <span>
                      {lang === 'ko' ? `${item.short} ${item.labelKo}` : item.labelEn}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="overflow-x-auto">
            <svg
              viewBox={`0 0 ${SVG_WIDTH} ${totalSvgHeight}`}
              className="w-full min-w-[600px] h-auto select-none"
              role="img"
              aria-label={`${hymn.titleEn} 4-part SATB grand staff musical notation`}
            >
              {systems.map((sysMeasures, sysIdx) => {
                const trebleTop = TOP_PADDING + sysIdx * SYSTEM_HEIGHT + 28;
                const bassTop = trebleTop + TREBLE_TO_BASS_GAP;
                const grandBottom = bassTop + 40;
                const grandMid = (trebleTop + grandBottom) / 2;

                const leftMargin = 20;
                const rightEdge = SVG_WIDTH - 14;

                const accWidth = keyAccInfo.treblePitches.length * 9;
                const timeSigWidth = sysIdx === 0 ? 24 : 0;
                const contentStartX = leftMargin + 40 + accWidth + timeSigWidth + 8;
                const usableWidth = rightEdge - contentStartX;
                const measureWidth = usableWidth / sysMeasures.length;
                const isLastSystem = sysIdx === systems.length - 1;

                return (
                  <g key={sysIdx}>
                    {/* Grand Staff Curly Brace { */}
                    <path
                      d={`M ${leftMargin - 3} ${trebleTop} C ${leftMargin - 13} ${trebleTop + 14}, ${leftMargin - 6} ${grandMid - 14}, ${leftMargin - 14} ${grandMid} C ${leftMargin - 6} ${grandMid + 14}, ${leftMargin - 13} ${grandBottom - 14}, ${leftMargin - 3} ${grandBottom}`}
                      fill="none"
                      stroke="var(--text-primary)"
                      strokeWidth={1.8}
                      strokeLinecap="round"
                    />

                    {/* Shared Left Grand Staff Vertical Bar */}
                    <line
                      x1={leftMargin}
                      y1={trebleTop}
                      x2={leftMargin}
                      y2={grandBottom}
                      stroke="var(--text-secondary)"
                      strokeWidth={1.7}
                    />

                    {/* 5 Treble Staff Lines (Soprano + Alto) */}
                    {[0, 1, 2, 3, 4].map((lineIdx) => (
                      <line
                        key={`t-${lineIdx}`}
                        x1={leftMargin}
                        y1={trebleTop + lineIdx * 10}
                        x2={rightEdge}
                        y2={trebleTop + lineIdx * 10}
                        stroke="var(--border-strong)"
                        strokeWidth={1}
                      />
                    ))}

                    {/* 5 Bass Staff Lines (Tenor + Bass) */}
                    {[0, 1, 2, 3, 4].map((lineIdx) => (
                      <line
                        key={`b-${lineIdx}`}
                        x1={leftMargin}
                        y1={bassTop + lineIdx * 10}
                        x2={rightEdge}
                        y2={bassTop + lineIdx * 10}
                        stroke="var(--border-strong)"
                        strokeWidth={1}
                      />
                    ))}

                    {/* Treble Clef 𝄞 */}
                    <text
                      x={leftMargin + 4}
                      y={trebleTop + 37}
                      fontSize={44}
                      fill="var(--text-primary)"
                      fontFamily="Georgia, 'Times New Roman', serif"
                    >
                      𝄞
                    </text>

                    {/* Vector Bass Clef (F-Clef centered on F3 = bassTop + 10) — zero font fallback issues! */}
                    <g fill="var(--text-primary)" stroke="var(--text-primary)">
                      <circle cx={leftMargin + 13} cy={bassTop + 11} r={3.4} stroke="none" />
                      <path
                        d={`M ${leftMargin + 11.5} ${bassTop + 10} C ${leftMargin + 12} ${bassTop + 1}, ${leftMargin + 26} ${bassTop + 1}, ${leftMargin + 26} ${bassTop + 12.5} C ${leftMargin + 26} ${bassTop + 23}, ${leftMargin + 17} ${bassTop + 31}, ${leftMargin + 9} ${bassTop + 36}`}
                        fill="none"
                        strokeWidth={2.7}
                        strokeLinecap="round"
                      />
                      <circle cx={leftMargin + 31.5} cy={bassTop + 5.5} r={1.85} stroke="none" />
                      <circle cx={leftMargin + 31.5} cy={bassTop + 15.5} r={1.85} stroke="none" />
                    </g>

                    {/* Key Signature Accidentals — Treble Staff */}
                    {keyAccInfo.treblePitches.map((p, aIdx) => {
                      const parsed = parsePitchParts(p);
                      if (!parsed) return null;
                      const ay = trebleDiatonicToY(parsed.diatonic, trebleTop);
                      return (
                        <text
                          key={`kt-${aIdx}`}
                          x={leftMargin + 36 + aIdx * 9}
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

                    {/* Key Signature Accidentals — Bass Staff */}
                    {keyAccInfo.bassPitches.map((p, aIdx) => {
                      const parsed = parsePitchParts(p);
                      if (!parsed) return null;
                      const ay = bassDiatonicToY(parsed.diatonic, bassTop);
                      return (
                        <text
                          key={`kb-${aIdx}`}
                          x={leftMargin + 36 + aIdx * 9}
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

                    {/* Time Signatures on BOTH Staves (first system only) */}
                    {sysIdx === 0 && (
                      <g fill="var(--text-primary)" fontFamily="Georgia, serif" fontWeight="700" textAnchor="middle">
                        <text x={leftMargin + 48 + accWidth} y={trebleTop + 17} fontSize={17}>
                          {timeNum || '4'}
                        </text>
                        <text x={leftMargin + 48 + accWidth} y={trebleTop + 36} fontSize={17}>
                          {timeDen || '4'}
                        </text>
                        <text x={leftMargin + 48 + accWidth} y={bassTop + 17} fontSize={17}>
                          {timeNum || '4'}
                        </text>
                        <text x={leftMargin + 48 + accWidth} y={bassTop + 36} fontSize={17}>
                          {timeDen || '4'}
                        </text>
                      </g>
                    )}

                    {/* Measures & 4-Part SATB Chord Columns */}
                    {sysMeasures.map((measure, mIdx) => {
                      const mStartX = contentStartX + mIdx * measureWidth;
                      const mEndX = mStartX + measureWidth;
                      const padLeft = 14;
                      const padRight = 12;
                      const innerW = Math.max(20, measureWidth - padLeft - padRight);
                      const totalMBeats = measure.items.reduce(
                        (s, it) => s + (it.note.beats || 1),
                        0
                      );
                      let beatCursor = 0;

                      return (
                        <g key={measure.measureNum}>
                          {/* Measure number on first bar of each system */}
                          {mIdx === 0 && (
                            <text
                              x={mStartX - 6}
                              y={trebleTop - 13}
                              fontSize={9.5}
                              fill="var(--text-muted)"
                              fontFamily="ui-monospace, monospace"
                            >
                              {measure.measureNum}
                            </text>
                          )}

                          {measure.items.map((item, iIdx) => {
                            const beats = item.note.beats || 1;
                            const frac =
                              totalMBeats > 0
                                ? beatCursor / totalMBeats
                                : iIdx / Math.max(1, measure.items.length);
                            beatCursor += beats;
                            const nx = mStartX + padLeft + frac * innerW;
                            const isActive = item.index === activeNoteIndex;

                            const sParsed = parsePitchParts(item.note.soprano);
                            const aParsed = parsePitchParts(item.note.alto);
                            const tParsed = parsePitchParts(item.note.tenor);
                            const bParsed = parsePitchParts(item.note.bass);

                            const isRest = !sParsed;

                            // Second-interval & unison collision offsets
                            const altoOffset =
                              sParsed && aParsed && Math.abs(sParsed.diatonic - aParsed.diatonic) <= 1
                                ? 9
                                : 0;
                            const bassOffset =
                              tParsed && bParsed && Math.abs(tParsed.diatonic - bParsed.diatonic) <= 1
                                ? 9
                                : 0;

                            return (
                              <g
                                key={item.index}
                                onClick={() => onSatbNoteClick(item.index, item.note)}
                                style={{ cursor: 'pointer' }}
                              >
                                {/* Full-height click target spanning Treble + Bass */}
                                <rect
                                  x={nx - 12}
                                  y={trebleTop - 24}
                                  width={26}
                                  height={grandBottom - trebleTop + 62}
                                  fill="transparent"
                                />

                                {/* Active playback highlight beam across Grand Staff */}
                                {isActive && (
                                  <rect
                                    x={nx - 11}
                                    y={trebleTop - 22}
                                    width={24 + Math.max(altoOffset, bassOffset) * 0.5}
                                    height={grandBottom - trebleTop + 56}
                                    rx={6}
                                    fill="var(--accent-gold-soft)"
                                    stroke="var(--accent-gold)"
                                    strokeWidth={1.2}
                                  />
                                )}

                                {/* Chord Symbol above Treble Staff */}
                                {showChords && item.note.chord && (
                                  <text
                                    x={nx}
                                    y={trebleTop - 12}
                                    textAnchor="middle"
                                    fontSize={11}
                                    fontWeight="700"
                                    fill={isActive ? 'var(--accent-burgundy)' : 'var(--accent-gold)'}
                                    fontFamily="ui-monospace, SFMono-Regular, monospace"
                                  >
                                    {item.note.chord}
                                  </text>
                                )}

                                {isRest ? (
                                  <>
                                    <text
                                      x={nx}
                                      y={trebleTop + 27}
                                      textAnchor="middle"
                                      fontSize={20}
                                      fill="var(--text-secondary)"
                                    >
                                      𝄽
                                    </text>
                                    <text
                                      x={nx}
                                      y={bassTop + 27}
                                      textAnchor="middle"
                                      fontSize={20}
                                      fill="var(--text-secondary)"
                                    >
                                      𝄽
                                    </text>
                                  </>
                                ) : (
                                  <>
                                    {/* Treble Staff: Soprano (Stem UP) & Alto (Stem DOWN) */}
                                    {sParsed &&
                                      renderVoiceNote(
                                        'soprano',
                                        sParsed,
                                        nx,
                                        trebleDiatonicToY(sParsed.diatonic, trebleTop),
                                        trebleTop,
                                        beats,
                                        true,
                                        isActive,
                                        0
                                      )}
                                    {aParsed &&
                                      renderVoiceNote(
                                        'alto',
                                        aParsed,
                                        nx,
                                        trebleDiatonicToY(aParsed.diatonic, trebleTop),
                                        trebleTop,
                                        beats,
                                        false,
                                        isActive,
                                        altoOffset
                                      )}

                                    {/* Bass Staff: Tenor (Stem UP) & Bass (Stem DOWN) */}
                                    {tParsed &&
                                      renderVoiceNote(
                                        'tenor',
                                        tParsed,
                                        nx,
                                        bassDiatonicToY(tParsed.diatonic, bassTop),
                                        bassTop,
                                        beats,
                                        true,
                                        isActive,
                                        0
                                      )}
                                    {bParsed &&
                                      renderVoiceNote(
                                        'bass',
                                        bParsed,
                                        nx,
                                        bassDiatonicToY(bParsed.diatonic, bassTop),
                                        bassTop,
                                        beats,
                                        false,
                                        isActive,
                                        bassOffset
                                      )}
                                  </>
                                )}

                                {/* Korean Lyric Syllable cleanly below the Bass Staff */}
                                {item.note.lyric && (
                                  <text
                                    x={nx}
                                    y={grandBottom + 24}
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

                          {/* Shared Grand Staff Bar Line connecting Treble & Bass */}
                          {isLastSystem && mIdx === sysMeasures.length - 1 ? (
                            <g>
                              <line
                                x1={mEndX - 4.5}
                                y1={trebleTop}
                                x2={mEndX - 4.5}
                                y2={grandBottom}
                                stroke="var(--text-primary)"
                                strokeWidth={1.1}
                              />
                              <line
                                x1={mEndX}
                                y1={trebleTop}
                                x2={mEndX}
                                y2={grandBottom}
                                stroke="var(--text-primary)"
                                strokeWidth={3}
                              />
                            </g>
                          ) : (
                            <line
                              x1={mEndX}
                              y1={trebleTop}
                              x2={mEndX}
                              y2={grandBottom}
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
      {hasLyrics && (effectiveViewMode === 'lyrics' || effectiveViewMode === 'both') && (
        <div className="space-y-4">
          {hasMelody && effectiveViewMode === 'lyrics' && isPlaying && activeNoteIndex >= 0 && (
            <div className="rounded-lg border border-gold bg-gold-soft/70 px-3.5 py-2 flex items-center gap-2 overflow-x-auto text-xs">
              <span className="font-semibold text-burgundy whitespace-nowrap">
                {lang === 'ko' ? '재생 중:' : 'Now Singing:'}
              </span>
              <div className="flex items-center gap-1 flex-wrap">
                {satbScore
                  .slice(Math.max(0, activeNoteIndex - 6), Math.min(satbScore.length, activeNoteIndex + 10))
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
