import type { HymnNote } from '../../shared/types';

export type HymnTimbre = 'piano' | 'organ' | 'strings';
export type PlaybackState = 'stopped' | 'playing' | 'paused';

export interface HymnPlayerSnapshot {
  state: PlaybackState;
  noteIndex: number;
  totalNotes: number;
  elapsedBeats: number;
  totalBeats: number;
  currentNote: HymnNote | null;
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
  return (octave + 1) * 12 + pc;
}

export function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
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
  const m = keySignature.trim().match(/^([A-G][#b]?)\s*(Minor|m)?/i);
  if (!m) return { pc: 0, isMinor: false };
  const pc = NOTE_SEMITONES[m[1]] ?? 0;
  const isMinor = Boolean(m[2]);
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

  // Bass note around C3 (48) - B2 (47)
  let bassPc = transposedRoot;
  if (bassPart) {
    const bm = bassPart.trim().match(/^([A-G][#b]?)/);
    if (bm && NOTE_SEMITONES[bm[1]] !== undefined) {
      bassPc = ((NOTE_SEMITONES[bm[1]] + semitones) % 12 + 12) % 12;
    }
  }
  const bassMidi = bassPc >= 7 ? 36 + bassPc : 48 + bassPc; // keep bass rich between G2 (43) and F#3 (54)

  // Voicing in middle register (C3-E4) so it sits warmly under the melody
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
 * Zero-dependency Web Audio API synthesizer tailored for liturgical hymn playback.
 * Supports Grand Piano, Pipe Organ, and Soft Strings/Pad with live tempo,
 * transpose, chord accompaniment, looping, and real-time note cursor notifications.
 */
export class HymnAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private reverbSend: GainNode | null = null;
  private activeNodes: Set<AudioNode> = new Set();

  private notes: HymnNote[] = [];
  private beatOffsets: number[] = [];
  private totalBeats = 0;
  private baseBpm = 92;

  private tempoScale = 1.0; // 0.6 to 1.4
  private transpose = 0; // -5 to +5
  private timbre: HymnTimbre = 'piano';
  private volume = 0.72;
  private loop = false;
  private accompanimentEnabled = true;

  private state: PlaybackState = 'stopped';
  private currentIndex = -1;
  private currentChord: string | null = null;
  private timerId: number | null = null;
  private listeners: Set<(snap: HymnPlayerSnapshot) => void> = new Set();

  public load(notes: HymnNote[], baseBpm: number): void {
    this.stop();
    this.notes = notes;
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
    const elapsedBeats =
      idx >= 0 && idx < this.beatOffsets.length ? this.beatOffsets[idx] : 0;
    return {
      state: this.state,
      noteIndex: idx,
      totalNotes: this.notes.length,
      elapsedBeats,
      totalBeats: this.totalBeats,
      currentNote: note,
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
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.03);
    }
  }

  public setLoop(loop: boolean): void {
    this.loop = loop;
  }

  public setAccompaniment(enabled: boolean): void {
    this.accompanimentEnabled = enabled;
  }

  public play(): void {
    if (this.notes.length === 0) return;
    this.ensureContext();
    if (this.state === 'playing') return;

    const startIdx =
      this.state === 'paused' && this.currentIndex >= 0 && this.currentIndex < this.notes.length
        ? this.currentIndex
        : 0;

    this.state = 'playing';
    this.stepTo(startIdx);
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
    const now = this.ctx.currentTime;
    this.triggerVoice(midi + this.transpose, now, 0.75, 0.45);
    if (this.accompanimentEnabled && chord) {
      const chordMidis = chordToMidiNotes(chord, this.transpose);
      chordMidis.forEach((m, i) => {
        this.triggerVoice(m, now + i * 0.012, 0.8, i === 0 ? 0.16 : 0.11);
      });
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

  private ensureContext(): void {
    if (typeof window === 'undefined') return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;

      // Subtle chapel ambience via damped stereo-like delay network (zero external assets)
      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -16;
      compressor.knee.value = 18;
      compressor.ratio.value = 3;
      compressor.attack.value = 0.005;
      compressor.release.value = 0.15;

      this.reverbSend = this.ctx.createGain();
      this.reverbSend.gain.value = 0.22;

      const delay1 = this.ctx.createDelay(0.5);
      delay1.delayTime.value = 0.11;
      const delay2 = this.ctx.createDelay(0.5);
      delay2.delayTime.value = 0.19;
      const feedback = this.ctx.createGain();
      feedback.gain.value = 0.28;
      const dampFilter = this.ctx.createBiquadFilter();
      dampFilter.type = 'lowpass';
      dampFilter.frequency.value = 2100;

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
      this.ctx.resume().catch(() => {});
    }
  }

  private findLastChordUpTo(index: number): string | null {
    for (let i = index; i >= 0; i--) {
      if (this.notes[i]?.chord) return this.notes[i].chord!;
    }
    return null;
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
      const midi = pitchToMidi(note.pitch);
      if (midi !== null) {
        // Melody voice
        const noteLen = this.timbre === 'organ' ? durSec * 0.96 : durSec * 1.05;
        this.triggerVoice(midi + this.transpose, now, noteLen, 0.44);
      }

      // Accompaniment voice triggered on chord changes or first note
      if (this.accompanimentEnabled && (chordChanged || index === 0) && this.currentChord) {
        const chordDur = this.estimateChordDurationBeats(index) * secondsPerBeat;
        const chordMidis = chordToMidiNotes(this.currentChord, this.transpose);
        chordMidis.forEach((m, i) => {
          const strum = this.timbre === 'piano' ? i * 0.012 : 0;
          const vel = i === 0 ? 0.16 : 0.105;
          this.triggerVoice(m, now + strum, Math.min(chordDur * 0.98, 4.5), vel);
        });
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

    if (this.timbre === 'piano') {
      this.playPianoVoice(freq, startTime, duration, velocity);
    } else if (this.timbre === 'organ') {
      this.playOrganVoice(freq, startTime, duration, velocity);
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
    // Brighter attack settling into warm wooden tone
    filter.frequency.setValueAtTime(Math.min(7200, freq * 7.5), startTime);
    filter.frequency.exponentialRampToValueAtTime(Math.max(900, freq * 2.4), startTime + Math.min(0.65, duration));

    const decayTime = Math.max(duration + 0.45, 0.9);
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(velocity, startTime + 0.012);
    env.gain.exponentialRampToValueAtTime(velocity * 0.42, startTime + Math.min(0.32, duration * 0.6));
    env.gain.exponentialRampToValueAtTime(0.0008, startTime + decayTime);

    // Rich piano harmonic partials
    const partials: Array<{ ratio: number; type: OscillatorType; gain: number; detune?: number }> = [
      { ratio: 1, type: 'triangle', gain: 0.68 },
      { ratio: 1, type: 'sine', gain: 0.34, detune: 2.2 },
      { ratio: 2, type: 'sine', gain: 0.24 },
      { ratio: 3, type: 'sine', gain: 0.09 },
      { ratio: 4, type: 'sine', gain: 0.035 },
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
    filter.frequency.setValueAtTime(3400, startTime);

    const release = 0.16;
    const sustainEnd = startTime + Math.max(0.06, duration);
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(velocity * 0.78, startTime + 0.035);
    env.gain.setValueAtTime(velocity * 0.75, sustainEnd);
    env.gain.exponentialRampToValueAtTime(0.0008, sustainEnd + release);

    // Pipe organ drawbars: 16' (0.5x), 8' (1x), 4' (2x), 2-2/3' (3x), 2' (4x)
    const drawbars: Array<{ ratio: number; gain: number; type: OscillatorType }> = [
      { ratio: 0.5, gain: 0.16, type: 'sine' },
      { ratio: 1, gain: 0.55, type: 'sine' },
      { ratio: 1, gain: 0.18, type: 'triangle' },
      { ratio: 2, gain: 0.28, type: 'sine' },
      { ratio: 3, gain: 0.11, type: 'sine' },
      { ratio: 4, gain: 0.12, type: 'sine' },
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

  private playStringsVoice(freq: number, startTime: number, duration: number, velocity: number): void {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;

    const env = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.Q.value = 0.7;
    filter.frequency.setValueAtTime(900, startTime);
    filter.frequency.linearRampToValueAtTime(1750, startTime + Math.min(0.25, duration * 0.5));
    filter.frequency.linearRampToValueAtTime(1100, startTime + duration + 0.35);

    const attack = Math.min(0.14, duration * 0.35);
    const release = 0.38;
    const sustainEnd = startTime + Math.max(0.08, duration);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(velocity * 0.68, startTime + attack);
    env.gain.setValueAtTime(velocity * 0.64, sustainEnd);
    env.gain.exponentialRampToValueAtTime(0.0008, sustainEnd + release);

    const layers: Array<{ type: OscillatorType; detune: number; gain: number }> = [
      { type: 'sawtooth', detune: -6, gain: 0.24 },
      { type: 'sawtooth', detune: 6, gain: 0.24 },
      { type: 'triangle', detune: 0, gain: 0.42 },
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
