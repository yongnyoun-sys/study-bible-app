import type { Hymn } from '../../shared/types';
import {
  isRestPitch,
  midiToPitchName,
  parseKeyRootPc,
  pitchToMidi,
  shouldUseFlatsForKey,
  transposeChord,
  transposePitch,
} from './hymnAudio';

export type SatbVoice = 'soprano' | 'alto' | 'tenor' | 'bass';

export interface SatbNote {
  soprano: string; // pitch like 'G4' or 'REST'
  alto: string;    // pitch like 'D4' or 'REST'
  tenor: string;   // pitch like 'B3' or 'REST'
  bass: string;    // pitch like 'G2' or 'REST'
  beats: number;
  chord?: string;
  lyric?: string;
}

export interface SatbVoiceMix {
  soprano: boolean;
  alto: boolean;
  tenor: boolean;
  bass: boolean;
}

export const DEFAULT_SATB_MIX: SatbVoiceMix = {
  soprano: true,
  alto: true,
  tenor: true,
  bass: true,
};

const NOTE_PCS: Record<string, number> = {
  C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, Fb: 4,
  'E#': 5, F: 5, 'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9,
  'A#': 10, Bb: 10, B: 11, Cb: 11, 'B#': 0,
};

interface ParsedChord {
  rootPc: number;
  bassPc: number;
  thirdPc: number;
  fifthPc: number;
  seventhPc: number | null;
  tones: number[];
}

