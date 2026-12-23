import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle,
  Coffee,
  Database,
  Download,
  Eye,
  Key,
  Moon,
  Palette,
  Sun,
  Upload,
  Wifi,
  X,
} from 'lucide-react';
import type {
  AppSettings,
  CustomBibleMeta,
  StudyDataBundle,
  ThemeMode,
  UiLanguage,
} from '../../../shared/types';
import {
  api,
  getPreferLiveOnlineApi,
  parseStudyBackupJson,
  setPreferLiveOnlineApi,
} from '../../lib/api';
import { t } from '../../lib/i18n';

export interface SettingsModalProps {
  open: boolean;
  lang: UiLanguage;
  settings: AppSettings;
  standalone?: boolean;
  studyData?: StudyDataBundle;
  customBibles: CustomBibleMeta[];
  onClose: () => void;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onCustomBiblesChanged: (bibles: CustomBibleMeta[]) => void;
  onImportStudyData?: (bundle: StudyDataBundle) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  open,
  lang,
  settings,
  standalone = false,
  studyData,
  customBibles,
  onClose,
  onUpdateSettings,
  onCustomBiblesChanged,
  onImportStudyData,
}) => {
  const [tab, setTab] = useState<'appearance' | 'display' | 'api'>('appearance');
  const [esvKey, setEsvKey] = useState(settings.apiKeys?.esvApiKey || '');
  const [apiBibleKey, setApiBibleKey] = useState(settings.apiKeys?.apiBibleKey || '');
  const [preferLive, setPreferLive] = useState<boolean>(() => getPreferLiveOnlineApi());
  const [importStatus, setImportStatus] = useState<{ kind: 'ok' | 'err'; msg: string } | null>(null);
  const [importing, setImporting] = useState(false);

  if (!open) return null;

  const fontPreviewClass =
    settings.fontFamily === 'garamond'
      ? 'scripture-font-garamond'
      : settings.fontFamily === 'sans'
      ? 'scripture-font-sans'
      : 'scripture-font-crimson';

  const handleSaveKeys = () => {
    onUpdateSettings({
      apiKeys: {
        ...settings.apiKeys,
        esvApiKey: esvKey.trim() || undefined,
        apiBibleKey: apiBibleKey.trim() || undefined,
      },
    });
    setImportStatus({
      kind: 'ok',
      msg: lang === 'ko' ? 'API 키 설정이 저장되었습니다.' : 'API key settings saved.',
    });
  };

  const handleTogglePreferLive = (checked: boolean) => {
    setPreferLive(checked);
    setPreferLiveOnlineApi(checked);
    setImportStatus({
      kind: 'ok',
      msg: checked
        ? lang === 'ko'
          ? '온라인 실시간 성경 API 우선 불러오기가 활성화되었습니다.'
          : 'Live online Bible APIs enabled (cached automatically in localStorage).'
        : lang === 'ko'
        ? '오프라인 내장 본문 우선 모드로 전환되었습니다.'
        : 'Offline-first mode enabled for bundled chapters.',
    });
  };

  const handleExportStudyData = () => {
    if (!studyData) return;
    const payload = {
      exportedAt: new Date().toISOString(),
      app: 'Logos Heritage Study Bible',
      ...studyData,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `logos-study-bible-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setImportStatus({
      kind: 'ok',
      msg:
        lang === 'ko'
          ? '개인 연구 데이터(하이라이트·책갈피·노트·설교·통독)를 JSON으로 내보냈습니다.'
          : 'Exported personal study data backup JSON.',
    });
  };

  const handleImportStudyBackup = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    setImportStatus(null);
    try {
      const parsed = parseStudyBackupJson(JSON.parse(await file.text()));
      onImportStudyData?.(parsed);
      setImportStatus({
        kind: 'ok',
        msg:
          lang === 'ko'
            ? `백업 복원 완료: 하이라이트 ${parsed.highlights.length}건, 책갈피 ${parsed.bookmarks.length}건, 노트 ${parsed.notes.length}건, 설교 ${parsed.sermons.length}건`
            : `Restored backup: ${parsed.highlights.length} highlights, ${parsed.bookmarks.length} bookmarks, ${parsed.notes.length} notes, ${parsed.sermons.length} sermons.`,
      });
    } catch (err: any) {
      setImportStatus({
        kind: 'err',
        msg: err?.message || (lang === 'ko' ? '백업 JSON 파일 형식이 올바르지 않습니다.' : 'Invalid study backup JSON file.'),
      });
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    setImporting(true);
    setImportStatus(null);
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const res = await api.importCustomBible(parsed);
      onCustomBiblesChanged(res.customBibles);
      setImportStatus({
        kind: 'ok',
        msg:
          lang === 'ko'
            ? `"${res.meta.name}" 역본(${res.meta.verseCount}절)을 성공적으로 가져왔습니다.`
            : `Imported "${res.meta.name}" (${res.meta.verseCount} verses across ${res.meta.bookCount} books).`,
      });
    } catch (err: any) {
      setImportStatus({
        kind: 'err',
        msg: err?.message || (lang === 'ko' ? 'JSON 파일 가져오기에 실패했습니다.' : 'Failed to import JSON Bible.'),
      });
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-2xl max-h-[88vh] bg-surface border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-elevated/70 border-b border-border flex items-center justify-between">
          <h2 className="font-serif font-semibold text-xl text-ink">
            {t('settings.title', lang)}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-ink-muted hover:text-ink hover:bg-elevated"
          >
            <X size={18} />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-3 border-b border-border flex items-center gap-2 bg-surface">
          {[
            { id: 'appearance' as const, label: t('settings.appearance', lang), Icon: Palette },
            { id: 'display' as const, label: t('settings.display', lang), Icon: Eye },
            { id: 'api' as const, label: t('settings.apiAndImport', lang), Icon: Database },
          ].map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-3 py-2 text-xs sm:text-sm font-medium border-b-2 flex items-center gap-1.5 transition-colors ${
                tab === id
                  ? 'border-burgundy text-burgundy'
                  : 'border-transparent text-ink-muted hover:text-ink'
              }`}
            >
              <Icon size={15} />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {tab === 'appearance' && (
            <>
              {/* Theme Cards */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2.5">
                  {t('settings.theme', lang)}
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {(
                    [
                      {
                        id: 'ivory' as ThemeMode,
                        label: t('theme.ivory', lang),
                        bg: '#FAF6EE',
                        fg: '#221C16',
                        border: '#E3D7C3',
                        Icon: Sun,
                      },
                      {
                        id: 'sepia' as ThemeMode,
                        label: t('theme.sepia', lang),
                        bg: '#EFE5D1',
                        fg: '#2D2116',
                        border: '#D2BFA0',
                        Icon: Coffee,
                      },
                      {
                        id: 'dark' as ThemeMode,
                        label: t('theme.dark', lang),
                        bg: '#141210',
                        fg: '#ECE4D8',
                        border: '#332C25',
                        Icon: Moon,
                      },
                    ]
                  ).map(({ id, label, bg, fg, border, Icon }) => {
                    const active = settings.theme === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onUpdateSettings({ theme: id })}
                        style={{ backgroundColor: bg, color: fg, borderColor: active ? 'var(--accent-burgundy)' : border }}
                        className={`p-3.5 rounded-xl border-2 text-left transition-all ${
                          active ? 'ring-2 ring-gold/40 shadow-md' : 'opacity-85 hover:opacity-100'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <Icon size={16} />
                          {active && <CheckCircle size={15} className="text-gold" />}
                        </div>
                        <div className="font-serif font-semibold text-sm">{label}</div>
                        <div className="text-[11px] opacity-70 mt-0.5">John 3:16</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Font Family */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2">
                  {t('settings.fontFamily', lang)}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'crimson' as const, label: 'Crimson Pro (Classic)' },
                    { id: 'garamond' as const, label: 'EB Garamond (Heritage)' },
                    { id: 'sans' as const, label: 'Inter / Noto Sans' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => onUpdateSettings({ fontFamily: f.id })}
                      className={`px-3 py-2 rounded-lg border text-xs font-medium transition-colors ${
                        settings.fontFamily === f.id
                          ? 'bg-burgundy-soft border-burgundy text-burgundy'
                          : 'bg-canvas border-border text-ink-secondary hover:border-border-strong'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Font Size & Line Height Sliders */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="font-semibold text-ink-secondary">{t('settings.fontSize', lang)}</span>
                    <span className="font-mono text-gold">{settings.fontSize}px</span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={28}
                    step={1}
                    value={settings.fontSize}
                    onChange={(e) => onUpdateSettings({ fontSize: Number(e.target.value) })}
                    className="w-full accent-burgundy"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="font-semibold text-ink-secondary">{t('settings.lineHeight', lang)}</span>
                    <span className="font-mono text-gold">{settings.lineHeight.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min={1.5}
                    max={2.3}
                    step={0.05}
                    value={settings.lineHeight}
                    onChange={(e) => onUpdateSettings({ lineHeight: Number(e.target.value) })}
                    className="w-full accent-burgundy"
                  />
                </div>
              </div>

              {/* Live Scripture Preview */}
              <div className="p-4 rounded-xl bg-canvas border border-border">
                <div className="text-[11px] uppercase tracking-widest text-gold font-semibold mb-2">
                  {lang === 'ko' ? '본문 미리보기 (요한복음 3:16)' : 'Live Scripture Preview — John 3:16 (NKJV)'}
                </div>
                <p
                  className={`${fontPreviewClass} ${settings.showRedLetter ? 'text-redletter' : 'text-ink'}`}
                  style={{ fontSize: `${settings.fontSize}px`, lineHeight: settings.lineHeight }}
                >
                  {settings.showVerseNumbers && (
                    <sup className="text-xs font-sans font-bold text-gold mr-1">16</sup>
                  )}
                  {lang === 'ko'
                    ? '하나님이 세상을 이처럼 사랑하사 독생자를 주셨으니 이는 저를 믿는 자마다 멸망치 않고 영생을 얻게 하려 하심이니라'
                    : 'For God so loved the world that He gave His only begotten Son, that whoever believes in Him should not perish but have everlasting life.'}
                </p>
              </div>
            </>
          )}

          {tab === 'display' && (
            <div className="space-y-3">
              {[
                {
                  key: 'showRedLetter' as const,
                  label: t('settings.redLetter', lang),
                  desc:
                    lang === 'ko'
                      ? '복음서와 계시록의 예수님 말씀을 전통적인 붉은 글씨로 표시합니다.'
                      : 'Highlight the words of Jesus Christ in traditional Study Bible crimson.',
                },
                {
                  key: 'showVerseNumbers' as const,
                  label: t('settings.verseNumbers', lang),
                  desc:
                    lang === 'ko'
                      ? '각 절 앞에 위첨자 절 번호를 표시합니다.'
                      : 'Display superscript verse numbers before each verse.',
                },
                {
                  key: 'showFootnotes' as const,
                  label: t('settings.footnotes', lang),
                  desc:
                    lang === 'ko'
                      ? '번역 각주와 원문 참고 사항을 표시합니다.'
                      : 'Show textual and translation footnotes where available.',
                },
                {
                  key: 'showCrossRefsInline' as const,
                  label: t('settings.crossRefsInline', lang),
                  desc:
                    lang === 'ko'
                      ? '관주(TSK)가 연결된 구절에 표시기를 띄웁니다.'
                      : 'Display subtle indicators on verses with Treasury of Scripture Knowledge cross-references.',
                },
                {
                  key: 'showStrongsInline' as const,
                  label: t('settings.strongsInline', lang),
                  desc:
                    lang === 'ko'
                      ? '주요 원어 스트롱 번호 배지를 구절 옆에 표시합니다.'
                      : 'Show clickable Hebrew/Greek Strong’s number badges alongside verses.',
                },
                {
                  key: 'showSmartChapterMap' as const,
                  label: t('settings.smartMap', lang),
                  desc:
                    lang === 'ko'
                      ? '현재 읽는 장에 등장하는 지명을 스터디 패널의 스마트 지도에서 자동 표시합니다.'
                      : 'Automatically display contextual locations for the current chapter inside the Study Drawer.',
                },
              ].map((item) => (
                <label
                  key={item.key}
                  className="flex items-start justify-between gap-4 p-3.5 rounded-xl bg-canvas border border-border hover:border-border-strong cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-medium text-ink">{item.label}</div>
                    <div className="text-xs text-ink-muted mt-0.5">{item.desc}</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={Boolean(settings[item.key])}
                    onChange={(e) => onUpdateSettings({ [item.key]: e.target.checked })}
                    className="mt-1 w-4 h-4 accent-burgundy shrink-0"
                  />
                </label>
              ))}
            </div>
          )}

          {tab === 'api' && (
            <div className="space-y-5">
              {importStatus && (
                <div
                  className={`p-3 rounded-lg text-xs flex items-center gap-2 border ${
                    importStatus.kind === 'ok'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                      : 'bg-red-50 border-red-200 text-red-700'
                  }`}
                >
                  {importStatus.kind === 'ok' ? <CheckCircle size={15} /> : <AlertCircle size={15} />}
                  <span>{importStatus.msg}</span>
                </div>
              )}

              {/* Personal Study Data Backup & Restore JSON */}
              <div className="p-4 rounded-xl bg-canvas border border-border space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <Download size={15} className="text-gold" />
                  <span>
                    {lang === 'ko'
                      ? '개인 연구 데이터 백업 및 복원 (JSON)'
                      : 'Backup & Restore Personal Study Data (JSON)'}
                  </span>
                </div>
                <p className="text-xs text-ink-muted leading-relaxed">
                  {lang === 'ko'
                    ? '하이라이트, 책갈피, 묵상 노트, 설교 노트, 통독 기록, 설정을 JSON 파일로 백업하거나 다른 컴퓨터에서 복원할 수 있습니다.'
                    : 'Export your highlights, bookmarks, verse notes, sermon notes, reading plan progress, and settings as a portable JSON backup, or restore them anytime.'}
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleExportStudyData}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-burgundy hover:bg-burgundy-hover text-white text-xs font-semibold transition-colors"
                  >
                    <Download size={14} />
                    <span>{lang === 'ko' ? '백업 JSON 내보내기' : 'Export Study Backup'}</span>
                  </button>
                  <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-elevated hover:bg-subtle border border-border-strong text-xs font-semibold text-ink cursor-pointer transition-colors">
                    <Upload size={14} className="text-burgundy" />
                    <span>{lang === 'ko' ? '백업 JSON 불러오기' : 'Import Study Backup'}</span>
                    <input
                      type="file"
                      accept=".json,application/json"
                      onChange={handleImportStudyBackup}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Standalone Live Online API Preference */}
              {standalone && (
                <label className="flex items-start justify-between gap-4 p-4 rounded-xl bg-canvas border border-border cursor-pointer">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                      <Wifi size={15} className="text-gold" />
                      <span>
                        {lang === 'ko'
                          ? '온라인 실시간 성경 API 우선 사용 (Bolls / HelloAO)'
                          : 'Prefer Live Online Bible APIs (Bolls / HelloAO)'}
                      </span>
                    </div>
                    <p className="text-xs text-ink-muted leading-relaxed">
                      {lang === 'ko'
                        ? '66권 1,189장 전체(BSB·KJV·개역한글)가 오프라인에 완전 내장되어 있습니다. 온라인 연결 시 추가 역본(NKJV·ESV·NIV·NASB·개역개정 등)을 실시간으로 조회하려면 이 옵션을 켜세요.'
                        : 'All 66 books & 1,189 chapters (BSB, KJV, and 개역한글 KRV) are bundled 100% offline. Enable this when online to fetch live API editions (NKJV, ESV, NIV, NASB, NKRV) and cache them in localStorage.'}
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={preferLive}
                    onChange={(e) => handleTogglePreferLive(e.target.checked)}
                    className="mt-1 w-4 h-4 accent-burgundy shrink-0"
                  />
                </label>
              )}

              {/* Optional Live API Keys */}
              {!standalone && (
                <div className="p-4 rounded-xl bg-canvas border border-border space-y-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                    <Key size={15} className="text-gold" />
                    <span>{lang === 'ko' ? '선택형 성경 API 키' : 'Optional Live Bible API Keys'}</span>
                  </div>
                  <p className="text-xs text-ink-muted">
                    {lang === 'ko'
                      ? '외부 네트워크가 연결된 환경에서 ESV 공식 API 또는 API.Bible 키를 입력하면 실시간으로 본문을 캐시해 불러옵니다.'
                      : 'When running with internet access, optional keys unlock official ESV API and API.Bible translations with automatic local disk caching.'}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-ink-secondary mb-1">
                        {t('settings.esvKey', lang)}
                      </label>
                      <input
                        type="password"
                        value={esvKey}
                        onChange={(e) => setEsvKey(e.target.value)}
                        placeholder="Token ..."
                        className="w-full h-9 px-3 rounded-lg bg-surface border border-border text-xs text-ink outline-none focus:border-burgundy"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-ink-secondary mb-1">
                        {t('settings.apiBibleKey', lang)}
                      </label>
                      <input
                        type="password"
                        value={apiBibleKey}
                        onChange={(e) => setApiBibleKey(e.target.value)}
                        placeholder="API.Bible key ..."
                        className="w-full h-9 px-3 rounded-lg bg-surface border border-border text-xs text-ink outline-none focus:border-burgundy"
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleSaveKeys}
                    className="px-3.5 py-1.5 rounded-lg bg-burgundy hover:bg-burgundy-hover text-white text-xs font-medium"
                  >
                    {lang === 'ko' ? 'API 키 저장' : 'Save API Keys'}
                  </button>
                </div>
              )}

              {/* Custom Bible JSON Importer */}
              <div className="p-4 rounded-xl bg-canvas border border-border space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <Upload size={15} className="text-gold" />
                  <span>{t('settings.importJson', lang)}</span>
                </div>
                <p className="text-xs text-ink-muted leading-relaxed">
                  {t('settings.importHelp', lang)}
                </p>
                <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-elevated hover:bg-subtle border border-border-strong text-xs font-semibold text-ink cursor-pointer">
                  <Upload size={14} className="text-burgundy" />
                  <span>
                    {importing
                      ? lang === 'ko'
                        ? '가져오는 중...'
                        : 'Importing...'
                      : lang === 'ko'
                      ? 'JSON 성경 파일 선택'
                      : 'Choose JSON Bible File'}
                  </span>
                  <input
                    type="file"
                    accept=".json,application/json"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>

                {customBibles.length > 0 && (
                  <div className="pt-2 space-y-1.5">
                    <div className="text-[11px] uppercase tracking-wider text-ink-muted font-semibold">
                      {lang === 'ko' ? '가져온 사용자 역본' : 'Imported Custom Translations'}
                    </div>
                    {customBibles.map((cb) => (
                      <div
                        key={cb.id}
                        className="flex items-center justify-between px-3 py-2 rounded-lg bg-surface border border-border text-xs"
                      >
                        <div>
                          <span className="font-semibold text-burgundy mr-2">{cb.id}</span>
                          <span className="text-ink">{cb.name}</span>
                        </div>
                        <span className="text-ink-muted">
                          {cb.verseCount} {lang === 'ko' ? '절' : 'verses'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-elevated/50 border-t border-border flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-burgundy hover:bg-burgundy-hover text-white text-sm font-semibold transition-colors"
          >
            {t('settings.close', lang)}
          </button>
        </div>
      </div>
    </div>
  );
};
