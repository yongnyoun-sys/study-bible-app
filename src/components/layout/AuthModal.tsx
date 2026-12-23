import React, { useState } from 'react';
import {
  AlertCircle,
  BookMarked,
  CheckCircle,
  Database,
  Download,
  LogIn,
  LogOut,
  Shield,
  Upload,
  User,
  X,
} from 'lucide-react';
import type { StudyDataBundle, UiLanguage, UserProfile } from '../../../shared/types';
import { api, parseStudyBackupJson } from '../../lib/api';
import { t } from '../../lib/i18n';

export interface AuthModalProps {
  open: boolean;
  lang: UiLanguage;
  user: UserProfile | null;
  standalone?: boolean;
  guestData: StudyDataBundle;
  onClose: () => void;
  onAuthSuccess: (user: UserProfile, studyData: StudyDataBundle) => void;
  onImportStudyData?: (bundle: StudyDataBundle) => void;
  onLogout: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  open,
  lang,
  user,
  standalone = false,
  guestData,
  onClose,
  onAuthSuccess,
  onImportStudyData,
  onLogout,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [migrateGuest, setMigrateGuest] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [backupNotice, setBackupNotice] = useState<string | null>(null);

  if (!open) return null;

  const guestItemCount =
    guestData.highlights.length +
    guestData.bookmarks.length +
    guestData.notes.length +
    guestData.sermons.length;