function parseChordTones(chord: string): ParsedChord | null {
  if (!chord) return null;
  const [mainPart, bassPart] = chord.split('/');
  const m = mainPart.trim().match(/^([A-G][#b]?)(.*)$/);
  if (!m) return null;
  const rootPc = NOTE_PCS[m[1]];
  if (rootPc === undefined) return null;
  const quality = (m[2] || '').trim();

  let thirdIv = 4;
  let fifthIv = 7;
  let seventhIv: number | null = null;

  if (/^dim7/i.test(quality)) {
    thirdIv = 3;
    fifthIv = 6;
    seventhIv = 9;
  } else if (/^dim/i.test(quality)) {
    thirdIv = 3;
    fifthIv = 6;
  } else if (/^aug|\+/.test(quality)) {
    thirdIv = 4;
    fifthIv = 8;
  } else if (/^sus4/i.test(quality)) {
    thirdIv = 5;
    fifthIv = 7;
  } else if (/^sus2/i.test(quality)) {
    thirdIv = 2;
    fifthIv = 7;
  } else if (/^m(?!aj)/i.test(quality)) {
    thirdIv = 3;
    fifthIv = 7;
  }

  if (/maj7/i.test(quality)) {
    seventhIv = 11;
  } else if (/7/.test(quality) && !/dim7/i.test(quality)) {
    seventhIv = 10;
  } else if (/6/.test(quality)) {
    seventhIv = 9;
  }

  let bassPc = rootPc;
  if (bassPart) {
    const bm = bassPart.trim().match(/^([A-G][#b]?)/);
    if (bm && NOTE_PCS[bm[1]] !== undefined) {
      bassPc = NOTE_PCS[bm[1]];
    }
  }

  const thirdPc = (rootPc + thirdIv) % 12;
  const fifthPc = (rootPc + fifthIv) % 12;
  const seventhPc = seventhIv !== null ? (rootPc + seventhIv) % 12 : null;
  const tones =
    seventhPc !== null ? [rootPc, thirdPc, fifthPc, seventhPc] : [rootPc, thirdPc, fifthPc];

  return { rootPc, bassPc, thirdPc, fifthPc, seventhPc, tones };
}

function defaultTonicChord(keySignature: string): string {
  const { pc, isMinor } = parseKeyRootPc(keySignature);
  const preferFlat = shouldUseFlatsForKey(keySignature, 0);
  const root = midiToPitchName(60 + pc, preferFlat).replace(/\d+$/, '');
  return isMinor ? `${root}m` : root;
}

function midiCandidatesForPcs(pcs: number[], minMidi: number, maxMidi: number): number[] {
  const set = new Set<number>(pcs);
  const out: number[] = [];
  for (let m = minMidi; m <= maxMidi; m++) {
    if (set.has(((m % 12) + 12) % 12)) {
      out.push(m);
    }
  }
  return out;
}

// ============================================================================
// Traditional Signature 4-Part SATB Harmonizations (Alto, Tenor, Bass tuples)
// Every entry is aligned 1-to-1 with the hymn's melody array in native key.
// ============================================================================
type AtbTuple = readonly [string, string, string]; // [alto, tenor, bass]

const SIGNATURE_SATB_ATB: Record<number, readonly AtbTuple[]> = {
  // #1 만복의 근원 하나님 (Old Hundredth, Louis Bourgeois 1551, G Major, 34 notes)
  1: [
    ['D4', 'B3', 'G2'], ['D4', 'B3', 'G2'], ['D4', 'A3', 'D3'], ['B3', 'G3', 'E3'],
    ['B3', 'F#3', 'B2'], ['D4', 'B3', 'G2'], ['D4', 'A3', 'D3'], ['D4', 'G3', 'G2'],
    ['D4', 'G3', 'G2'], ['D4', 'B3', 'G2'], ['E4', 'G3', 'E3'], ['D4', 'F#3', 'D3'],
    ['D4', 'B3', 'G2'], ['E4', 'G3', 'C3'], ['D4', 'G3', 'G2'], ['D4', 'F#3', 'D3'],
    ['D4', 'B3', 'G2'], ['D4', 'A3', 'D3'], ['D4', 'G3', 'G2'], ['D4', 'F#3', 'D3'],
    ['B3', 'G3', 'E3'], ['C4', 'G3', 'C3'], ['D4', 'A3', 'D3'], ['D4', 'B3', 'G2'],
    ['G4', 'B3', 'G2'], ['G4', 'B3', 'E3'], ['E4', 'C4', 'C3'], ['F#4', 'A3', 'D3'],
    ['G4', 'C4', 'C3'], ['G4', 'D4', 'G2'], ['F#4', 'C4', 'D3'], ['D4', 'B3', 'G2'],
    ['E4', 'G3', 'C3'], ['D4', 'G3', 'G2'],
  ],

  // #8 거룩 거룩 거룩 (Nicaea, John B. Dykes 1861, D Major, 46 notes)
  8: [
    ['A3', 'F#3', 'D3'], ['A3', 'F#3', 'D3'], ['D4', 'B3', 'B2'], ['D4', 'B3', 'B2'],
    ['E4', 'C#4', 'A2'], ['F#4', 'D4', 'D3'], ['G4', 'D4', 'G2'], ['G4', 'D4', 'G2'],
    ['G4', 'D4', 'G2'], ['G4', 'D4', 'G2'], ['F#4', 'D4', 'D3'], ['D4', 'A3', 'D3'],
    ['E4', 'C#4', 'A2'], ['E4', 'C#4', 'A2'], ['F#4', 'D4', 'D3'], ['F#4', 'D4', 'D3'],
    ['F#4', 'B3', 'B2'], ['E4', 'A3', 'A2'], ['E4', 'C#4', 'A2'], ['D4', 'G#3', 'E2'],
    ['E4', 'C#4', 'A2'], ['E4', 'G#3', 'E2'], ['E4', 'C#4', 'A2'], ['E4', 'C#4', 'A2'],
    ['A3', 'F#3', 'D3'], ['A3', 'F#3', 'D3'], ['D4', 'B3', 'B2'], ['D4', 'B3', 'B2'],
    ['E4', 'C#4', 'A2'], ['F#4', 'D4', 'D3'], ['G4', 'D4', 'G2'], ['G4', 'D4', 'G2'],
    ['G4', 'D4', 'G2'], ['G4', 'D4', 'G2'], ['F#4', 'D4', 'D3'], ['F#4', 'D4', 'D3'],
    ['F#4', 'D4', 'D3'], ['F#4', 'C#4', 'F#2'], ['F#4', 'C#4', 'F#2'], ['G4', 'D4', 'G2'],
    ['D4', 'A3', 'D3'], ['E4', 'B3', 'E2'], ['C#4', 'G3', 'A2'], ['C#4', 'G3', 'A2'],
    ['A3', 'F#3', 'D3'], ['A3', 'F#3', 'D3'],
  ],

  // #305 나 같은 죄인 살리신 (New Britain / Amazing Grace, G Major, 36 notes)
  305: [
    ['B3', 'G3', 'G2'], ['D4', 'B3', 'G2'], ['D4', 'G3', 'G2'], ['D4', 'B3', 'G2'],
    ['D4', 'G3', 'G2'], ['D4', 'F#3', 'D3'], ['E4', 'C4', 'C3'], ['C4', 'G3', 'C3'],
    ['B3', 'G3', 'G2'], ['B3', 'G3', 'G2'], ['D4', 'B3', 'G2'], ['D4', 'G3', 'G2'],
    ['D4', 'B3', 'G2'], ['E4', 'G3', 'E3'], ['D4', 'F#3', 'D3'], ['F#4', 'C4', 'D3'],
    ['F#4', 'C4', 'D3'], ['G4', 'D4', 'G2'], ['G4', 'B3', 'G2'], ['G4', 'D4', 'G2'],
    ['G4', 'B3', 'G2'], ['G4', 'D4', 'G2'], ['E4', 'C4', 'C3'], ['B3', 'G3', 'G2'],
    ['C4', 'G3', 'C3'], ['E4', 'C4', 'C3'], ['E4', 'C4', 'C3'], ['C4', 'G3', 'C3'],
    ['B3', 'G3', 'G2'], ['B3', 'G3', 'G2'], ['D4', 'B3', 'G2'], ['D4', 'G3', 'G2'],
    ['D4', 'B3', 'G2'], ['D4', 'G3', 'D3'], ['C4', 'F#3', 'D3'], ['B3', 'G3', 'G2'],
  ],

  // #413 내 평생에 가는 길 (Ville du Havre / It Is Well, C Major, 55 notes)
  413: [
    ['E4', 'C4', 'C3'], ['E4', 'C4', 'C3'], ['D4', 'B3', 'G2'], ['C4', 'G3', 'C3'],
    ['C4', 'G3', 'C3'], ['B3', 'F3', 'G2'], ['C4', 'G3', 'C3'], ['D4', 'A3', 'D3'],
    ['F4', 'C4', 'F2'], ['D4', 'B3', 'G2'], ['D4', 'B3', 'G2'], ['C4', 'G3', 'C3'],
    ['E4', 'C4', 'C3'], ['E4', 'G3', 'C3'], ['D4', 'G3', 'G2'], ['E4', 'C4', 'A2'],
    ['F#4', 'C4', 'D3'], ['D4', 'B3', 'G2'], ['D4', 'A3', 'D3'], ['D4', 'B3', 'G2'],
    ['D4', 'B3', 'G2'], ['G4', 'E4', 'C3'], ['G4', 'E4', 'C3'], ['G4', 'D4', 'G2'],
    ['F4', 'C4', 'F2'], ['F4', 'C4', 'F2'], ['F4', 'C4', 'F2'], ['F#4', 'C4', 'D3'],
    ['F#4', 'C4', 'D3'], ['F#4', 'A3', 'D3'], ['G4', 'D4', 'G2'], ['F#4', 'C4', 'D3'],
    ['D4', 'B3', 'G2'], ['G4', 'E4', 'C3'], ['A4', 'F4', 'F2'], ['A4', 'F4', 'F2'],
    ['G4', 'E4', 'C3'], ['F4', 'D4', 'G2'], ['E4', 'C4', 'C3'], ['E4', 'C4', 'C3'],
    ['REST', 'REST', 'REST'],
    ['E4', 'C4', 'C3'], ['E4', 'C4', 'C3'], ['F4', 'B3', 'G2'], ['F4', 'B3', 'G2'],
    ['F4', 'C4', 'F2'], ['F4', 'C4', 'F2'], ['F4', 'C4', 'F2'], ['F4', 'C4', 'F2'],
    ['E4', 'C4', 'C3'], ['G4', 'E4', 'C3'], ['G4', 'E4', 'C3'], ['F4', 'D4', 'G2'],
    ['F4', 'D4', 'G2'], ['E4', 'C4', 'C3'],
  ],

  // #645 아멘 (Stainer Seven-Fold Amen, G Major, 14 notes)
  645: [
    ['D4', 'B3', 'G2'], ['F#4', 'C4', 'D3'], ['G4', 'D4', 'G2'], ['G4', 'E4', 'C3'],
    ['G4', 'B3', 'G2'], ['E4', 'C4', 'A2'], ['G4', 'E4', 'E2'], ['F#4', 'C4', 'D3'],
    ['G4', 'D4', 'G2'], ['G4', 'E4', 'C3'], ['G4', 'B3', 'G2'], ['F#4', 'D4', 'D3'],
    ['G4', 'E4', 'C3'], ['G4', 'D4', 'G2'],
  ],
};

interface PrevVoices {
  s: number;
  a: number;
  t: number;
  b: number;
}

function solveSatbVoicingForNote(
  sopranoMidi: number,
  chord: ParsedChord,
  prev: PrevVoices | null
): { alto: number; tenor: number; bass: number } {
  const sPc = ((sopranoMidi % 12) + 12) % 12;

  // 1. Choose Bass in E2 (40) .. C4 (60), strictly <= sopranoMidi
  const bassMax = Math.min(60, sopranoMidi);
  const bassMin = Math.min(40, bassMax);
  const bassCandidates = midiCandidatesForPcs([chord.bassPc], bassMin, bassMax);
  let bassMidi =
    bassCandidates.length > 0
      ? bassCandidates[0]
      : Math.max(40, Math.min(bassMax, 48 + chord.bassPc));

  if (bassCandidates.length > 0) {
    // Prefer warm choral bass range G2 (43) .. D3 (50) and smooth motion from prev.b
    let bestB = bassCandidates[0];
    let bestScore = -1e9;
    for (const b of bassCandidates) {
      let sc = 0;
      if (b >= 43 && b <= 52) sc += 25;
      else if (b >= 40 && b <= 55) sc += 12;
      if (sopranoMidi - b >= 12) sc += 15;
      else if (sopranoMidi - b >= 7) sc += 6;
      if (prev) {
        sc -= Math.abs(b - prev.b) * 1.4;
      } else {
        sc -= Math.abs(b - 46) * 0.8;
      }
      if (sc > bestScore) {
        bestScore = sc;
        bestB = b;
      }
    }
    bassMidi = bestB;
  }

  // 2. Candidate chord-tone pitches for Alto & Tenor respecting strict voice order B <= T <= A <= S
  const altoMin = Math.max(bassMidi, Math.min(55, sopranoMidi - 12)); // G3 (55), relax if S is low
  const altoMax = Math.min(74, sopranoMidi); // D5 (74)
  let altoCandidates = midiCandidatesForPcs(chord.tones, altoMin, altoMax);
  if (altoCandidates.length === 0) {
    altoCandidates = midiCandidatesForPcs(chord.tones, Math.max(bassMidi, 50), sopranoMidi);
  }
  if (altoCandidates.length === 0) {
    altoCandidates = [Math.max(bassMidi, sopranoMidi - 4)];
  }

  const tenorMin = Math.max(bassMidi, 48); // C3 (48)
  const tenorMax = Math.min(67, sopranoMidi); // G4 (67)
  let tenorCandidates = midiCandidatesForPcs(chord.tones, tenorMin, tenorMax);
  if (tenorCandidates.length === 0) {
    tenorCandidates = midiCandidatesForPcs(chord.tones, bassMidi, sopranoMidi);
  }
  if (tenorCandidates.length === 0) {
    tenorCandidates = [Math.max(bassMidi, Math.min(sopranoMidi, Math.round((bassMidi + sopranoMidi) / 2)))];
  }

  let bestA = altoCandidates[0];
  let bestT = tenorCandidates[0];
  let bestScore = -1e9;

  const bPc = ((bassMidi % 12) + 12) % 12;

  for (const a of altoCandidates) {
    if (a > sopranoMidi) continue;
    const saGap = sopranoMidi - a;

    for (const t of tenorCandidates) {
      if (t > a || t < bassMidi) continue;
      const atGap = a - t;
      const tbGap = t - bassMidi;

      let sc = 0;

      // Spacing constraints (traditional chorale rules: S-A <= 12, A-T <= 12)
      if (saGap > 12) sc -= (saGap - 12) * 14;
      if (atGap > 12) sc -= (atGap - 12) * 14;
      if (saGap >= 2 && saGap <= 9) sc += 8;
      if (atGap >= 3 && atGap <= 9) sc += 8;
      if (tbGap >= 3 && tbGap <= 16) sc += 5;
      if (saGap === 0) sc -= 6;
      if (atGap === 0) sc -= 6;
      if (tbGap === 0) sc -= 5;

      // Chord completeness across all 4 voices
      const aPc = ((a % 12) + 12) % 12;
      const tPc = ((t % 12) + 12) % 12;
      const present = new Set<number>([sPc, aPc, tPc, bPc]);
      const hasRoot = present.has(chord.rootPc);
      const hasThird = present.has(chord.thirdPc);
      const hasFifth = present.has(chord.fifthPc);
      const hasSeventh = chord.seventhPc !== null && present.has(chord.seventhPc);

      if (hasRoot) sc += 22;
      if (hasThird) sc += 26; // 3rd defines major/minor color!
      if (hasFifth) sc += 16;
      if (chord.seventhPc !== null && hasSeventh) sc += 14;

      // Prefer doubling root over 3rd or 7th
      const counts = new Map<number, number>();
      for (const pc of [sPc, aPc, tPc, bPc]) {
        counts.set(pc, (counts.get(pc) ?? 0) + 1);
      }
      if ((counts.get(chord.rootPc) ?? 0) === 2) sc += 8;
      if ((counts.get(chord.thirdPc) ?? 0) > 1) sc -= 5;
      if (chord.seventhPc !== null && (counts.get(chord.seventhPc) ?? 0) > 1) sc -= 12;

      // Comfortable choral ranges: Alto 57..71 (A3..B4), Tenor 50..64 (D3..E4)
      if (a >= 57 && a <= 71) sc += 6;
      if (t >= 50 && t <= 64) sc += 6;

      // Smooth voice-leading from previous chord
      if (prev) {
        const aMove = Math.abs(a - prev.a);
        const tMove = Math.abs(t - prev.t);
        sc -= aMove * 2.4;
        sc -= tMove * 2.4;
        if (aMove > 5) sc -= (aMove - 5) * 3;
        if (tMove > 5) sc -= (tMove - 5) * 3;

        // Avoid parallel perfect 5ths & octaves between outer/adjacent voices when moving
        const pairs: Array<[number, number, number, number]> = [
          [prev.s, sopranoMidi, prev.b, bassMidi],
          [prev.s, sopranoMidi, prev.a, a],
          [prev.a, a, prev.t, t],
          [prev.t, t, prev.b, bassMidi],
        ];
        for (const [u1, u2, l1, l2] of pairs) {
          if (u1 !== u2 && l1 !== l2) {
            const iv1 = (u1 - l1) % 12;
            const iv2 = (u2 - l2) % 12;
            const sameDir = (u2 - u1) * (l2 - l1) > 0;
            if (sameDir && ((iv1 === 7 && iv2 === 7) || (iv1 === 0 && iv2 === 0))) {
              sc -= 14;
            }
          }
        }
      }

      if (sc > bestScore) {
        bestScore = sc;
        bestA = a;
        bestT = t;
      }
    }
  }

  // Final mathematical guarantee: bass <= tenor <= alto <= soprano
  const finalBass = Math.min(bassMidi, sopranoMidi);
  const finalTenor = Math.max(finalBass, Math.min(bestT, sopranoMidi));
  const finalAlto = Math.max(finalTenor, Math.min(bestA, sopranoMidi));

  return { alto: finalAlto, tenor: finalTenor, bass: finalBass };
}

// Cache native-key SATB scores by hymn number + melody reference
const satbNativeCache = new WeakMap<Hymn['melody'], SatbNote[]>();

function buildNativeSatbScore(hymn: Hymn): SatbNote[] {
  const cached = satbNativeCache.get(hymn.melody);
  if (cached) return cached;

  const preferFlat = shouldUseFlatsForKey(hymn.keySignature, 0);
  const signatureAtb = SIGNATURE_SATB_ATB[hymn.number];
  const fallbackChord = defaultTonicChord(hymn.keySignature);
  let activeChordStr = hymn.melody.find((m) => m.chord)?.chord ?? fallbackChord;
  let prev: PrevVoices | null = null;

  const result: SatbNote[] = hymn.melody.map((note, idx) => {
    if (note.chord) activeChordStr = note.chord;
    const beats = note.beats || note.duration || 1;

    if (isRestPitch(note.pitch)) {
      return {
        soprano: 'REST',
        alto: 'REST',
        tenor: 'REST',
        bass: 'REST',
        beats,
        chord: note.chord,
        lyric: note.lyric,
      };
    }

    const sMidi = pitchToMidi(note.pitch);
    if (sMidi === null) {
      return {
        soprano: 'REST',
        alto: 'REST',
        tenor: 'REST',
        bass: 'REST',
        beats,
        chord: note.chord,
        lyric: note.lyric,
      };
    }

    // Use authentic traditional SATB override if available and length matches
    if (signatureAtb && signatureAtb.length === hymn.melody.length) {
      const [aStr, tStr, bStr] = signatureAtb[idx];
      const aM = pitchToMidi(aStr);
      const tM = pitchToMidi(tStr);
      const bM = pitchToMidi(bStr);
      if (aM !== null && tM !== null && bM !== null && bM <= tM && tM <= aM && aM <= sMidi) {
        prev = { s: sMidi, a: aM, t: tM, b: bM };
        return {
          soprano: note.pitch,
          alto: aStr,
          tenor: tStr,
          bass: bStr,
          beats,
          chord: note.chord,
          lyric: note.lyric,
        };
      }
    }

    const parsedChord =
      parseChordTones(activeChordStr) ??
      parseChordTones(fallbackChord) ?? {
        rootPc: 0,
        bassPc: 0,
        thirdPc: 4,
        fifthPc: 7,
        seventhPc: null,
        tones: [0, 4, 7],
      };

    const solved = solveSatbVoicingForNote(sMidi, parsedChord, prev);
    prev = { s: sMidi, a: solved.alto, t: solved.tenor, b: solved.bass };

    return {
      soprano: note.pitch,
      alto: midiToPitchName(solved.alto, preferFlat),
      tenor: midiToPitchName(solved.tenor, preferFlat),
      bass: midiToPitchName(solved.bass, preferFlat),
      beats,
      chord: note.chord,
      lyric: note.lyric,
    };
  });

  satbNativeCache.set(hymn.melody, result);
  return result;
}

/**
 * Returns a complete 4-part SATB choral score (Soprano, Alto, Tenor, Bass)
 * for any of the 645 hymns, optionally transposed by `transposeSemitones` (-5..+5).
 */
export function buildSatbScore(hymn: Hymn, transposeSemitones = 0): SatbNote[] {
  const nativeScore = buildNativeSatbScore(hymn);
  if (transposeSemitones === 0) return nativeScore;

  const preferFlat = shouldUseFlatsForKey(hymn.keySignature, transposeSemitones);
  return nativeScore.map((note) => ({
    soprano: transposePitch(note.soprano, transposeSemitones, preferFlat),
    alto: transposePitch(note.alto, transposeSemitones, preferFlat),
    tenor: transposePitch(note.tenor, transposeSemitones, preferFlat),
    bass: transposePitch(note.bass, transposeSemitones, preferFlat),
    beats: note.beats,
    chord: note.chord ? transposeChord(note.chord, transposeSemitones, preferFlat) : undefined,
    lyric: note.lyric,
  }));
}
