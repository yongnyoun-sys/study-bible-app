import type { HymnNote } from '../../shared/types';
import type { SatbNote, SatbVoice, SatbVoiceMix } from './satbVoicing';

export type HymnTimbre = 'piano' | 'organ' | 'choir' | 'strings';
export type PlaybackState = 'stopped' | 'playing' | 'paused';

export interface HymnPlayerSnapshot {
  state: PlaybackState;
  noteIndex: number;
  totalNotes: number;
  elapsedBeats: number;
  totalBeats: number;
  currentNote: HymnNote | null;
  currentSatbNote: SatbNote | null;
  currentChord: string | null;
}

const NOTE_SEMITONES: Record<string, number> = {
  C: 0,
  'C#': 1,
  Db: 1,
  D: 2,
  'D#': 3,
  Eb: 3,
  E: 4,
  Fb: 4,
  'E#': 5,
  F: 5,
  'F#': 6,
  Gb: 6,
  G: 7,
  'G#': 8,
  Ab: 8,
  A: 9,
  'A#': 10,
  Bb: 10,
  B: 11,
  Cb: 11,
  'B#': 0,
};

const SHARP_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const FLAT_NAMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

// Keys that conventionally use flats
const FLAT_KEY_PCS = new Set([1, 3, 5, 8, 10]); // Db, Eb, F, Ab, Bb

export function isRestPitch(pitch: string | undefined): boolean {
  if (!pitch) return true;
  const p = pitch.trim().toUpperCase();
  return p === 'R' || p === 'REST' || p === '-';
}