  const handleExportBackup = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      app: 'Logos Heritage Study Bible',
      ...guestData,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `study-bible-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupNotice(
      lang === 'ko'
        ? '개인 묵상 및 연구 데이터를 JSON 파일로 내보냈습니다.'
        : 'Study backup exported as JSON file.'
    );
  };

  const handleImportBackup = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    setError(null);
    setBackupNotice(null);
    try {
      const parsed = parseStudyBackupJson(JSON.parse(await file.text()));
      onImportStudyData?.(parsed);
      setBackupNotice(
        lang === 'ko'
          ? `백업 복원 완료: 하이라이트 ${parsed.highlights.length}건, 노트 ${parsed.notes.length}건, 설교 ${parsed.sermons.length}건`
          : `Backup restored: ${parsed.highlights.length} highlights, ${parsed.notes.length} notes, ${parsed.sermons.length} sermons.`
      );
    } catch (err: any) {
      setError(err?.message || (lang === 'ko' ? '백업 파일을 읽을 수 없습니다.' : 'Could not import backup JSON.'));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      if (mode === 'register') {
        const res = await api.register({
          username: username.trim(),
          password,
          displayName: displayName.trim() || username.trim(),
          email: email.trim() || undefined,
          migrateGuestData: migrateGuest && guestItemCount > 0 ? guestData : undefined,
        });
        onAuthSuccess(res.user, res.studyData);
        onClose();
      } else {
        const res = await api.login({
          username: username.trim(),
          password,
        });
        onAuthSuccess(res.user, res.studyData);
        onClose();
      }
    } catch (err: any) {
      setError(err?.message || (lang === 'ko' ? '인증에 실패했습니다.' : 'Authentication failed.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md bg-surface border border-border rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-elevated/70 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-burgundy text-white flex items-center justify-center">
              {standalone ? <Database size={16} /> : <BookMarked size={16} />}
            </div>
            <div>
              <h2 className="font-serif font-semibold text-lg text-ink leading-tight">
                {standalone
                  ? lang === 'ko'
                    ? '로컬 브라우저 저장 모드'
                    : 'Local Browser Storage Mode'
                  : t('auth.welcome', lang)}
              </h2>
              <p className="text-xs text-ink-muted">
                {standalone
                  ? lang === 'ko'
                    ? '단일 파일 포터블 에디션 (설치 불필요)'
                    : 'Zero-Install Portable Single-File Edition'
                  : lang === 'ko'
                  ? '로컬 디스크 영구 저장 계정'
                  : 'Disk-Persisted Personal Study Account'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-ink-muted hover:text-ink hover:bg-elevated"
          >
            <X size={18} />
          </button>
        </div>

        {/* Standalone Mode Local Storage Panel */}
        {standalone ? (
          <div className="p-6 space-y-4">
            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-gold-soft/40 border border-gold/30 text-xs text-ink-secondary leading-relaxed">
              <CheckCircle size={16} className="text-gold shrink-0 mt-0.5" />
              <span>
                {lang === 'ko'
                  ? '포터블 단독 HTML 모드에서는 별도의 서버나 로그인 없이 모든 하이라이트, 책갈피, 묵상 노트, 설교 노트, 통독 기록과 설정이 현재 브라우저(localStorage)에 자동 저장됩니다.'
                  : 'In Portable Standalone mode, all highlights, bookmarks, verse notes, sermon notes, reading plans, and preferences save automatically to your browser’s localStorage — no server or sign-in required.'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-center">
              <div className="p-3 rounded-xl bg-canvas border border-border">
                <div className="text-lg font-serif font-bold text-burgundy">{guestData.highlights.length}</div>
                <div className="text-[11px] text-ink-muted">{lang === 'ko' ? '하이라이트' : 'Highlights'}</div>
              </div>
              <div className="p-3 rounded-xl bg-canvas border border-border">
                <div className="text-lg font-serif font-bold text-burgundy">
                  {guestData.notes.length + guestData.sermons.length}
                </div>
                <div className="text-[11px] text-ink-muted">{lang === 'ko' ? '묵상·설교 노트' : 'Notes & Sermons'}</div>
              </div>
            </div>

            {backupNotice && (
              <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                <CheckCircle size={14} className="shrink-0" />
                <span>{backupNotice}</span>
              </div>
            )}
            {error && (
              <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                <AlertCircle size={14} className="shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={handleExportBackup}
                className="flex-1 h-9 px-3 rounded-lg bg-burgundy hover:bg-burgundy-hover text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Download size={14} />
                <span>{lang === 'ko' ? 'JSON 백업 내보내기' : 'Export Backup JSON'}</span>
              </button>
              <label className="flex-1 h-9 px-3 rounded-lg bg-elevated hover:bg-subtle border border-border-strong text-ink text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors">
                <Upload size={14} className="text-burgundy" />
                <span>{lang === 'ko' ? '백업 불러오기' : 'Import Backup JSON'}</span>
                <input
                  type="file"
                  accept=".json,application/json"
                  onChange={handleImportBackup}
                  className="hidden"
                />
              </label>
            </div>

            <div className="flex justify-end pt-2 border-t border-border">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-1.5 rounded-lg text-xs font-semibold text-ink-secondary hover:bg-elevated"
              >
                {t('settings.close', lang)}
              </button>
            </div>
          </div>
        ) : user && !user.isGuest ? (
          /* Already Signed In State */
          <div className="p-6 space-y-5">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-elevated/60 border border-border">
              <div className="w-12 h-12 rounded-full bg-burgundy text-white font-serif font-bold text-xl flex items-center justify-center">
                {user.displayName.slice(0, 1).toUpperCase()}
              </div>
              <div className="min-w-0">
                <div className="font-semibold text-ink truncate">{user.displayName}</div>
                <div className="text-xs text-ink-muted truncate">@{user.username}</div>
                {user.email && <div className="text-xs text-ink-muted truncate">{user.email}</div>}
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-lg bg-gold-soft/50 border border-gold/30 text-xs text-ink-secondary">
              <CheckCircle size={16} className="text-gold shrink-0 mt-0.5" />
              <span>
                {lang === 'ko'
                  ? '모든 하이라이트, 책갈피, 묵상 노트, 설교 노트, 통독 기록이 로컬 서버에 자동 저장되고 있습니다.'
                  : 'All highlights, bookmarks, verse notes, sermons, and reading plan progress are automatically saved to local disk.'}
              </span>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg text-sm font-medium text-ink-secondary hover:bg-elevated"
              >
                {t('settings.close', lang)}
              </button>
              <button
                type="button"
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="px-4 py-2 rounded-lg text-sm font-medium bg-burgundy text-white hover:bg-burgundy-hover flex items-center gap-1.5"
              >
                <LogOut size={15} />
                <span>{t('auth.signOut', lang)}</span>
              </button>
            </div>
          </div>
        ) : (
          /* Sign In / Sign Up Form */
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <p className="text-xs text-ink-secondary leading-relaxed">
              {t('auth.subtitle', lang)}
            </p>

            {/* Mode Toggle Tabs */}
            <div className="grid grid-cols-2 bg-elevated p-1 rounded-lg border border-border">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError(null);
                }}
                className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  mode === 'login' ? 'bg-surface text-burgundy shadow-sm' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {t('auth.signIn', lang)}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setError(null);
                }}
                className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  mode === 'register' ? 'bg-surface text-burgundy shadow-sm' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {t('auth.signUp', lang)}
              </button>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                <AlertCircle size={15} className="shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-ink-secondary mb-1">
                  {t('auth.username', lang)}
                </label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="david_kim"
                  className="w-full h-9 px-3 rounded-lg bg-canvas border border-border focus:border-burgundy outline-none text-sm text-ink"
                />
              </div>

              {mode === 'register' && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-ink-secondary mb-1">
                      {t('auth.displayName', lang)}
                    </label>
                    <input
                      type="text"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder={lang === 'ko' ? '김다윗' : 'David Kim'}
                      className="w-full h-9 px-3 rounded-lg bg-canvas border border-border focus:border-burgundy outline-none text-sm text-ink"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-ink-secondary mb-1">
                      {t('auth.email', lang)}
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="david@example.com"
                      className="w-full h-9 px-3 rounded-lg bg-canvas border border-border focus:border-burgundy outline-none text-sm text-ink"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-medium text-ink-secondary mb-1">
                  {t('auth.password', lang)}
                </label>
                <input
                  type="password"
                  required
                  minLength={4}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-9 px-3 rounded-lg bg-canvas border border-border focus:border-burgundy outline-none text-sm text-ink"
                />
              </div>

              {mode === 'register' && guestItemCount > 0 && (
                <label className="flex items-center gap-2 text-xs text-ink-secondary cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={migrateGuest}
                    onChange={(e) => setMigrateGuest(e.target.checked)}
                    className="accent-burgundy"
                  />
                  <span>
                    {lang === 'ko'
                      ? `게스트 모드의 기존 기록 ${guestItemCount}건을 새 계정으로 가져오기`
                      : `Import ${guestItemCount} existing Guest study items into this account`}
                  </span>
                </label>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-10 rounded-lg bg-burgundy hover:bg-burgundy-hover text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
            >
              <LogIn size={16} />
              <span>
                {loading
                  ? lang === 'ko'
                    ? '처리 중...'
                    : 'Please wait...'
                  : mode === 'register'
                  ? t('auth.signUp', lang)
                  : t('auth.signIn', lang)}
              </span>
            </button>

            <div className="pt-2 border-t border-border flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 text-ink-muted">
                <Shield size={13} className="text-gold" />
                {lang === 'ko' ? '로컬 암호화 저장' : 'Salted scrypt local auth'}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="text-burgundy hover:underline font-medium flex items-center gap-1"
              >
                <User size={13} />
                {t('auth.guest', lang)}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
