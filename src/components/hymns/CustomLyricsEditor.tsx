import React, { useState } from 'react';
import {
  AlertCircle,
  Check,
  Download,
  FileText,
  PenLine,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { Hymn, HymnVerse, UiLanguage } from '../../../shared/types';
import {
  type CustomHymnOverlay,
  bulkImportCustomHymns,
  exportCustomHymnsJson,
} from '../../data/hymns';

export interface CustomLyricsEditorProps {
  hymn: Hymn;
  existingOverlay?: CustomHymnOverlay;
  lang: UiLanguage;
  onSave: (hymnNumber: number, overlay: CustomHymnOverlay) => void;
  onDelete?: (hymnNumber: number) => void;
  onClose: () => void;
}

interface EditableVerse {
  number: number;
  linesKoText: string;
  linesEnText: string;
  chordsText: string;
}

export const CustomLyricsEditor: React.FC<CustomLyricsEditorProps> = ({
  hymn,
  existingOverlay,
  lang,
  onSave,
  onDelete,
  onClose,
}) => {
  const initialVerses: EditableVerse[] = (() => {
    const src = existingOverlay?.verses.length
      ? existingOverlay.verses
      : hymn.verses.length > 0
        ? hymn.verses
        : [{ number: 1, linesKo: [''], linesEn: [''], chords: [''] }];
    return src.map((v, idx) => ({
      number: v.number || idx + 1,
      linesKoText: v.linesKo.join('\n'),
      linesEnText: (v.linesEn ?? []).join('\n'),
      chordsText: (v.chords ?? []).join('\n'),
    }));
  })();

  const initialChorus = existingOverlay?.chorus ?? hymn.chorus;
  const [verses, setVerses] = useState<EditableVerse[]>(initialVerses);
  const [chorusKo, setChorusKo] = useState<string>((initialChorus?.linesKo ?? []).join('\n'));
  const [chorusEn, setChorusEn] = useState<string>((initialChorus?.linesEn ?? []).join('\n'));
  const [chorusChords, setChorusChords] = useState<string>((initialChorus?.chords ?? []).join('\n'));
  const [keySignature, setKeySignature] = useState<string>(
    existingOverlay?.keySignature ?? hymn.keySignature
  );
  const [timeSignature, setTimeSignature] = useState<string>(
    existingOverlay?.timeSignature ?? hymn.timeSignature
  );
  const [notes, setNotes] = useState<string>(existingOverlay?.notes ?? '');
  const [error, setError] = useState<string>('');

  const handleUpdateVerse = (idx: number, field: keyof EditableVerse, value: string) => {
    setVerses((prev) =>
      prev.map((v, i) => (i === idx ? { ...v, [field]: value } : v))
    );
    setError('');
  };

  const handleAddVerse = () => {
    setVerses((prev) => [
      ...prev,
      { number: prev.length + 1, linesKoText: '', linesEnText: '', chordsText: '' },
    ]);
  };

  const handleRemoveVerse = (idx: number) => {
    setVerses((prev) =>
      prev
        .filter((_, i) => i !== idx)
        .map((v, i) => ({ ...v, number: i + 1 }))
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedVerses: HymnVerse[] = verses
      .map((v, idx) => {
        const linesKo = v.linesKoText
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean);
        const linesEn = v.linesEnText
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean);
        const chords = v.chordsText
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean);
        return {
          number: idx + 1,
          linesKo,
          linesEn: linesEn.length > 0 ? linesEn : undefined,
          chords: chords.length > 0 ? chords : undefined,
        };
      })
      .filter((v) => v.linesKo.length > 0);

    const cKo = chorusKo
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const cEn = chorusEn
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const cCh = chorusChords
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    if (cleanedVerses.length === 0 && cKo.length === 0) {
      setError(
        lang === 'ko'
          ? '최소 한 절 이상의 가사를 입력해 주세요.'
          : 'Please enter at least one stanza or chorus line.'
      );
      return;
    }

    onSave(hymn.number, {
      verses: cleanedVerses,
      chorus:
        cKo.length > 0
          ? {
              linesKo: cKo,
              linesEn: cEn.length > 0 ? cEn : undefined,
              chords: cCh.length > 0 ? cCh : undefined,
            }
          : undefined,
      keySignature: keySignature.trim() || hymn.keySignature,
      timeSignature: timeSignature.trim() || hymn.timeSignature,
      notes: notes.trim() || undefined,
      updatedAt: new Date().toISOString(),
    });
    onClose();
  };

  return (
    <div className="rounded-xl border border-gold/70 bg-surface p-4 sm:p-5 shadow-elevated space-y-4">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-border">
        <div className="flex items-center gap-2">
          <PenLine size={16} className="text-burgundy" />
          <h3 className="font-serif font-bold text-base sm:text-lg text-ink">
            {lang === 'ko'
              ? `${hymn.number}장 가사 · 코드 편집 (${hymn.titleKo})`
              : `Edit Lyrics & Chords — Hymn #${hymn.number}`}
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg hover:bg-subtle text-ink-muted hover:text-ink"
          aria-label="Close editor"
        >
          <X size={16} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Key & Time Signature Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="block space-y-1 text-xs">
            <span className="font-semibold text-ink-secondary">
              {lang === 'ko' ? '조성 (Key Signature)' : 'Key Signature'}
            </span>
            <input
              type="text"
              value={keySignature}
              onChange={(e) => setKeySignature(e.target.value)}
              placeholder="G Major"
              className="w-full px-3 py-1.5 rounded-lg border border-border bg-canvas text-sm text-ink outline-none focus:border-burgundy"
            />
          </label>
          <label className="block space-y-1 text-xs">
            <span className="font-semibold text-ink-secondary">
              {lang === 'ko' ? '박자 (Time Signature)' : 'Time Signature'}
            </span>
            <input
              type="text"
              value={timeSignature}
              onChange={(e) => setTimeSignature(e.target.value)}
              placeholder="4/4"
              className="w-full px-3 py-1.5 rounded-lg border border-border bg-canvas text-sm text-ink outline-none focus:border-burgundy"
            />
          </label>
        </div>

        {/* Stanzas */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-burgundy">
              {lang === 'ko' ? '절별 가사 및 코드 (줄바꿈으로 행 구분)' : 'Stanzas & Chords (one line per row)'}
            </span>
            <button
              type="button"
              onClick={handleAddVerse}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-border bg-elevated hover:bg-subtle text-xs font-medium text-ink"
            >
              <Plus size={12} />
              <span>{lang === 'ko' ? '절 추가' : 'Add Stanza'}</span>
            </button>
          </div>

          {verses.map((v, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-border bg-elevated/40 p-3 space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-burgundy">
                  {lang === 'ko' ? `${idx + 1}절` : `Verse ${idx + 1}`}
                </span>
                {verses.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveVerse(idx)}
                    className="inline-flex items-center gap-1 text-[11px] text-ink-muted hover:text-burgundy"
                  >
                    <Trash2 size={12} />
                    <span>{lang === 'ko' ? '삭제' : 'Remove'}</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                <label className="block space-y-1 text-xs">
                  <span className="text-ink-secondary font-medium">
                    {lang === 'ko' ? '한국어 가사' : 'Korean Lyrics'}
                  </span>
                  <textarea
                    rows={3}
                    value={v.linesKoText}
                    onChange={(e) => handleUpdateVerse(idx, 'linesKoText', e.target.value)}
                    placeholder={
                      lang === 'ko'
                        ? '첫 번째 줄\n두 번째 줄'
                        : 'Line 1 (Korean)\nLine 2 (Korean)'
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-surface text-sm text-ink outline-none focus:border-burgundy resize-y"
                  />
                </label>

                <label className="block space-y-1 text-xs">
                  <span className="text-ink-secondary font-medium">
                    {lang === 'ko' ? '영어 가사 (선택)' : 'English Lyrics (Optional)'}
                  </span>
                  <textarea
                    rows={3}
                    value={v.linesEnText}
                    onChange={(e) => handleUpdateVerse(idx, 'linesEnText', e.target.value)}
                    placeholder="Line 1 (English)\nLine 2 (English)"
                    className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-surface text-sm text-ink outline-none focus:border-burgundy resize-y"
                  />
                </label>
              </div>

              <label className="block space-y-1 text-xs">
                <span className="text-ink-secondary font-medium">
                  {lang === 'ko' ? '코드 진행 (선택 · 각 줄에 대응)' : 'Chord Progression (Optional · matches each line)'}
                </span>
                <textarea
                  rows={2}
                  value={v.chordsText}
                  onChange={(e) => handleUpdateVerse(idx, 'chordsText', e.target.value)}
                  placeholder="G | C G | D7 G"
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-surface font-mono text-xs text-ink outline-none focus:border-burgundy resize-y"
                />
              </label>
            </div>
          ))}
        </div>

        {/* Chorus / Refrain */}
        <div className="rounded-lg border border-gold/50 bg-elevated/40 p-3 space-y-2.5">
          <span className="text-xs font-bold text-burgundy">
            {lang === 'ko' ? '후렴 (선택)' : 'Refrain / Chorus (Optional)'}
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            <textarea
              rows={2}
              value={chorusKo}
              onChange={(e) => setChorusKo(e.target.value)}
              placeholder={lang === 'ko' ? '후렴 한국어 가사' : 'Refrain (Korean)'}
              className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-surface text-sm text-ink outline-none focus:border-burgundy resize-y"
            />
            <textarea
              rows={2}
              value={chorusEn}
              onChange={(e) => setChorusEn(e.target.value)}
              placeholder={lang === 'ko' ? '후렴 영어 가사 (선택)' : 'Refrain (English, optional)'}
              className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-surface text-sm text-ink outline-none focus:border-burgundy resize-y"
            />
          </div>
          <input
            type="text"
            value={chorusChords}
            onChange={(e) => setChorusChords(e.target.value)}
            placeholder={lang === 'ko' ? '후렴 코드 (예: G C | G D7 G)' : 'Chorus chords (e.g. G C | G D7 G)'}
            className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-surface font-mono text-xs text-ink outline-none focus:border-burgundy"
          />
        </div>

        {/* Personal Devotional Note */}
        <label className="block space-y-1 text-xs">
          <span className="font-semibold text-ink-secondary">
            {lang === 'ko' ? '개인 묵상 메모 (선택)' : 'Personal Devotional Note (Optional)'}
          </span>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={
              lang === 'ko'
                ? '이 찬송에 담긴 개인 은혜나 예배 메모를 기록하세요...'
                : 'Add personal worship reflections or choir notes...'
            }
            className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-canvas text-sm text-ink outline-none focus:border-burgundy resize-y"
          />
        </label>

        {error && (
          <div className="flex items-center gap-2 text-xs text-burgundy font-medium">
            <AlertCircle size={14} />
            <span>{error}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border">
          <div>
            {existingOverlay && onDelete && (
              <button
                type="button"
                onClick={() => {
                  onDelete(hymn.number);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-elevated hover:bg-subtle text-xs font-medium text-ink-secondary"
              >
                <Trash2 size={13} />
                <span>{lang === 'ko' ? '사용자 가사 초기화' : 'Reset Custom Lyrics'}</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 rounded-lg border border-border bg-surface hover:bg-elevated text-xs font-medium text-ink-secondary"
            >
              {lang === 'ko' ? '취소' : 'Cancel'}
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-burgundy hover:bg-burgundy-hover text-white text-xs font-semibold shadow-sm"
            >
              <Save size={13} />
              <span>{lang === 'ko' ? '로컬에 저장' : 'Save Locally'}</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export interface BulkHymnImportModalProps {
  lang: UiLanguage;
  overlays: Record<number, CustomHymnOverlay>;
  onImported: (nextOverlays: Record<number, CustomHymnOverlay>) => void;
  onClose: () => void;
}

export const BulkHymnImportModal: React.FC<BulkHymnImportModalProps> = ({
  lang,
  overlays,
  onImported,
  onClose,
}) => {
  const [rawText, setRawText] = useState<string>('');
  const [status, setStatus] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);

  const customCount = Object.keys(overlays).length;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setRawText(reader.result);
        setStatus(null);
      }
    };
    reader.readAsText(file, 'utf-8');
  };

  const handleImport = () => {
    const res = bulkImportCustomHymns(rawText);
    if (res.error) {
      setStatus({ type: 'err', msg: res.error });
      return;
    }
    onImported(res.overlays);
    setStatus({
      type: 'ok',
      msg:
        lang === 'ko'
          ? `${res.importedCount}곡의 개인 찬송가 가사를 브라우저에 저장했습니다.`
          : `Imported custom lyrics for ${res.importedCount} hymn(s) into local storage.`,
    });
  };

  const handleExport = () => {
    const json = exportCustomHymnsJson(overlays);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'korean-hymns-custom-lyrics.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-2xl rounded-2xl border border-border-strong bg-surface shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-elevated/60">
          <div className="flex items-center gap-2">
            <FileText size={18} className="text-burgundy" />
            <div>
              <h3 className="font-serif font-bold text-lg text-ink">
                {lang === 'ko'
                  ? '찬송가 가사 일괄 가져오기 / 백업'
                  : 'Bulk Import & Backup Custom Hymn Lyrics'}
              </h3>
              <p className="text-xs text-ink-muted">
                {lang === 'ko'
                  ? `현재 개인 저장된 찬송가: ${customCount}곡 (브라우저 localStorage 저장)`
                  : `Saved personal overlays: ${customCount} hymn(s) in browser localStorage`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-subtle text-ink-muted hover:text-ink"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5 space-y-4 overflow-y-auto">
          <div className="rounded-xl border border-border bg-elevated/50 p-3.5 text-xs text-ink-secondary space-y-1.5">
            <p className="font-semibold text-ink">
              {lang === 'ko' ? '지원 형식 (TXT 또는 JSON)' : 'Supported Formats (TXT or JSON)'}
            </p>
            <p>
              {lang === 'ko'
                ? '1) 텍스트 형식: #장번호 로 시작하고 1. 2. 절과 [후렴]을 입력하세요.'
                : '1) Plain text: start each hymn with #number, numbered stanzas (1., 2.), and optional [후렴] / [Chorus].'}
            </p>
            <pre className="p-2 rounded bg-surface border border-border font-mono text-[11px] overflow-x-auto text-ink">
{`#301
1. 지금까지 지내온 것 주의 크신 은혜라
2. 몸도 맘도 연약하나 새 힘 받아 살았네`}
            </pre>
            <p>
              {lang === 'ko'
                ? '2) JSON 형식: [{ "number": 301, "verses": [{ "number": 1, "linesKo": ["..."], "chords": ["F Bb C7 F"] }] }]'
                : '2) JSON: [{ "number": 301, "verses": [{ "number": 1, "linesKo": ["..."], "chords": ["F Bb C7 F"] }] }]'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-elevated hover:bg-subtle text-xs font-medium text-ink cursor-pointer">
              <Upload size={13} className="text-burgundy" />
              <span>{lang === 'ko' ? 'JSON / TXT 파일 열기' : 'Load .json / .txt File'}</span>
              <input
                type="file"
                accept=".json,.txt,text/plain,application/json"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>

            {customCount > 0 && (
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gold/60 bg-gold-soft/50 hover:bg-gold-soft text-xs font-medium text-burgundy"
              >
                <Download size={13} />
                <span>{lang === 'ko' ? '내 가사 JSON 백업' : 'Export Custom JSON'}</span>
              </button>
            )}
          </div>

          <textarea
            rows={8}
            value={rawText}
            onChange={(e) => {
              setRawText(e.target.value);
              setStatus(null);
            }}
            placeholder={
              lang === 'ko'
                ? '여기에 찬송가 텍스트(#301 ...) 또는 JSON을 붙여넣으세요...'
                : 'Paste plain-text (#301 ...) or JSON hymn lyrics here...'
            }
            className="w-full px-3 py-2 rounded-xl border border-border bg-canvas font-mono text-xs text-ink outline-none focus:border-burgundy resize-y"
          />

          {status && (
            <div
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium ${
                status.type === 'ok'
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-burgundy-soft text-burgundy border border-burgundy/30'
              }`}
            >
              {status.type === 'ok' ? <Check size={14} /> : <AlertCircle size={14} />}
              <span>{status.msg}</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-2 px-5 py-3.5 border-t border-border bg-elevated/40">
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-1.5 rounded-lg border border-border bg-surface hover:bg-elevated text-xs font-medium text-ink-secondary"
          >
            {lang === 'ko' ? '닫기' : 'Close'}
          </button>
          <button
            type="button"
            onClick={handleImport}
            disabled={!rawText.trim()}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-burgundy hover:bg-burgundy-hover disabled:opacity-40 text-white text-xs font-semibold shadow-sm"
          >
            <Upload size={13} />
            <span>{lang === 'ko' ? '가져오기 저장' : 'Import & Save'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