export function pitchToMidi(pitch: string): number | null {
  if (isRestPitch(pitch)) return null;
  const match = pitch.trim().match(/^([A-Ga-g])([#b]?)(-?\d)$/);
  if (!match) return null;
  const letter = match[1].toUpperCase();
  const accidental = match[2] || '';
  const octave = parseInt(match[3], 10);
  const pc = NOTE_SEMITONES[`${letter}${accidental}`];
  if (pc === undefined) return null;
  const midi = (octave + 1) * 12 + pc;
  return Number.isFinite(midi) && midi >= 12 && midi <= 115 ? midi : null;
}

export function midiToFreq(midi: number): number {
  const f = 440 * Math.pow(2, (midi - 69) / 12);
  return Number.isFinite(f) ? f : 440;
}

export function midiToPitchName(midi: number, preferFlat = false): string {
  const pc = ((midi % 12) + 12) % 12;
  const octave = Math.floor(midi / 12) - 1;
  const names = preferFlat ? FLAT_NAMES : SHARP_NAMES;
  return `${names[pc]}${octave}`;
}

export function transposePitch(pitch: string, semitones: number, preferFlat = false): string {
  if (isRestPitch(pitch)) return 'REST';
  if (semitones === 0) return pitch;
  const midi = pitchToMidi(pitch);
  if (midi === null) return pitch;
  return midiToPitchName(midi + semitones, preferFlat);
}

export function parseKeyRootPc(keySignature: string): { pc: number; isMinor: boolean } {
  const trimmed = keySignature.trim();
  const m = trimmed.match(/^([A-G][#b]?)(.*)$/);
  if (!m) return { pc: 0, isMinor: false };
  const pc = NOTE_SEMITONES[m[1]] ?? 0;
  const rest = (m[2] || '').trim();
  // Match 'Minor', 'min', or standalone 'm' — NEVER 'Major' / 'Maj'!
  const isMinor = /\bminor\b|\bmin\b/i.test(rest) || /^m(?!aj)/i.test(rest);
  return { pc, isMinor };
}

export function shouldUseFlatsForKey(keySignature: string, semitones = 0): boolean {
  const { pc } = parseKeyRootPc(keySignature);
  const transposedPc = ((pc + semitones) % 12 + 12) % 12;
  return FLAT_KEY_PCS.has(transposedPc);
}

export function transposeKeySignature(keySignature: string, semitones: number): string {
  if (!keySignature) return keySignature;
  const m = keySignature.trim().match(/^([A-G][#b]?)(.*)$/);
  if (!m) return keySignature;
  const pc = NOTE_SEMITONES[m[1]];
  if (pc === undefined) return keySignature;
  const nextPc = ((pc + semitones) % 12 + 12) % 12;
  const useFlat = FLAT_KEY_PCS.has(nextPc);
  const root = useFlat ? FLAT_NAMES[nextPc] : SHARP_NAMES[nextPc];
  return `${root}${m[2]}`;
}

function transposeRootToken(root: string, semitones: number, preferFlat: boolean): string {
  const pc = NOTE_SEMITONES[root];
  if (pc === undefined) return root;
  const nextPc = ((pc + semitones) % 12 + 12) % 12;
  return preferFlat ? FLAT_NAMES[nextPc] : SHARP_NAMES[nextPc];
}

export function transposeChord(chord: string, semitones: number, preferFlat = false): string {
  if (!chord || semitones === 0) return chord;
  return chord
    .split('/')
    .map((part) => {
      const m = part.trim().match(/^([A-G][#b]?)(.*)$/);
      if (!m) return part;
      return `${transposeRootToken(m[1], semitones, preferFlat)}${m[2]}`;
    })
    .join('/');
}

/**
 * Converts a chord symbol (e.g. 'G', 'Em7', 'D7/F#', 'Cmaj7', 'Bb') into warm
 * liturgical MIDI pitches: a bass note in octave 2-3 plus a closed triad/7th in octave 3-4.
 */
export function chordToMidiNotes(chord: string, semitones = 0): number[] {
  if (!chord) return [];
  const [mainPart, bassPart] = chord.split('/');
  const match = mainPart.trim().match(/^([A-G][#b]?)(.*)$/);
  if (!match) return [];

  const rootPc = NOTE_SEMITONES[match[1]];
  if (rootPc === undefined) return [];
  const quality = (match[2] || '').trim();

  const transposedRoot = ((rootPc + semitones) % 12 + 12) % 12;

  let intervals = [0, 4, 7]; // major triad
  if (/^dim7/i.test(quality)) {
    intervals = [0, 3, 6, 9];
  } else if (/^dim/i.test(quality)) {
    intervals = [0, 3, 6];
  } else if (/^aug|\+/.test(quality)) {
    intervals = [0, 4, 8];
  } else if (/^sus4/i.test(quality)) {
    intervals = [0, 5, 7];
  } else if (/^sus2/i.test(quality)) {
    intervals = [0, 2, 7];
  } else if (/^m(?!aj)/i.test(quality)) {
    intervals = [0, 3, 7];
  }

  if (/maj7/i.test(quality)) {
    intervals.push(11);
  } else if (/7/.test(quality) && !/dim7/i.test(quality)) {
    intervals.push(10);
  } else if (/6/.test(quality)) {
    intervals.push(9);
  }

  let bassPc = transposedRoot;
  if (bassPart) {
    const bm = bassPart.trim().match(/^([A-G][#b]?)/);
    if (bm && NOTE_SEMITONES[bm[1]] !== undefined) {
      bassPc = ((NOTE_SEMITONES[bm[1]] + semitones) % 12 + 12) % 12;
    }
  }
  const bassMidi = bassPc >= 7 ? 36 + bassPc : 48 + bassPc;

  const voicingBase = 48 + transposedRoot;
  const upper = intervals.map((iv) => {
    let m = voicingBase + iv;
    while (m > 64) m -= 12;
    while (m < 50) m += 12;
    return m;
  });

  const unique = new Set<number>([bassMidi, ...upper]);
  return Array.from(unique).sort((a, b) => a - b);
}

/**
 * Generates an 8-measure liturgical Piano/Organ chord-progression accompaniment
 * in the exact key & time signature of any hymn whose copyrighted melody is not bundled.
 */
export function generateLiturgicalAccompaniment(
  hymnNumber: number,
  keySignature: string,
  timeSignature: string
): HymnNote[] {
  const { pc, isMinor } = parseKeyRootPc(keySignature);
  const preferFlat = FLAT_KEY_PCS.has(pc);
  const root = (offset: number) => {
    const p = ((pc + offset) % 12 + 12) % 12;
    return preferFlat ? FLAT_NAMES[p] : SHARP_NAMES[p];
  };
  const pitch = (semitoneFromTonic: number, baseOctave = 4) => {
    let m = (baseOctave + 1) * 12 + pc + semitoneFromTonic;
    while (m > 74) m -= 12;
    while (m < 60) m += 12;
    return midiToPitchName(m, preferFlat);
  };

  const I = isMinor ? `${root(0)}m` : root(0);
  const IV = isMinor ? `${root(5)}m` : root(5);
  const V7 = `${root(7)}7`;
  const vi = isMinor ? root(8) : `${root(9)}m`;
  const ii = isMinor ? `${root(2)}dim` : `${root(2)}m`;

  const isTriple = timeSignature.startsWith('3') || timeSignature.startsWith('6');
  const styleVariant = hymnNumber % 3;

  if (isTriple) {
    const degs =
      styleVariant === 0
        ? [
            [0, 2, I], [4, 1, undefined], [5, 2, IV], [4, 1, undefined],
            [2, 2, V7], [4, 1, undefined], [0, 3, I],
            [4, 2, I], [7, 1, undefined], [9, 2, vi], [7, 1, undefined],
            [5, 2, IV], [4, 1, V7], [0, 3, I],
          ]
        : [
            [4, 2, I], [2, 1, undefined], [0, 2, I], [4, 1, undefined],
            [5, 2, IV], [7, 1, undefined], [4, 3, I],
            [7, 2, V7], [5, 1, undefined], [4, 2, I], [2, 1, ii],
            [2, 2, V7], [4, 1, undefined], [0, 3, I],
          ];
    return degs.map(([semi, beats, chord]) => {
      const note: HymnNote = {
        pitch: pitch(semi as number),
        beats: beats as number,
      };
      if (chord) note.chord = chord as string;
      return note;
    });
  }

  const majorDegs: Array<[number, number, string | undefined]> =
    styleVariant === 0
      ? [
          [0, 2, I], [4, 2, undefined], [5, 2, IV], [4, 2, I],
          [2, 2, ii], [7, 2, V7], [4, 4, I],
          [7, 2, I], [9, 2, vi], [5, 2, IV], [4, 2, I],
          [2, 2, V7], [2, 2, V7], [0, 4, I],
        ]
      : styleVariant === 1
        ? [
            [4, 2, I], [4, 1, undefined], [5, 1, undefined], [7, 2, I], [5, 2, IV],
            [4, 2, I], [2, 2, V7], [0, 4, I],
            [5, 2, IV], [4, 2, I], [2, 2, ii], [4, 2, I],
            [5, 2, IV], [2, 2, V7], [0, 4, I],
          ]
        : [
            [0, 1, I], [4, 1, undefined], [7, 2, I], [9, 2, vi], [7, 2, I],
            [5, 2, IV], [4, 2, I], [2, 4, V7],
            [4, 2, I], [5, 2, IV], [7, 2, I], [4, 2, vi],
            [2, 2, V7], [4, 1, undefined], [2, 1, undefined], [0, 4, I],
          ];

  const minorDegs: Array<[number, number, string | undefined]> = [
    [0, 2, I], [3, 2, undefined], [5, 2, IV], [3, 2, I],
    [2, 2, V7], [7, 2, V7], [3, 4, I],
    [7, 2, I], [8, 2, vi], [5, 2, IV], [3, 2, I],
    [2, 2, V7], [-1, 2, V7], [0, 4, I],
  ];

  const chosen = isMinor ? minorDegs : majorDegs;
  return chosen.map(([semi, beats, chord]) => {
    const note: HymnNote = {
      pitch: pitch(semi),
      beats,
    };
    if (chord) note.chord = chord;
    return note;
  });
}

/**
 * Zero-dependency Web Audio API 4-Part SATB Hymnal Synthesizer.
 * Supports true Soprano, Alto, Tenor, and Bass multi-voice playback with
 * per-voice mute/unmute, solo rehearsal mode, and Piano/Organ/Choir/Strings timbres.
 * Gesture-safe for Chrome, Safari, Edge, and file:// standalone HTML.
 */
export class HymnAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private reverbSend: GainNode | null = null;
  private activeNodes: Set<AudioNode> = new Set();

  private notes: HymnNote[] = [];
  private satbNotes: SatbNote[] = [];
  private beatOffsets: number[] = [];
  private totalBeats = 0;
  private baseBpm = 92;

  private tempoScale = 1.0; // 0.6 to 1.4
  private transpose = 0; // -5 to +5
  private timbre: HymnTimbre = 'piano';
  private volume = 0.85;
  private loop = false;
  private accompanimentEnabled = true;

  private voiceMix: SatbVoiceMix = {
    soprano: true,
    alto: true,
    tenor: true,
    bass: true,
  };
  private soloVoice: SatbVoice | null = null;

  private state: PlaybackState = 'stopped';
  private currentIndex = -1;
  private currentChord: string | null = null;
  private timerId: number | null = null;
  private listeners: Set<(snap: HymnPlayerSnapshot) => void> = new Set();

  public load(notes: HymnNote[], baseBpm: number): void {
    this.stop();
    this.notes = notes;
    this.satbNotes = [];
    this.baseBpm = Math.max(40, Math.min(180, baseBpm || 92));
    this.beatOffsets = [];
    let acc = 0;
    for (const n of notes) {
      this.beatOffsets.push(acc);
      acc += n.beats || n.duration || 1;
    }
    this.totalBeats = acc;
    this.currentIndex = -1;
    this.currentChord = notes.find((n) => n.chord)?.chord ?? null;
    this.emit();
  }

  public loadSatb(satbNotes: SatbNote[], baseBpm: number): void {
    this.stop();
    this.satbNotes = satbNotes;
    this.notes = satbNotes.map((s) => ({
      pitch: s.soprano,
      beats: s.beats,
      chord: s.chord,
      lyric: s.lyric,
    }));
    this.baseBpm = Math.max(40, Math.min(180, baseBpm || 92));
    this.beatOffsets = [];
    let acc = 0;
    for (const n of satbNotes) {
      this.beatOffsets.push(acc);
      acc += n.beats || 1;
    }
    this.totalBeats = acc;
    this.currentIndex = -1;
    this.currentChord = satbNotes.find((n) => n.chord)?.chord ?? null;
    this.emit();
  }

  public subscribe(listener: (snap: HymnPlayerSnapshot) => void): () => void {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => {
      this.listeners.delete(listener);
    };
  }

  public getSnapshot(): HymnPlayerSnapshot {
    const idx = this.currentIndex;
    const note = idx >= 0 && idx < this.notes.length ? this.notes[idx] : null;
    const satb = idx >= 0 && idx < this.satbNotes.length ? this.satbNotes[idx] : null;
    const elapsedBeats =
      idx >= 0 && idx < this.beatOffsets.length ? this.beatOffsets[idx] : 0;
    return {
      state: this.state,
      noteIndex: idx,
      totalNotes: this.notes.length,
      elapsedBeats,
      totalBeats: this.totalBeats,
      currentNote: note,
      currentSatbNote: satb,
      currentChord: this.currentChord,
    };
  }

  public setTempoScale(scale: number): void {
    this.tempoScale = Math.max(0.6, Math.min(1.4, scale));
  }

  public setTranspose(semitones: number): void {
    this.transpose = Math.max(-5, Math.min(5, Math.round(semitones)));
  }

  public setTimbre(timbre: HymnTimbre): void {
    this.timbre = timbre;
  }

  public setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.025);
    }
  }

  public setLoop(loop: boolean): void {
    this.loop = loop;
  }

  public setAccompaniment(enabled: boolean): void {
    this.accompanimentEnabled = enabled;
  }

  public setVoiceMix(mix: SatbVoiceMix): void {
    this.voiceMix = { ...mix };
  }

  public setVoiceEnabled(voice: SatbVoice, enabled: boolean): void {
    this.voiceMix = { ...this.voiceMix, [voice]: enabled };
  }

  public setSoloVoice(voice: SatbVoice | null): void {
    this.soloVoice = voice;
  }

  public play(): void {
    if (this.notes.length === 0) return;
    const resumePromise = this.ensureContext();
    if (this.state === 'playing') return;

    const startIdx =
      this.state === 'paused' && this.currentIndex >= 0 && this.currentIndex < this.notes.length
        ? this.currentIndex
        : 0;

    this.state = 'playing';

    if (resumePromise && this.ctx && this.ctx.state === 'suspended') {
      let started = false;
      const begin = () => {
        if (started || this.state !== 'playing') return;
        started = true;
        this.stepTo(startIdx);
      };
      resumePromise.then(begin).catch(begin);
      window.setTimeout(begin, 60);
    } else {
      this.stepTo(startIdx);
    }
  }

  public pause(): void {
    if (this.state !== 'playing') return;
    this.clearTimer();
    this.fadeOutActiveVoices();
    this.state = 'paused';
    this.emit();
  }

  public stop(): void {
    this.clearTimer();
    this.fadeOutActiveVoices();
    this.state = 'stopped';
    this.currentIndex = -1;
    this.currentChord = this.notes.find((n) => n.chord)?.chord ?? null;
    this.emit();
  }

  public seek(noteIndex: number): void {
    if (this.notes.length === 0) return;
    const clamped = Math.max(0, Math.min(this.notes.length - 1, noteIndex));
    this.currentChord = this.findLastChordUpTo(clamped);

    if (this.state === 'playing') {
      this.clearTimer();
      this.stepTo(clamped);
    } else {
      this.currentIndex = clamped;
      this.emit();
    }
  }

  public previewNote(pitch: string, chord?: string): void {
    if (isRestPitch(pitch)) return;
    this.ensureContext();
    const midi = pitchToMidi(pitch);
    if (midi === null || !this.ctx) return;
    const now = this.ctx.currentTime + 0.01;
    this.triggerVoice(midi + this.transpose, now, 0.85, 0.65);
    if (this.accompanimentEnabled && chord) {
      const chordMidis = chordToMidiNotes(chord, this.transpose);
      chordMidis.forEach((m, i) => {
        this.triggerVoice(m, now + i * 0.015, 0.9, i === 0 ? 0.25 : 0.17);
      });
    }
  }

  /**
   * Previews all currently enabled SATB voices of a chord column synchronously inside a click gesture.
   */
  public previewSatbNote(note: SatbNote): void {
    if (isRestPitch(note.soprano)) return;
    this.ensureContext();
    if (!this.ctx) return;
    const now = this.ctx.currentTime + 0.01;
    this.triggerSatbChord(note, now, 0.95);
  }

  /**
   * Plays a warm 4-voice SATB tonic arpeggio chord so users can verify speaker audio immediately.
   */
  public playTestChord(keySignature = 'G Major'): void {
    this.ensureContext();
    if (!this.ctx) return;
    const { pc, isMinor } = parseKeyRootPc(keySignature);
    const rootPc = ((pc + this.transpose) % 12 + 12) % 12;
    const bassMidi = 48 + rootPc - (rootPc >= 7 ? 12 : 0); // G2..F#3
    const tenorMidi = 48 + rootPc + (isMinor ? 3 : 4);
    const altoMidi = 48 + rootPc + 7;
    const sopranoMidi = 60 + rootPc;

    const voices: Array<{ v: SatbVoice; midi: number; vel: number }> = [
      { v: 'bass', midi: bassMidi, vel: 0.42 },
      { v: 'tenor', midi: tenorMidi, vel: 0.36 },
      { v: 'alto', midi: altoMidi, vel: 0.38 },
      { v: 'soprano', midi: sopranoMidi, vel: 0.56 },
    ];

    const now = this.ctx.currentTime + 0.02;
    let step = 0;
    for (const item of voices) {
      if (!this.voiceMix[item.v]) continue;
      const gain =
        this.soloVoice === null
          ? item.vel
          : this.soloVoice === item.v
            ? 0.72
            : 0.14;
      this.triggerVoice(item.midi, now + step * 0.06, 1.15, gain);
      step += 1;
    }
  }

  public dispose(): void {
    this.stop();
    this.listeners.clear();
    if (this.ctx) {
      try {
        this.ctx.close();
      } catch {
        // ignore close errors
      }
      this.ctx = null;
      this.masterGain = null;
      this.reverbSend = null;
    }
  }

  private ensureContext(): Promise<void> | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;

      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -8;
      compressor.knee.value = 14;
      compressor.ratio.value = 3.5;
      compressor.attack.value = 0.004;
      compressor.release.value = 0.12;

      this.reverbSend = this.ctx.createGain();
      this.reverbSend.gain.value = 0.24;

      const delay1 = this.ctx.createDelay(0.5);
      delay1.delayTime.value = 0.11;
      const delay2 = this.ctx.createDelay(0.5);
      delay2.delayTime.value = 0.19;
      const feedback = this.ctx.createGain();
      feedback.gain.value = 0.26;
      const dampFilter = this.ctx.createBiquadFilter();
      dampFilter.type = 'lowpass';
      dampFilter.frequency.value = 2400;

      this.reverbSend.connect(delay1);
      delay1.connect(dampFilter);
      dampFilter.connect(delay2);
      delay2.connect(feedback);
      feedback.connect(delay1);
      dampFilter.connect(this.masterGain);
      delay2.connect(this.masterGain);

      this.masterGain.connect(compressor);
      compressor.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      try {
        const silent = this.ctx.createBuffer(1, 1, this.ctx.sampleRate);
        const src = this.ctx.createBufferSource();
        src.buffer = silent;
        src.connect(this.ctx.destination);
        src.start(0);
      } catch {
        // ignore unlock errors
      }
      return this.ctx.resume();
    }
    return null;
  }

  private findLastChordUpTo(index: number): string | null {
    for (let i = index; i >= 0; i--) {
      if (this.notes[i]?.chord) return this.notes[i].chord!;
    }
    return null;
  }

  private getVoiceVelocity(voice: SatbVoice): number {
    if (!this.voiceMix[voice]) return 0;

    // If user muted harmony via accompaniment toggle (while not soloing an inner/bass voice)
    if (!this.accompanimentEnabled && voice !== 'soprano' && this.soloVoice !== voice) {
      return 0;
    }

    if (this.soloVoice !== null) {
      return this.soloVoice === voice ? 0.76 : 0.14;
    }

    switch (voice) {
      case 'soprano':
        return 0.56;
      case 'bass':
        return 0.45;
      case 'alto':
        return 0.36;
      case 'tenor':
        return 0.34;
    }
  }

  private triggerSatbChord(satb: SatbNote, startTime: number, duration: number): void {
    const voices: Array<{ v: SatbVoice; pitch: string; strumIdx: number }> = [
      { v: 'bass', pitch: satb.bass, strumIdx: 0 },
      { v: 'tenor', pitch: satb.tenor, strumIdx: 1 },
      { v: 'alto', pitch: satb.alto, strumIdx: 2 },
      { v: 'soprano', pitch: satb.soprano, strumIdx: 3 },
    ];

    const seenMidi = new Set<number>();
    for (const item of voices) {
      const vel = this.getVoiceVelocity(item.v);
      if (vel <= 0 || isRestPitch(item.pitch)) continue;
      const midi = pitchToMidi(item.pitch);
      if (midi === null) continue;
      const shifted = midi + this.transpose;

      // Slight piano arpeggiation warmth for chordal clarity; simultaneous for organ/choir/strings
      const offset = this.timbre === 'piano' ? item.strumIdx * 0.008 : 0;
      const effectiveVel = seenMidi.has(shifted) ? vel * 0.6 : vel;
      seenMidi.add(shifted);

      this.triggerVoice(shifted, startTime + offset, duration, effectiveVel);
    }
  }

  private stepTo(index: number): void {
    if (this.state !== 'playing') return;
    if (index >= this.notes.length) {
      if (this.loop) {
        this.stepTo(0);
      } else {
        this.stop();
      }
      return;
    }

    this.currentIndex = index;
    const note = this.notes[index];
    const satb = index < this.satbNotes.length ? this.satbNotes[index] : null;
    const beats = note.beats || note.duration || 1;
    const effectiveBpm = this.baseBpm * this.tempoScale;
    const secondsPerBeat = 60 / effectiveBpm;
    const durSec = Math.max(0.08, beats * secondsPerBeat);

    const chordChanged = Boolean(note.chord);
    if (note.chord) {
      this.currentChord = note.chord;
    } else if (!this.currentChord) {
      this.currentChord = this.findLastChordUpTo(index);
    }

    this.emit();

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime + 0.015;
      const noteLen =
        this.timbre === 'organ' || this.timbre === 'choir'
          ? durSec * 0.96
          : durSec * 1.05;

      if (satb) {
        this.triggerSatbChord(satb, now, noteLen);
      } else {
        // Legacy fallback if load() was called without SATB
        const midi = pitchToMidi(note.pitch);
        if (midi !== null) {
          this.triggerVoice(midi + this.transpose, now, noteLen, 0.72);
        }
        if (this.accompanimentEnabled && (chordChanged || index === 0) && this.currentChord) {
          const chordDur = this.estimateChordDurationBeats(index) * secondsPerBeat;
          const chordMidis = chordToMidiNotes(this.currentChord, this.transpose);
          chordMidis.forEach((m, i) => {
            const strum = this.timbre === 'piano' ? i * 0.012 : 0;
            this.triggerVoice(m, now + strum, Math.min(chordDur * 0.98, 4.5), i === 0 ? 0.25 : 0.175);
          });
        }
      }
    }

    this.clearTimer();
    this.timerId = window.setTimeout(() => {
      this.stepTo(index + 1);
    }, Math.round(durSec * 1000));
  }

  private estimateChordDurationBeats(startIdx: number): number {
    let beats = this.notes[startIdx]?.beats || 1;
    for (let i = startIdx + 1; i < this.notes.length; i++) {
      if (this.notes[i].chord) break;
      beats += this.notes[i].beats || 1;
      if (beats >= 6) break;
    }
    return beats;
  }

  private triggerVoice(midi: number, startTime: number, duration: number, velocity: number): void {
    if (!this.ctx || !this.masterGain) return;
    const freq = midiToFreq(midi);
    if (!Number.isFinite(freq) || freq < 20 || freq > 16000) return;

    if (this.timbre === 'piano') {
      this.playPianoVoice(freq, startTime, duration, velocity);
    } else if (this.timbre === 'organ') {
      this.playOrganVoice(freq, startTime, duration, velocity);
    } else if (this.timbre === 'choir') {
      this.playChoirVoice(freq, startTime, duration, velocity);
    } else {
      this.playStringsVoice(freq, startTime, duration, velocity);
    }
  }

  private playPianoVoice(freq: number, startTime: number, duration: number, velocity: number): void {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;

    const env = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(7600, freq * 8), startTime);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(1100, freq * 2.8),
      startTime + Math.min(0.65, duration)
    );

    const decayTime = Math.max(duration + 0.5, 0.95);
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(velocity, startTime + 0.01);
    env.gain.exponentialRampToValueAtTime(
      Math.max(0.001, velocity * 0.48),
      startTime + Math.min(0.35, duration * 0.65)
    );
    env.gain.exponentialRampToValueAtTime(0.0008, startTime + decayTime);

    const partials: Array<{ ratio: number; type: OscillatorType; gain: number; detune?: number }> = [
      { ratio: 1, type: 'triangle', gain: 0.72 },
      { ratio: 1, type: 'sine', gain: 0.36, detune: 2.0 },
      { ratio: 2, type: 'sine', gain: 0.24 },
      { ratio: 3, type: 'sine', gain: 0.09 },
    ];

    filter.connect(env);
    env.connect(this.masterGain);
    if (this.reverbSend) env.connect(this.reverbSend);

    const stopAt = startTime + decayTime + 0.05;
    this.activeNodes.add(env);

    for (const p of partials) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = p.type;
      osc.frequency.setValueAtTime(freq * p.ratio, startTime);
      if (p.detune) osc.detune.setValueAtTime(p.detune, startTime);
      g.gain.value = p.gain;
      osc.connect(g);
      g.connect(filter);
      osc.start(startTime);
      osc.stop(stopAt);
      osc.onended = () => {
        this.activeNodes.delete(env);
        try {
          osc.disconnect();
          g.disconnect();
        } catch {
          // ignore
        }
      };
    }
  }

  private playOrganVoice(freq: number, startTime: number, duration: number, velocity: number): void {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;

    const env = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(3600, startTime);

    const release = 0.15;
    const sustainEnd = startTime + Math.max(0.06, duration);
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(velocity * 0.78, startTime + 0.03);
    env.gain.setValueAtTime(velocity * 0.74, sustainEnd);
    env.gain.exponentialRampToValueAtTime(0.0008, sustainEnd + release);

    const drawbars: Array<{ ratio: number; gain: number; type: OscillatorType }> = [
      { ratio: 1, gain: 0.58, type: 'sine' },
      { ratio: 1, gain: 0.2, type: 'triangle' },
      { ratio: 2, gain: 0.28, type: 'sine' },
      { ratio: 3, gain: 0.1, type: 'sine' },
      { ratio: 4, gain: 0.1, type: 'sine' },
    ];

    filter.connect(env);
    env.connect(this.masterGain);
    if (this.reverbSend) env.connect(this.reverbSend);

    const stopAt = sustainEnd + release + 0.04;
    this.activeNodes.add(env);

    for (const d of drawbars) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = d.type;
      osc.frequency.setValueAtTime(freq * d.ratio, startTime);
      g.gain.value = d.gain;
      osc.connect(g);
      g.connect(filter);
      osc.start(startTime);
      osc.stop(stopAt);
      osc.onended = () => {
        this.activeNodes.delete(env);
        try {
          osc.disconnect();
          g.disconnect();
        } catch {
          // ignore
        }
      };
    }
  }

  /**
   * Warm Sanctuary Choir Organ blend (formant-filtered choral voices + soft diapason organ).
   */
  private playChoirVoice(freq: number, startTime: number, duration: number, velocity: number): void {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;

    const env = ctx.createGain();
    const formant = ctx.createBiquadFilter();
    formant.type = 'bandpass';
    formant.frequency.setValueAtTime(Math.min(1800, Math.max(550, freq * 2.2)), startTime);
    formant.Q.value = 1.1;

    const warmth = ctx.createBiquadFilter();
    warmth.type = 'lowpass';
    warmth.frequency.setValueAtTime(2200, startTime);

    const attack = Math.min(0.09, duration * 0.28);
    const release = 0.24;
    const sustainEnd = startTime + Math.max(0.08, duration);
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(velocity * 0.78, startTime + attack);
    env.gain.setValueAtTime(velocity * 0.72, sustainEnd);
    env.gain.exponentialRampToValueAtTime(0.0008, sustainEnd + release);

    const voices: Array<{ type: OscillatorType; detune: number; gain: number; viaFormant: boolean }> = [
      { type: 'triangle', detune: -4, gain: 0.48, viaFormant: false },
      { type: 'sine', detune: 3, gain: 0.34, viaFormant: false },
      { type: 'sawtooth', detune: -6, gain: 0.24, viaFormant: true },
      { type: 'sawtooth', detune: 6, gain: 0.24, viaFormant: true },
    ];

    formant.connect(env);
    warmth.connect(env);
    env.connect(this.masterGain);
    if (this.reverbSend) env.connect(this.reverbSend);

    const stopAt = sustainEnd + release + 0.05;
    this.activeNodes.add(env);

    for (const v of voices) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = v.type;
      osc.frequency.setValueAtTime(freq, startTime);
      osc.detune.setValueAtTime(v.detune, startTime);
      g.gain.value = v.gain;
      osc.connect(g);
      g.connect(v.viaFormant ? formant : warmth);
      osc.start(startTime);
      osc.stop(stopAt);
      osc.onended = () => {
        this.activeNodes.delete(env);
        try {
          osc.disconnect();
          g.disconnect();
        } catch {
          // ignore
        }
      };
    }
  }

  private playStringsVoice(freq: number, startTime: number, duration: number, velocity: number): void {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;

    const env = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.Q.value = 0.7;
    filter.frequency.setValueAtTime(1000, startTime);
    filter.frequency.linearRampToValueAtTime(1950, startTime + Math.min(0.25, duration * 0.5));
    filter.frequency.linearRampToValueAtTime(1200, startTime + duration + 0.35);

    const attack = Math.min(0.13, duration * 0.32);
    const release = 0.35;
    const sustainEnd = startTime + Math.max(0.08, duration);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(velocity * 0.7, startTime + attack);
    env.gain.setValueAtTime(velocity * 0.65, sustainEnd);
    env.gain.exponentialRampToValueAtTime(0.0008, sustainEnd + release);

    const layers: Array<{ type: OscillatorType; detune: number; gain: number }> = [
      { type: 'sawtooth', detune: -6, gain: 0.25 },
      { type: 'sawtooth', detune: 6, gain: 0.25 },
      { type: 'triangle', detune: 0, gain: 0.45 },
    ];

    filter.connect(env);
    env.connect(this.masterGain);
    if (this.reverbSend) env.connect(this.reverbSend);

    const stopAt = sustainEnd + release + 0.05;
    this.activeNodes.add(env);

    for (const l of layers) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = l.type;
      osc.frequency.setValueAtTime(freq, startTime);
      osc.detune.setValueAtTime(l.detune, startTime);
      g.gain.value = l.gain;
      osc.connect(g);
      g.connect(filter);
      osc.start(startTime);
      osc.stop(stopAt);
      osc.onended = () => {
        this.activeNodes.delete(env);
        try {
          osc.disconnect();
          g.disconnect();
        } catch {
          // ignore
        }
      };
    }
  }

  private fadeOutActiveVoices(): void {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    for (const node of this.activeNodes) {
      if (node instanceof GainNode) {
        try {
          node.gain.cancelScheduledValues(now);
          node.gain.setTargetAtTime(0.0001, now, 0.025);
        } catch {
          // ignore
        }
      }
    }
    this.activeNodes.clear();
  }

  private clearTimer(): void {
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  private emit(): void {
    const snap = this.getSnapshot();
    for (const l of this.listeners) {
      l(snap);
    }
  }
}
