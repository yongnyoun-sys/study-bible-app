import React, { useMemo, useState } from 'react';
import {
  Music,
  AlignLeft,
  Columns2,
  Eye,
  EyeOff,
  Languages,
  Palette,
  Maximize2,
  Minimize2,
} from 'lucide-react';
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
  categoryLabelKo?: string;
  categoryLabelEn?: string;
  subsectionLabelKo?: string;
  subsectionLabelEn?: string;
  openBookMode?: boolean;
  onToggleOpenBook?: () => void;
  onNavigateToVerse?: (bookId: number, chapter: number, verse?: number) => void;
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

function trebleDiatonicToY(diatonic: number, staffTop: number): number {
  return staffTop + 40 - (diatonic - 30) * 5;
}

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

function getFormalExpression(tempo: number, categoryId: string, lang: UiLanguage): string {
  if (tempo <= 82) {
    return lang === 'ko' ? '경건하고 느리게 · Largo' : 'Reverently · Andante lento';
  }
  if (tempo <= 92) {
    return lang === 'ko' ? '온화하고 경건하게 · Andante' : 'Calmly and reverently · Andante';
  }
  if (categoryId === 'worship' || categoryId === 'father' || tempo >= 104) {
    return lang === 'ko' ? '장엄하고 힘차게 · Maestoso' : 'With majesty · Maestoso';
  }
  return lang === 'ko' ? '밝고 은혜롭게 · Moderato' : 'With grace · Moderato';
}

/**
 * Pure-vector classical Treble Clef (G-clef) anchored accurately on the G4 line (staffTop + 30).
 */
const VectorTrebleClef: React.FC<{ x: number; staffTop: number }> = ({ x, staffTop }) => {
  const cx = x + 11;
  const t0 = staffTop;
  return (
    <g fill="none" stroke="var(--text-primary)" strokeLinecap="round" strokeLinejoin="round">
      {/* Main sweeping G-clef spiral + upper loop + vertical spine */}
      <path
        d={[
          `M ${cx + 0.5} ${t0 + 31.5}`,
          `C ${cx - 3.5} ${t0 + 28.5}, ${cx - 1.5} ${t0 + 22.5}, ${cx + 2.5} ${t0 + 22.5}`,
          `C ${cx + 7.2} ${t0 + 22.5}, ${cx + 8.6} ${t0 + 29}, ${cx + 6.4} ${t0 + 34.5}`,
          `C ${cx + 4} ${t0 + 40}, ${cx - 3.2} ${t0 + 40.8}, ${cx - 6.8} ${t0 + 35.8}`,
          `C ${cx - 10.2} ${t0 + 31}, ${cx - 8.5} ${t0 + 22}, ${cx - 1.8} ${t0 + 15.5}`,
          `C ${cx + 4.8} ${t0 + 9.2}, ${cx + 7} ${t0 + 1}, ${cx + 5.6} ${t0 - 6.5}`,
          `C ${cx + 4.6} ${t0 - 11.8}, ${cx + 0.8} ${t0 - 13.5}, ${cx - 0.8} ${t0 - 8.2}`,
          `C ${cx - 2.4} ${t0 - 2.5}, ${cx - 1.2} ${t0 + 10}, ${cx + 0.4} ${t0 + 24}`,
          `L ${cx + 1.8} ${t0 + 46.5}`,
          `C ${cx + 2} ${t0 + 51.5}, ${cx - 2.5} ${t0 + 53.2}, ${cx - 5.2} ${t0 + 50.6}`,
        ].join(' ')}
        strokeWidth={2.05}
      />
      {/* Classical teardrop finial dot at bottom of spine */}
      <circle cx={cx - 4.8} cy={t0 + 49.4} r={2.25} fill="var(--text-primary)" stroke="none" />
    </g>
  );
};

/**
 * Pure-vector classical Bass Clef (F-clef) anchored accurately on the F3 line (staffTop + 10).
 */
const VectorBassClef: React.FC<{ x: number; staffTop: number }> = ({ x, staffTop }) => {
  const b0 = staffTop;
  return (
    <g fill="var(--text-primary)" stroke="var(--text-primary)">
      {/* Solid anchor bulb on F3 line */}
      <circle cx={x + 5.5} cy={b0 + 10.5} r={3.5} stroke="none" />
      {/* Sweeping F-clef arch tapering downward */}
      <path
        d={`M ${x + 4.2} ${b0 + 9.5} C ${x + 4.8} ${b0 + 0.5}, ${x + 19.5} ${b0 + 0.5}, ${x + 19.5} ${b0 + 12.2} C ${x + 19.5} ${b0 + 23.2}, ${x + 10.5} ${b0 + 31.5}, ${x + 2} ${b0 + 36.5}`}
        fill="none"
        strokeWidth={2.75}
        strokeLinecap="round"
      />
      {/* Two engraved dots straddling the F3 line */}
      <circle cx={x + 24.5} cy={b0 + 5} r={1.85} stroke="none" />
      <circle cx={x + 24.5} cy={b0 + 15} r={1.85} stroke="none" />
    </g>
  );
};

