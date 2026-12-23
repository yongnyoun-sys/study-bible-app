import React from 'react';
import {
  Play,
  Pause,
  Square,
  SkipBack,
  Repeat,
  Volume2,
  VolumeX,
  Piano,
  Music,
  Music2,
  Minus,
  Plus,
  RotateCcw,
  Radio,
  ExternalLink,
  Headphones,
  Layers,
} from 'lucide-react';
import type { Hymn, UiLanguage } from '../../../shared/types';
import { t } from '../../lib/i18n';
import {
  type HymnTimbre,
  type HymnPlayerSnapshot,
  isRestPitch,
  transposeChord,
  transposeKeySignature,
  transposePitch,
  shouldUseFlatsForKey,
} from '../../lib/hymnAudio';
import type { SatbVoice, SatbVoiceMix } from '../../lib/satbVoicing';
import { SATB_VOICE_COLORS } from './SheetNotationView';

export interface HymnPlayerProps {
  hymn: Hymn;
  lang: UiLanguage;
  isFullScore: boolean;
  snapshot: HymnPlayerSnapshot;
  timbre: HymnTimbre;
  tempoScale: number;
  transpose: number;
  volume: number;
  loop: boolean;
  accompaniment: boolean;
  voiceMix: SatbVoiceMix;
  soloVoice: SatbVoice | null;
  onPlay: () => void;
  onPause: () => void;
  onStop: () => void;
  onSeek: (noteIndex: number) => void;
  onTestSound: () => void;
  onTimbreChange: (timbre: HymnTimbre) => void;
  onTempoScaleChange: (scale: number) => void;
  onTransposeChange: (semitones: number) => void;
  onVolumeChange: (volume: number) => void;
  onLoopToggle: () => void;
  onAccompanimentToggle: () => void;
  onToggleVoice: (voice: SatbVoice) => void;
  onSoloVoiceChange: (voice: SatbVoice | null) => void;
  onEnableAllVoices: () => void;
}

const VOICE_ITEMS: Array<{ id: SatbVoice; code: string; labelEn: string; labelKo: string }> = [
  { id: 'soprano', code: 'S', labelEn: 'Soprano', labelKo: '소프라노' },
  { id: 'alto', code: 'A', labelEn: 'Alto', labelKo: '알토' },
  { id: 'tenor', code: 'T', labelEn: 'Tenor', labelKo: '테너' },
  { id: 'bass', code: 'B', labelEn: 'Bass', labelKo: '베이스' },
];