/**
 * Authentic double-curved tapered musical accolade brace `{` connecting Treble & Bass staves.
 */
const VectorGrandBrace: React.FC<{ x: number; topY: number; bottomY: number }> = ({
  x,
  topY,
  bottomY,
}) => {
  const midY = (topY + bottomY) / 2;
  const h = bottomY - topY;
  const d = [
    `M ${x} ${topY}`,
    `C ${x - 10.5} ${topY + h * 0.08}, ${x - 4.5} ${midY - h * 0.14}, ${x - 12.5} ${midY}`,
    `C ${x - 4.5} ${midY + h * 0.14}, ${x - 10.5} ${bottomY - h * 0.08}, ${x} ${bottomY}`,
    `C ${x - 7.5} ${bottomY - h * 0.08}, ${x - 1.5} ${midY + h * 0.14}, ${x - 9.2} ${midY}`,
    `C ${x - 1.5} ${midY - h * 0.14}, ${x - 7.5} ${topY + h * 0.08}, ${x} ${topY}`,
    'Z',
  ].join(' ');
  return <path d={d} fill="var(--text-primary)" />;
};

export const SheetNotationView: React.FC<SheetNotationViewProps> = ({
  hymn,
  lang,
  transpose,
  activeNoteIndex,
  isPlaying,
  voiceMix = DEFAULT_SATB_MIX,
  soloVoice = null,
  categoryLabelKo,
  categoryLabelEn,
  subsectionLabelKo,
  subsectionLabelEn,
  openBookMode = false,
  onToggleOpenBook,
  onNavigateToVerse,
  onSatbNoteClick,
  onToggleVoice,
}) => {
  const [viewMode, setViewMode] = useState<SheetViewMode>('both');
  const [lyricLang, setLyricLang] = useState<LyricLangMode>('bilingual');
  const [showChords, setShowChords] = useState<boolean>(false); // Classic 새찬송가 defaults clean; chords toggleable anytime!
  const [colorCoded, setColorCoded] = useState<boolean>(false); // Default to Formal Engraved Classic Ink!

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

  // Grand Staff SVG Layout Metrics with generous interlinear lyric corridor BETWEEN Treble & Bass staves
  const SVG_WIDTH = 840;
  const TREBLE_TO_BASS_GAP = 122; // trebleTop+40 -> bassTop = 82px clean air for interlinear Korean lyrics!
  const SYSTEM_HEIGHT = 212;
  const TOP_PADDING = 18;
  const totalSvgHeight = Math.max(220, TOP_PADDING + systems.length * SYSTEM_HEIGHT + 8);
  const [timeNum, timeDen] = hymn.timeSignature.split('/');

  const getVoiceColor = (voice: SatbVoice, isActive: boolean): string => {
    if (colorCoded) return SATB_VOICE_COLORS[voice];
    return isActive ? 'var(--accent-burgundy)' : 'var(--text-primary)';
  };

  const getVoiceOpacity = (voice: SatbVoice): number => {
    if (!voiceMix[voice]) return 0.18;
    if (soloVoice !== null && soloVoice !== voice) return 0.32;
    return 1;
  };

  // Compute safe stem end Y so Alto/Tenor stems NEVER collide with the interlinear lyric band (trebleTop + 81)
  const getStemTipY = (
    voice: SatbVoice,
    ny: number,
    stemUp: boolean,
    trebleTop: number,
    bassTop: number
  ): number => {
    const stdLen = 24;
    if (stemUp) {
      if (voice === 'tenor') {
        return Math.max(ny - stdLen, bassTop - 24);
      }
      return ny - stdLen;
    }
    if (voice === 'alto') {
      return Math.min(ny + stdLen, trebleTop + 65);
    }
    return ny + stdLen;
  };

  const renderVoiceNote = (
    voice: SatbVoice,
    parsed: ParsedPitch,
    nx: number,
    ny: number,
    staffTop: number,
    trebleTop: number,
    bassTop: number,
    beats: number,
    stemUp: boolean,
    isActive: boolean,
    dxOffset: number,
    isBeamed: boolean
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
    const stemX = stemUp ? cx + 4.7 : cx - 4.7;
    const stemTipY = getStemTipY(voice, ny, stemUp, trebleTop, bassTop);
    const strokeW = soloVoice === voice ? 1.85 : 1.3;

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
            strokeWidth={1.05}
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

        {/* Tilted Engraved Notehead */}
        <ellipse
          cx={cx}
          cy={ny}
          rx={5.1}
          ry={3.55}
          transform={`rotate(-20 ${cx} ${ny})`}
          fill={isHollow ? 'var(--bg-surface)' : color}
          stroke={color}
          strokeWidth={isHollow ? 1.8 : 0.95}
        />

        {/* Augmentation dot */}
        {isDotted && (
          <circle
            cx={cx + 8.4}
            cy={ny % 10 === 0 ? ny - 2.3 : ny}
            r={1.6}
            fill={color}
          />
        )}

        {/* Stem + Flag (flag omitted when connected by an eighth-note beam!) */}
        {!isWhole && (
          <>
            <line
              x1={stemX}
              y1={ny}
              x2={stemX}
              y2={stemTipY}
              stroke={color}
              strokeWidth={strokeW}
            />
            {isEighth && !isBeamed && (
              <path
                d={
                  stemUp
                    ? `M ${stemX} ${stemTipY} C ${stemX + 7} ${stemTipY + 5}, ${stemX + 7} ${stemTipY + 11.5}, ${stemX + 2.5} ${stemTipY + 15.5}`
                    : `M ${stemX} ${stemTipY} C ${stemX + 6.5} ${stemTipY - 5}, ${stemX + 6.5} ${stemTipY - 11.5}, ${stemX + 2} ${stemTipY - 15.5}`
                }
                fill="none"
                stroke={color}
                strokeWidth={1.6}
                strokeLinecap="round"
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

  const primaryRef = hymn.scriptureRefs[0];
  const expressionText = getFormalExpression(hymn.tempo, hymn.categoryId, lang);

  // Formal running section text (spaced elegantly like printed 새찬송가)
  const runningSection =
    lang === 'ko'
      ? [categoryLabelKo, subsectionLabelKo].filter(Boolean).join(' · ') || '21세기 새찬송가'
      : [categoryLabelEn, subsectionLabelEn].filter(Boolean).join(' · ') || 'Korean Church Hymnal';

  const leftAttribution = (() => {
    const parts: string[] = [];
    if (hymn.lyricist) {
      parts.push(
        lang === 'ko' && hymn.lyricistKo
          ? `${hymn.lyricistKo} (${hymn.lyricist})`
          : hymn.lyricist
      );
    }
    if (hymn.year) parts.push(String(hymn.year));
    return parts.join(', ');
  })();

  const rightAttribution = (() => {
    const parts: string[] = [];
    if (hymn.tuneName) parts.push(hymn.tuneName);
    if (hymn.composer) {
      parts.push(
        lang === 'ko' && hymn.composerKo
          ? `${hymn.composerKo} (${hymn.composer})`
          : hymn.composer
      );
    }
    return parts.join(' · ');
  })();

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
              <span>{lang === 'ko' ? '새찬송가 악보 + 가사' : 'Hymnal Page'}</span>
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
              <span>{lang === 'ko' ? '4성부 악보' : '4-Part Score'}</span>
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
                ? '정통 4성부 새찬송가 큰보표 (SATB)'
                : 'Formal 4-Part Hymnal Grand Staff (SATB)'}
            </span>
          </div>
        ) : (
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-burgundy">
            <AlignLeft size={14} />
            <span>{lang === 'ko' ? '가사 및 코드' : 'Lyrics & Chords'}</span>
          </div>
        )}

        {/* Right Controls: Open Book Mode, Engraving Style, Chords, Language */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          {onToggleOpenBook && (
            <button
              type="button"
              onClick={onToggleOpenBook}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border font-medium transition-colors ${
                openBookMode
                  ? 'border-burgundy bg-burgundy text-white shadow-sm'
                  : 'border-gold/60 bg-gold-soft/60 text-burgundy hover:bg-gold-soft'
              }`}
              title={
                lang === 'ko'
                  ? '찬송가 책처럼 전체 화면으로 악보 크게 보기'
                  : 'Expand into distraction-free Open Book View'
              }
            >
              {openBookMode ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
              <span>
                {openBookMode
                  ? lang === 'ko'
                    ? '기본 보기'
                    : 'Exit Book View'
                  : lang === 'ko'
                    ? '악보 크게 보기'
                    : 'Open Book View'}
              </span>
            </button>
          )}

          {hasMelody && effectiveViewMode !== 'lyrics' && (
            <button
              type="button"
              onClick={() => setColorCoded((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border font-medium transition-colors ${
                colorCoded
                  ? 'border-burgundy/40 bg-burgundy-soft text-burgundy'
                  : 'border-border bg-surface text-ink-secondary hover:bg-elevated'
              }`}
              title={
                lang === 'ko'
                  ? '정통 새찬송가 흑백 인쇄 / 4성부 색상 연습 모드 전환'
                  : 'Toggle Classic Engraved Ink vs SATB Practice Colors'
              }
            >
              <Palette size={13} />
              <span>
                {colorCoded
                  ? lang === 'ko'
                    ? 'SATB 색상'
                    : 'SATB Colors'
                  : lang === 'ko'
                    ? '정통 새찬송가'
                    : 'Classic Engraved'}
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
        </div>
      </div>

      {/* ====================================================================
          FORMAL PRINTED 21세기 새찬송가 ENGRAVED BOOK PAGE
         ==================================================================== */}
      <article
        className="rounded-xl bg-surface shadow-parchment p-1.5 sm:p-2"
        style={{
          border: '1px solid var(--border-strong)',
        }}
      >
        {/* Inner engraved hairline border (authentic double-frame hymnal page) */}
        <div
          className="rounded-lg px-3.5 py-5 sm:px-7 sm:py-7 space-y-5"
          style={{
            border: '1px solid var(--border-subtle)',
          }}
        >
          {/* 1. Running Section Header centered between fine engraved rules */}
          <div className="flex items-center gap-3 text-[11px] font-serif tracking-widest uppercase text-ink-muted">
            <span className="flex-1 h-px bg-border-strong/60" />
            <span className="px-1 font-semibold text-ink-secondary">{runningSection}</span>
            <span className="flex-1 h-px bg-border-strong/60" />
          </div>

          {/* 2. Classic 3-Zone 새찬송가 Title Block (Number Left · Title Center · Scripture Right) */}
          <div className="grid grid-cols-1 sm:grid-cols-12 items-start sm:items-end gap-3 pb-3.5 border-b border-border-strong/70">
            {/* Left: Dignified Large Book Number + Unified Old Number */}
            <div className="sm:col-span-3 flex sm:flex-col items-baseline sm:items-start gap-2 sm:gap-0.5">
              <div className="font-serif font-bold text-4xl sm:text-5xl leading-none tracking-tight text-ink">
                {hymn.number}
              </div>
              {hymn.oldNumber !== undefined && (
                <div className="font-serif text-xs text-ink-muted">
                  {lang === 'ko' ? `통 ${hymn.oldNumber}장` : `Unified #${hymn.oldNumber}`}
                </div>
              )}
            </div>

            {/* Center: Formal Korean Title + Refined Italic English Title */}
            <div className="sm:col-span-6 text-left sm:text-center space-y-1">
              <h2
                className="font-serif font-bold text-xl sm:text-2xl lg:text-[26px] leading-snug text-ink tracking-wide break-words"
              >
                {hymn.titleKo}
              </h2>
              <p className="font-serif italic text-sm sm:text-[15px] text-ink-secondary leading-snug break-words">
                {hymn.titleEn}
              </p>
            </div>

            {/* Right: Clickable Scripture Citation + Key/Meter */}
            <div className="sm:col-span-3 flex sm:flex-col items-center sm:items-end justify-between sm:justify-end gap-1 text-right">
              {primaryRef && (
                <button
                  type="button"
                  onClick={() =>
                    onNavigateToVerse?.(primaryRef.bookId, primaryRef.chapter, primaryRef.verse)
                  }
                  className="font-serif italic text-xs sm:text-[13px] text-burgundy hover:underline"
                  title={lang === 'ko' ? '성경 본문으로 바로가기' : 'Open Scripture in Bible Reader'}
                >
                  {lang === 'ko'
                    ? primaryRef.labelKo || primaryRef.labelEn
                    : primaryRef.labelEn || primaryRef.labelKo}
                </button>
              )}
              <div className="font-mono text-[11px] text-ink-muted">
                {transposedKeySig} · {hymn.timeSignature}
              </div>
            </div>
          </div>

          {/* 3. Formal Attribution & Expression Marking Line directly above System 1 */}
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-[11.5px] font-serif text-ink-secondary">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <span className="font-semibold italic text-ink">
                {expressionText} (♩={hymn.tempo})
              </span>
              {leftAttribution && (
                <span className="text-ink-muted">· {leftAttribution}</span>
              )}
            </div>
            {rightAttribution && (
              <div className="text-ink-muted tracking-wide">{rightAttribution}</div>
            )}
          </div>

          {/* 4. Engraved 4-Part SATB Grand Staff (큰보표) */}
          {hasMelody && (effectiveViewMode === 'staff' || effectiveViewMode === 'both') && (
            <div className="space-y-2">
              {/* Subtle interactive SATB voice legend strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink-muted">
                <div className="flex flex-wrap items-center gap-1.5">
                  {legendItems.map((item) => {
                    const enabled = voiceMix[item.id];
                    const isSolo = soloVoice === item.id;
                    const dotColor = colorCoded
                      ? SATB_VOICE_COLORS[item.id]
                      : 'var(--text-primary)';
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onToggleVoice?.(item.id)}
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10.5px] font-medium transition-opacity ${
                          isSolo
                            ? 'border-gold bg-gold-soft text-ink font-bold'
                            : 'border-border/80 bg-elevated/50 text-ink-secondary hover:bg-subtle'
                        }`}
                        style={{ opacity: enabled ? 1 : 0.4 }}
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
                <span className="hidden sm:inline text-[10.5px] italic font-serif">
                  {lang === 'ko'
                    ? '화음을 클릭하면 4성부 소리를 미리 듣습니다'
                    : 'Click any chord column to audition all 4 voices'}
                </span>
              </div>

              <div className="overflow-x-auto">
                <svg
                  viewBox={`0 0 ${SVG_WIDTH} ${totalSvgHeight}`}
                  className="w-full min-w-[600px] h-auto select-none"
                  role="img"
                  aria-label={`${hymn.titleEn} formal printed 4-part SATB grand staff score`}
                >
                  {systems.map((sysMeasures, sysIdx) => {
                    const trebleTop = TOP_PADDING + sysIdx * SYSTEM_HEIGHT + 24;
                    const bassTop = trebleTop + TREBLE_TO_BASS_GAP;
                    const grandBottom = bassTop + 40;
                    const interlinearY = trebleTop + 81;

                    const leftMargin = 22;
                    const rightEdge = SVG_WIDTH - 14;

                    const accWidth = keyAccInfo.treblePitches.length * 9;
                    const timeSigWidth = sysIdx === 0 ? 24 : 0;
                    const contentStartX = leftMargin + 40 + accWidth + timeSigWidth + 10;
                    const usableWidth = rightEdge - contentStartX;
                    const measureWidth = usableWidth / sysMeasures.length;
                    const isLastSystem = sysIdx === systems.length - 1;

                    return (
                      <g key={sysIdx}>
                        {/* Authentic Tapered Grand Staff Curly Brace { */}
                        <VectorGrandBrace
                          x={leftMargin - 3}
                          topY={trebleTop}
                          bottomY={grandBottom}
                        />

                        {/* Shared Left Grand Staff Vertical Bar */}
                        <line
                          x1={leftMargin}
                          y1={trebleTop}
                          x2={leftMargin}
                          y2={grandBottom}
                          stroke="var(--text-primary)"
                          strokeWidth={1.6}
                        />

                        {/* 5 Treble Staff Lines (Soprano + Alto) */}
                        {[0, 1, 2, 3, 4].map((lineIdx) => (
                          <line
                            key={`t-${lineIdx}`}
                            x1={leftMargin}
                            y1={trebleTop + lineIdx * 10}
                            x2={rightEdge}
                            y2={trebleTop + lineIdx * 10}
                            stroke="var(--text-secondary)"
                            strokeWidth={0.85}
                            opacity={0.78}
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
                            stroke="var(--text-secondary)"
                            strokeWidth={0.85}
                            opacity={0.78}
                          />
                        ))}

                        {/* Pure-Vector Engraved Treble Clef (G-Clef) */}
                        <VectorTrebleClef x={leftMargin + 5} staffTop={trebleTop} />

                        {/* Pure-Vector Engraved Bass Clef (F-Clef) */}
                        <VectorBassClef x={leftMargin + 5} staffTop={bassTop} />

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
                              fill="var(--text-primary)"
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
                              fill="var(--text-primary)"
                              fontFamily="Georgia, serif"
                            >
                              {keyAccInfo.type === '#' ? '♯' : '♭'}
                            </text>
                          );
                        })}

                        {/* Time Signatures on BOTH Staves (System 1 only) */}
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

                        {/* Engraved dynamic `mf` & stanza `1.` on System 1 */}
                        {sysIdx === 0 && (
                          <>
                            <text
                              x={contentStartX - 6}
                              y={trebleTop + 62}
                              fontSize={12}
                              fontStyle="italic"
                              fontWeight="700"
                              fill="var(--text-secondary)"
                              fontFamily="Georgia, 'Times New Roman', serif"
                            >
                              mf
                            </text>
                            {hasLyrics && (
                              <text
                                x={contentStartX - 6}
                                y={interlinearY}
                                fontSize={11}
                                fontWeight="700"
                                fill="var(--text-primary)"
                                fontFamily="Georgia, serif"
                              >
                                1.
                              </text>
                            )}
                          </>
                        )}

                        {/* Measures & 4-Part SATB Columns */}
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

                          // Precompute note x-coordinates & parsed 4-voice pitches for eighth-note beaming
                          let beatCursor = 0;
                          const layoutItems = measure.items.map((item, iIdx) => {
                            const beats = item.note.beats || 1;
                            const frac =
                              totalMBeats > 0
                                ? beatCursor / totalMBeats
                                : iIdx / Math.max(1, measure.items.length);
                            beatCursor += beats;
                            const nx = mStartX + padLeft + frac * innerW;

                            const sParsed = parsePitchParts(item.note.soprano);
                            const aParsed = parsePitchParts(item.note.alto);
                            const tParsed = parsePitchParts(item.note.tenor);
                            const bParsed = parsePitchParts(item.note.bass);

                            const altoOffset =
                              sParsed && aParsed && Math.abs(sParsed.diatonic - aParsed.diatonic) <= 1
                                ? 9
                                : 0;
                            const bassOffset =
                              tParsed && bParsed && Math.abs(tParsed.diatonic - bParsed.diatonic) <= 1
                                ? 9
                                : 0;

                            return {
                              item,
                              beats,
                              nx,
                              sParsed,
                              aParsed,
                              tParsed,
                              bParsed,
                              altoOffset,
                              bassOffset,
                            };
                          });

                          // Identify consecutive eighth-note pairs in this measure to connect with crisp beams
                          const beamedIndices = new Set<number>();
                          const beamPairs: Array<[number, number]> = [];
                          for (let k = 0; k < layoutItems.length - 1; k++) {
                            const cur = layoutItems[k];
                            const nxt = layoutItems[k + 1];
                            if (
                              !beamedIndices.has(k) &&
                              cur.beats < 0.99 &&
                              nxt.beats < 0.99 &&
                              cur.sParsed &&
                              nxt.sParsed
                            ) {
                              beamedIndices.add(k);
                              beamedIndices.add(k + 1);
                              beamPairs.push([k, k + 1]);
                            }
                          }

                          return (
                            <g key={measure.measureNum}>
                              {/* Subtle Measure Number at start of each system */}
                              {mIdx === 0 && (
                                <text
                                  x={mStartX - 6}
                                  y={trebleTop - 10}
                                  fontSize={9}
                                  fontStyle="italic"
                                  fill="var(--text-muted)"
                                  fontFamily="Georgia, serif"
                                >
                                  {measure.measureNum}
                                </text>
                              )}

                              {/* Render Engraved Eighth-Note Beams for paired eighth notes */}
                              {beamPairs.map(([idxA, idxB]) => {
                                const A = layoutItems[idxA];
                                const B = layoutItems[idxB];
                                const voicesSpec: Array<{
                                  v: SatbVoice;
                                  pA: ParsedPitch | null;
                                  pB: ParsedPitch | null;
                                  stemUp: boolean;
                                  dxA: number;
                                  dxB: number;
                                  yFn: (d: number) => number;
                                }> = [
                                  {
                                    v: 'soprano',
                                    pA: A.sParsed,
                                    pB: B.sParsed,
                                    stemUp: true,
                                    dxA: 0,
                                    dxB: 0,
                                    yFn: (d) => trebleDiatonicToY(d, trebleTop),
                                  },
                                  {
                                    v: 'alto',
                                    pA: A.aParsed,
                                    pB: B.aParsed,
                                    stemUp: false,
                                    dxA: A.altoOffset,
                                    dxB: B.altoOffset,
                                    yFn: (d) => trebleDiatonicToY(d, trebleTop),
                                  },
                                  {
                                    v: 'tenor',
                                    pA: A.tParsed,
                                    pB: B.tParsed,
                                    stemUp: true,
                                    dxA: 0,
                                    dxB: 0,
                                    yFn: (d) => bassDiatonicToY(d, bassTop),
                                  },
                                  {
                                    v: 'bass',
                                    pA: A.bParsed,
                                    pB: B.bParsed,
                                    stemUp: false,
                                    dxA: A.bassOffset,
                                    dxB: B.bassOffset,
                                    yFn: (d) => bassDiatonicToY(d, bassTop),
                                  },
                                ];

                                return voicesSpec.map((vs) => {
                                  if (!vs.pA || !vs.pB) return null;
                                  const yA = getStemTipY(
                                    vs.v,
                                    vs.yFn(vs.pA.diatonic),
                                    vs.stemUp,
                                    trebleTop,
                                    bassTop
                                  );
                                  const yB = getStemTipY(
                                    vs.v,
                                    vs.yFn(vs.pB.diatonic),
                                    vs.stemUp,
                                    trebleTop,
                                    bassTop
                                  );
                                  const xA = A.nx + vs.dxA + (vs.stemUp ? 4.7 : -4.7);
                                  const xB = B.nx + vs.dxB + (vs.stemUp ? 4.7 : -4.7);
                                  const activeBeam =
                                    A.item.index === activeNoteIndex ||
                                    B.item.index === activeNoteIndex;
                                  return (
                                    <line
                                      key={`bm-${idxA}-${vs.v}`}
                                      x1={xA}
                                      y1={yA}
                                      x2={xB}
                                      y2={yB}
                                      stroke={getVoiceColor(vs.v, activeBeam)}
                                      strokeWidth={3.1}
                                      strokeLinecap="butt"
                                      opacity={getVoiceOpacity(vs.v)}
                                    />
                                  );
                                });
                              })}

                              {/* Individual SATB Chord Columns */}
                              {layoutItems.map((L, kIdx) => {
                                const {
                                  item,
                                  beats,
                                  nx,
                                  sParsed,
                                  aParsed,
                                  tParsed,
                                  bParsed,
                                  altoOffset,
                                  bassOffset,
                                } = L;
                                const isActive = item.index === activeNoteIndex;
                                const isRest = !sParsed;
                                const isBeamed = beamedIndices.has(kIdx);

                                return (
                                  <g
                                    key={item.index}
                                    onClick={() => onSatbNoteClick(item.index, item.note)}
                                    style={{ cursor: 'pointer' }}
                                  >
                                    {/* Click target spanning Treble + Interlinear + Bass */}
                                    <rect
                                      x={nx - 12}
                                      y={trebleTop - 22}
                                      width={26}
                                      height={grandBottom - trebleTop + 34}
                                      fill="transparent"
                                    />

                                    {/* Active playback highlight beam */}
                                    {isActive && (
                                      <rect
                                        x={nx - 11}
                                        y={trebleTop - 18}
                                        width={24 + Math.max(altoOffset, bassOffset) * 0.5}
                                        height={grandBottom - trebleTop + 32}
                                        rx={6}
                                        fill="var(--accent-gold-soft)"
                                        stroke="var(--accent-gold)"
                                        strokeWidth={1.15}
                                      />
                                    )}

                                    {/* Optional Chord Symbol above Treble Staff */}
                                    {showChords && item.note.chord && (
                                      <text
                                        x={nx}
                                        y={trebleTop - 11}
                                        textAnchor="middle"
                                        fontSize={10.5}
                                        fontWeight="700"
                                        fill={
                                          isActive
                                            ? 'var(--accent-burgundy)'
                                            : 'var(--accent-gold)'
                                        }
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
                                            trebleTop,
                                            bassTop,
                                            beats,
                                            true,
                                            isActive,
                                            0,
                                            isBeamed
                                          )}
                                        {aParsed &&
                                          renderVoiceNote(
                                            'alto',
                                            aParsed,
                                            nx,
                                            trebleDiatonicToY(aParsed.diatonic, trebleTop),
                                            trebleTop,
                                            trebleTop,
                                            bassTop,
                                            beats,
                                            false,
                                            isActive,
                                            altoOffset,
                                            isBeamed
                                          )}

                                        {/* Bass Staff: Tenor (Stem UP) & Bass (Stem DOWN) */}
                                        {tParsed &&
                                          renderVoiceNote(
                                            'tenor',
                                            tParsed,
                                            nx,
                                            bassDiatonicToY(tParsed.diatonic, bassTop),
                                            bassTop,
                                            trebleTop,
                                            bassTop,
                                            beats,
                                            true,
                                            isActive,
                                            0,
                                            isBeamed
                                          )}
                                        {bParsed &&
                                          renderVoiceNote(
                                            'bass',
                                            bParsed,
                                            nx,
                                            bassDiatonicToY(bParsed.diatonic, bassTop),
                                            bassTop,
                                            trebleTop,
                                            bassTop,
                                            beats,
                                            false,
                                            isActive,
                                            bassOffset,
                                            isBeamed
                                          )}
                                      </>
                                    )}

                                    {/* Interlinear Korean Lyric Syllable cleanly BETWEEN Treble & Bass Staves! */}
                                    {item.note.lyric && (
                                      <text
                                        x={nx}
                                        y={interlinearY}
                                        textAnchor="middle"
                                        fontSize={11.5}
                                        fontWeight={isActive ? '700' : '500'}
                                        fill={
                                          isActive
                                            ? 'var(--accent-burgundy)'
                                            : 'var(--text-primary)'
                                        }
                                        fontFamily="'Noto Serif KR', Georgia, serif"
                                      >
                                        {item.note.lyric}
                                      </text>
                                    )}
                                  </g>
                                );
                              })}

                              {/* Phrase Breath Mark (’) on 2nd & 4th barlines */}
                              {mIdx % 2 === 1 && !(isLastSystem && mIdx === sysMeasures.length - 1) && (
                                <text
                                  x={mEndX - 4}
                                  y={trebleTop - 5}
                                  fontSize={14}
                                  fontWeight="700"
                                  fill="var(--text-secondary)"
                                  fontFamily="Georgia, serif"
                                >
                                  ’
                                </text>
                              )}

                              {/* Shared Grand Staff Barline (with Final Engraved Double Bar at end!) */}
                              {isLastSystem && mIdx === sysMeasures.length - 1 ? (
                                <g>
                                  <line
                                    x1={mEndX - 5}
                                    y1={trebleTop}
                                    x2={mEndX - 5}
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
                                    strokeWidth={3.4}
                                  />
                                </g>
                              ) : (
                                <line
                                  x1={mEndX}
                                  y1={trebleTop}
                                  x2={mEndX}
                                  y2={grandBottom}
                                  stroke="var(--text-secondary)"
                                  strokeWidth={1.05}
                                  opacity={0.8}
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

          {/* 5. Formal Printed Hymnal Stanzas Block (Two-Column Book Typography) */}
          {hasLyrics && (effectiveViewMode === 'lyrics' || effectiveViewMode === 'both') && (
            <div className="space-y-4 pt-3 border-t border-border-strong/50">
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
                              active ? 'bg-burgundy text-white font-bold' : 'text-ink-secondary'
                            }`}
                          >
                            {mn.lyric}
                          </span>
                        );
                      })}
                  </div>
                </div>
              )}

              {/* Stanzas laid out in classic two-column hymnal book grid */}
              <div
                className={
                  lyricLang === 'bilingual'
                    ? 'space-y-4'
                    : 'grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5'
                }
              >
                {hymn.verses.map((verse) => (
                  <div key={verse.number} className="flex items-start gap-3">
                    <span className="shrink-0 font-serif font-bold text-base sm:text-lg leading-relaxed text-burgundy min-w-[1.4rem]">
                      {verse.number}.
                    </span>

                    <div className="flex-1 space-y-2">
                      {verse.linesKo.map((koLine, lineIdx) => {
                        const enLine = verse.linesEn?.[lineIdx];
                        const chordLine = verse.chords?.[lineIdx];
                        const transposedLine = chordLine
                          ? transposeChordLine(chordLine, transpose, preferFlat)
                          : null;

                        return (
                          <div key={lineIdx} className="space-y-0.5">
                            {showChords && transposedLine && (
                              <div className="font-mono text-[11px] font-semibold text-burgundy tracking-wide">
                                {transposedLine}
                              </div>
                            )}

                            {lyricLang === 'bilingual' ? (
                              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-0.5">
                                <p className="scripture-text text-[15.5px] sm:text-base leading-relaxed text-ink">
                                  {koLine}
                                </p>
                                {enLine && (
                                  <p className="scripture-text text-[14.5px] sm:text-[15px] leading-relaxed text-ink-secondary italic">
                                    {enLine}
                                  </p>
                                )}
                              </div>
                            ) : lyricLang === 'ko' ? (
                              <p className="scripture-text text-[15.5px] sm:text-base leading-relaxed text-ink">
                                {koLine}
                              </p>
                            ) : (
                              <p className="scripture-text text-[15.5px] sm:text-base leading-relaxed text-ink">
                                {enLine || koLine}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Formal Indented Refrain / 후렴 */}
              {hymn.chorus && (
                <div
                  className="mt-4 pt-3.5 pl-4 sm:pl-6 border-t border-border/60 border-l-2 space-y-2"
                  style={{ borderLeftColor: 'var(--accent-gold)' }}
                >
                  <div className="font-serif font-bold text-xs tracking-widest uppercase text-burgundy">
                    {lang === 'ko' ? '[후 렴]' : 'Refrain'}
                  </div>
                  <div className="space-y-1.5">
                    {hymn.chorus.linesKo.map((koLine, lineIdx) => {
                      const enLine = hymn.chorus?.linesEn?.[lineIdx];
                      const chordLine = hymn.chorus?.chords?.[lineIdx];
                      const transposedLine = chordLine
                        ? transposeChordLine(chordLine, transpose, preferFlat)
                        : null;

                      return (
                        <div key={lineIdx} className="space-y-0.5">
                          {showChords && transposedLine && (
                            <div className="font-mono text-[11px] font-semibold text-burgundy tracking-wide">
                              {transposedLine}
                            </div>
                          )}
                          {lyricLang === 'bilingual' ? (
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-0.5">
                              <p className="scripture-text text-[15.5px] sm:text-base leading-relaxed font-medium text-ink">
                                {koLine}
                              </p>
                              {enLine && (
                                <p className="scripture-text text-[14.5px] sm:text-[15px] leading-relaxed text-ink-secondary italic">
                                  {enLine}
                                </p>
                              )}
                            </div>
                          ) : lyricLang === 'ko' ? (
                            <p className="scripture-text text-[15.5px] sm:text-base leading-relaxed font-medium text-ink">
                              {koLine}
                            </p>
                          ) : (
                            <p className="scripture-text text-[15.5px] sm:text-base leading-relaxed font-medium text-ink">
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
          )}

          {/* 6. Formal Printed Book Page Footer */}
          <div className="pt-4 mt-2 border-t border-border/60 text-center font-serif text-xs tracking-widest text-ink-muted">
            {lang === 'ko'
              ? `— 새찬송가 제 ${hymn.number} 장 —`
              : `— 21st-Century Korean Hymnal · Hymn No. ${hymn.number} —`}
          </div>
        </div>
      </article>
    </div>
  );
};