export const HymnPlayer: React.FC<HymnPlayerProps> = ({
  hymn,
  lang,
  isFullScore,
  snapshot,
  timbre,
  tempoScale,
  transpose,
  volume,
  loop,
  accompaniment,
  voiceMix,
  soloVoice,
  onPlay,
  onPause,
  onStop,
  onSeek,
  onTestSound,
  onTimbreChange,
  onTempoScaleChange,
  onTransposeChange,
  onVolumeChange,
  onLoopToggle,
  onAccompanimentToggle,
  onToggleVoice,
  onSoloVoiceChange,
  onEnableAllVoices,
}) => {
  const isPlaying = snapshot.state === 'playing';
  const isPaused = snapshot.state === 'paused';
  const preferFlat = shouldUseFlatsForKey(hymn.keySignature, transpose);

  const effectiveBpm = Math.round(hymn.tempo * tempoScale);
  const transposedKey = transposeKeySignature(hymn.keySignature, transpose);

  const progressPct =
    snapshot.totalBeats > 0 && snapshot.noteIndex >= 0
      ? Math.min(100, (snapshot.elapsedBeats / snapshot.totalBeats) * 100)
      : 0;

  const activeSatb = snapshot.currentSatbNote;
  const formatVoicePitch = (raw: string | undefined): string => {
    if (!raw || isRestPitch(raw)) return '—';
    return transposePitch(raw, transpose, preferFlat);
  };

  const liveS = formatVoicePitch(activeSatb?.soprano ?? snapshot.currentNote?.pitch);
  const liveA = formatVoicePitch(activeSatb?.alto);
  const liveT = formatVoicePitch(activeSatb?.tenor);
  const liveB = formatVoicePitch(activeSatb?.bass);

  const activeChord = snapshot.currentChord
    ? transposeChord(snapshot.currentChord, transpose, preferFlat)
    : null;

  const allFourActive =
    voiceMix.soprano && voiceMix.alto && voiceMix.tenor && voiceMix.bass && soloVoice === null;

  const youtubeUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
    `새찬송가 ${hymn.number}장 ${hymn.titleKo}`
  )}`;

  const handleScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    const idx = parseInt(e.target.value, 10);
    if (!Number.isNaN(idx)) {
      onSeek(idx);
    }
  };

  const timbreOptions: Array<{
    id: HymnTimbre;
    labelEn: string;
    labelKo: string;
    icon: React.ReactElement;
  }> = [
    { id: 'piano', labelEn: t('hymns.piano', 'en'), labelKo: t('hymns.piano', 'ko'), icon: <Piano size={13} /> },
    { id: 'organ', labelEn: t('hymns.organ', 'en'), labelKo: t('hymns.organ', 'ko'), icon: <Music size={13} /> },
    { id: 'choir', labelEn: 'Choir', labelKo: '합창', icon: <Layers size={13} /> },
    { id: 'strings', labelEn: 'Strings', labelKo: '스트링', icon: <Radio size={13} /> },
  ];

  return (
    <div className="rounded-xl border border-border bg-elevated/80 p-3.5 sm:p-4 shadow-parchment space-y-3">
      {/* Status & Mode Banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-border/60 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-semibold ${
              isFullScore
                ? 'bg-burgundy-soft text-burgundy'
                : 'bg-gold-soft text-burgundy'
            }`}
          >
            <span>{isFullScore ? '♪' : '♫'}</span>
            <span>
              {isFullScore
                ? lang === 'ko'
                  ? '4성부 (SATB) 악보 · 반주'
                  : '4-Part SATB Score & Audio'
                : lang === 'ko'
                  ? `${transposedKey} 4성부 코드 반주`
                  : `4-Part SATB Accompaniment (${transposedKey})`}
            </span>
          </span>

          {isPlaying && (
            <span className="inline-flex items-end gap-0.5 h-3.5 px-1.5" aria-label="Playing audio">
              <span className="w-1 h-2 bg-burgundy rounded-full animate-bounce" />
              <span className="w-1 h-3.5 bg-gold rounded-full animate-pulse" />
              <span className="w-1 h-2.5 bg-burgundy rounded-full animate-bounce" />
              <span className="ml-1 text-[11px] font-semibold text-burgundy">
                {lang === 'ko' ? '재생 중' : 'Playing'}
              </span>
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={onTestSound}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-border bg-surface hover:bg-subtle text-[11px] font-medium text-ink-secondary transition-colors"
            title={lang === 'ko' ? '4성부 화음 테스트로 스피커 소리 확인' : 'Play a 4-part test chord to verify speaker audio'}
          >
            <Headphones size={12} className="text-gold" />
            <span>{lang === 'ko' ? '소리 테스트' : 'Test Sound'}</span>
          </button>

          <a
            href={youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-burgundy/30 bg-surface hover:bg-burgundy-soft text-[11px] font-medium text-burgundy transition-colors"
            title={
              lang === 'ko'
                ? `유튜브에서 새찬송가 ${hymn.number}장 찬양 듣기`
                : `Listen to Korean Hymn #${hymn.number} on YouTube`
            }
          >
            <span>{lang === 'ko' ? `유튜브 (${hymn.number}장)` : `YouTube (#${hymn.number})`}</span>
            <ExternalLink size={11} />
          </a>
        </div>
      </div>

      {/* Top Transport & Instrument Timbre Row */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={isPlaying ? onPause : onPlay}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-burgundy hover:bg-burgundy-hover text-white text-sm font-medium shadow-sm transition-colors"
            title={isPlaying ? t('hymns.pause', lang) : t('hymns.play', lang)}
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            <span>
              {isPlaying
                ? t('hymns.pause', lang)
                : isPaused
                  ? lang === 'ko'
                    ? '이어서 재생'
                    : 'Resume'
                  : isFullScore
                    ? t('hymns.play', lang)
                    : lang === 'ko'
                      ? '4성부 재생'
                      : 'Play 4-Part'}
            </span>
          </button>

          <button
            type="button"
            onClick={onStop}
            disabled={snapshot.state === 'stopped'}
            className="p-2 rounded-lg border border-border bg-surface hover:bg-subtle text-ink-secondary disabled:opacity-40 transition-colors"
            title={t('hymns.stop', lang)}
          >
            <Square size={15} />
          </button>

          <button
            type="button"
            onClick={() => onSeek(0)}
            className="p-2 rounded-lg border border-border bg-surface hover:bg-subtle text-ink-secondary transition-colors"
            title={lang === 'ko' ? '처음부터' : 'Restart'}
          >
            <SkipBack size={15} />
          </button>

          <button
            type="button"
            onClick={onLoopToggle}
            className={`p-2 rounded-lg border transition-colors ${
              loop
                ? 'border-gold bg-gold-soft text-burgundy font-medium'
                : 'border-border bg-surface hover:bg-subtle text-ink-muted'
            }`}
            title={lang === 'ko' ? '반복 재생' : 'Loop hymn'}
          >
            <Repeat size={15} />
          </button>

          <button
            type="button"
            onClick={onAccompanimentToggle}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
              accompaniment
                ? 'border-gold bg-gold-soft text-ink'
                : 'border-border bg-surface hover:bg-subtle text-ink-muted'
            }`}
            title={lang === 'ko' ? '화성 반주(알토·테너·베이스) 켜기/끄기' : 'Toggle 4-part harmony voices'}
          >
            <Music2 size={13} />
            <span className="hidden sm:inline">
              {lang === 'ko' ? '4성부 화음' : 'Harmony'}
            </span>
          </button>
        </div>

        {/* Instrument Selector */}
        <div className="inline-flex flex-wrap items-center rounded-lg border border-border bg-surface p-0.5">
          {timbreOptions.map((opt) => {
            const active = timbre === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onTimbreChange(opt.id)}
                className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  active
                    ? 'bg-burgundy text-white shadow-sm'
                    : 'text-ink-secondary hover:bg-elevated'
                }`}
              >
                {opt.icon}
                <span>{lang === 'ko' ? opt.labelKo : opt.labelEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4-Part SATB Voice Mixer & Live Pitch Readout Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border/80 bg-surface/90 px-3 py-2 text-xs">
        {/* S / A / T / B Toggle & Solo Controls */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-semibold text-ink-secondary mr-0.5">
            {lang === 'ko' ? '4성부 파트:' : 'Voices:'}
          </span>

          <button
            type="button"
            onClick={onEnableAllVoices}
            className={`px-2 py-1 rounded-md border text-[11px] font-semibold transition-colors ${
              allFourActive
                ? 'border-burgundy bg-burgundy text-white'
                : 'border-border bg-elevated hover:bg-subtle text-ink-secondary'
            }`}
          >
            {lang === 'ko' ? '전체 4성부' : 'All 4'}
          </button>

          {VOICE_ITEMS.map((v) => {
            const enabled = voiceMix[v.id];
            const isSolo = soloVoice === v.id;
            const color = SATB_VOICE_COLORS[v.id];
            return (
              <div
                key={v.id}
                className="inline-flex items-center rounded-md border border-border bg-elevated overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => onToggleVoice(v.id)}
                  className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-bold transition-opacity"
                  style={{
                    backgroundColor: enabled ? `${color}18` : 'transparent',
                    color: enabled ? color : 'var(--text-muted)',
                    opacity: enabled ? 1 : 0.5,
                  }}
                  title={
                    lang === 'ko'
                      ? `${v.labelKo} (${v.code}) 켜기/끄기`
                      : `Toggle ${v.labelEn} (${v.code})`
                  }
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: enabled ? color : 'var(--border-strong)' }}
                  />
                  <span>{v.code}</span>
                  <span className="hidden md:inline font-medium">
                    {lang === 'ko' ? v.labelKo : v.labelEn}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onSoloVoiceChange(isSolo ? null : v.id)}
                  className={`px-1.5 py-1 text-[10px] font-semibold border-l border-border transition-colors ${
                    isSolo
                      ? 'bg-gold text-white'
                      : 'text-ink-muted hover:bg-subtle hover:text-ink'
                  }`}
                  title={
                    lang === 'ko'
                      ? `${v.labelKo} 파트 집중 듣기 (솔로)`
                      : `Solo ${v.labelEn} part for practice`
                  }
                >
                  {lang === 'ko' ? '솔로' : 'Solo'}
                </button>
              </div>
            );
          })}
        </div>

        {/* Live 4-Voice Note & Chord Readout */}
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px]">
          <span style={{ color: SATB_VOICE_COLORS.soprano }}>
            <strong>S:</strong> {liveS}
          </span>
          <span style={{ color: SATB_VOICE_COLORS.alto }}>
            <strong>A:</strong> {liveA}
          </span>
          <span style={{ color: SATB_VOICE_COLORS.tenor }}>
            <strong>T:</strong> {liveT}
          </span>
          <span style={{ color: SATB_VOICE_COLORS.bass }}>
            <strong>B:</strong> {liveB}
          </span>
          {activeChord && (
            <span className="px-1.5 py-0.5 rounded bg-burgundy-soft text-burgundy font-bold">
              {activeChord}
            </span>
          )}
          {snapshot.currentNote?.lyric && (
            <span className="font-serif font-bold text-gold text-xs">
              “{snapshot.currentNote.lyric}”
            </span>
          )}
        </div>
      </div>

      {/* Progress Scrubber */}
      <div className="flex items-center gap-3">
        <span className="text-[11px] font-mono text-ink-muted tabular-nums w-12">
          {snapshot.noteIndex >= 0 ? snapshot.noteIndex + 1 : 0}/{snapshot.totalNotes}
        </span>
        <div className="relative flex-1 flex items-center">
          <div className="w-full h-1.5 rounded-full bg-subtle overflow-hidden pointer-events-none">
            <div
              className="h-full bg-burgundy transition-all duration-100 rounded-full"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <input
            type="range"
            min={0}
            max={Math.max(0, snapshot.totalNotes - 1)}
            value={Math.max(0, snapshot.noteIndex)}
            onChange={handleScrub}
            aria-label={lang === 'ko' ? '멜로디 위치 이동' : 'Seek hymn position'}
            className="absolute inset-0 w-full opacity-0 cursor-pointer"
          />
        </div>
        <span className="text-[11px] font-mono text-ink-muted tabular-nums w-14 text-right">
          {effectiveBpm} BPM
        </span>
      </div>

      {/* Controls Row: Tempo, Transpose, Volume */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-1.5 border-t border-border/70 text-xs">
        {/* Tempo Slider */}
        <div className="flex items-center gap-2">
          <span className="text-ink-secondary font-medium whitespace-nowrap">
            {t('hymns.tempo', lang)}
          </span>
          <input
            type="range"
            min={60}
            max={140}
            step={5}
            value={Math.round(tempoScale * 100)}
            onChange={(e) => onTempoScaleChange(Number(e.target.value) / 100)}
            className="w-20 sm:w-24 accent-burgundy cursor-pointer"
          />
          <span className="font-mono text-ink-muted tabular-nums w-9">
            {Math.round(tempoScale * 100)}%
          </span>
          {tempoScale !== 1 && (
            <button
              type="button"
              onClick={() => onTempoScaleChange(1)}
              className="p-1 rounded hover:bg-subtle text-ink-muted"
              title={lang === 'ko' ? '기본 빠르기' : 'Reset tempo'}
            >
              <RotateCcw size={12} />
            </button>
          )}
        </div>

        {/* Transpose Stepper */}
        <div className="flex items-center gap-1.5">
          <span className="text-ink-secondary font-medium whitespace-nowrap">
            {t('hymns.transpose', lang)}
          </span>
          <div className="inline-flex items-center rounded-md border border-border bg-surface overflow-hidden">
            <button
              type="button"
              onClick={() => onTransposeChange(Math.max(-5, transpose - 1))}
              disabled={transpose <= -5}
              className="px-2 py-1 hover:bg-elevated disabled:opacity-35 text-ink-secondary"
              title={lang === 'ko' ? '반음 내리기' : 'Transpose down 1 semitone'}
            >
              <Minus size={12} />
            </button>
            <span className="px-2.5 py-1 font-mono font-semibold text-ink border-x border-border min-w-[5rem] text-center">
              {transposedKey}
              {transpose !== 0 && (
                <span className="text-burgundy ml-1">
                  ({transpose > 0 ? `+${transpose}` : transpose})
                </span>
              )}
            </span>
            <button
              type="button"
              onClick={() => onTransposeChange(Math.min(5, transpose + 1))}
              disabled={transpose >= 5}
              className="px-2 py-1 hover:bg-elevated disabled:opacity-35 text-ink-secondary"
              title={lang === 'ko' ? '반음 올리기' : 'Transpose up 1 semitone'}
            >
              <Plus size={12} />
            </button>
          </div>
          {transpose !== 0 && (
            <button
              type="button"
              onClick={() => onTransposeChange(0)}
              className="p-1 rounded hover:bg-subtle text-ink-muted"
              title={lang === 'ko' ? '원조로 되돌리기' : 'Reset key'}
            >
              <RotateCcw size={12} />
            </button>
          )}
        </div>

        {/* Volume */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onVolumeChange(volume > 0 ? 0 : 0.85)}
            className="text-ink-secondary hover:text-ink transition-colors"
            title={volume > 0 ? (lang === 'ko' ? '음소거' : 'Mute') : (lang === 'ko' ? '음소거 해제' : 'Unmute')}
          >
            {volume === 0 ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>
          <input
            type="range"
            min={0}
            max={100}
            step={2}
            value={Math.round(volume * 100)}
            onChange={(e) => onVolumeChange(Number(e.target.value) / 100)}
            aria-label={lang === 'ko' ? '음량' : 'Volume'}
            className="w-20 accent-gold cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};
