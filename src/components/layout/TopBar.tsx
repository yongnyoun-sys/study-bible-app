import React from 'react';
import {
  BookOpen,
  Coffee,
  Database,
  Menu,
  Moon,
  Search,
  Settings,
  Share2,
  Sun,
  User,
  UserCheck,
} from 'lucide-react';
import type { ThemeMode, UiLanguage, UserProfile } from '../../../shared/types';
import { t } from '../../lib/i18n';

export interface TopBarProps {
  lang: UiLanguage;
  theme: ThemeMode;
  user: UserProfile | null;
  standalone?: boolean;
  canInstall?: boolean;
  isInstalled?: boolean;
  currentReferenceLabel?: string;
  onChangeLang: (lang: UiLanguage) => void;
  onChangeTheme: (theme: ThemeMode) => void;
  onOpenSearch: () => void;
  onOpenShare: () => void;
  onOpenSettings: () => void;
  onOpenAuth: () => void;
  onToggleMobileMenu: () => void;
  onGoHome: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  lang,
  theme,
  user,
  standalone = false,
  canInstall = false,
  isInstalled = false,
  currentReferenceLabel,
  onChangeLang,
  onChangeTheme,
  onOpenSearch,
  onOpenShare,
  onOpenSettings,
  onOpenAuth,
  onToggleMobileMenu,
  onGoHome,
}) => {
  return (
    <header className="sticky top-0 z-30 h-14 bg-surface/95 backdrop-blur-md border-b border-border shadow-sm flex items-center justify-between px-3 lg:px-5 gap-3">
      {/* Left: Mobile Menu + Brand Crest */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onToggleMobileMenu}
          className="lg:hidden p-2 rounded-lg text-ink-secondary hover:text-ink hover:bg-elevated transition-colors shrink-0"
          aria-label="Toggle navigation"
        >
          <Menu size={20} />
        </button>

        <button
          type="button"
          onClick={onGoHome}
          className="flex items-center gap-2.5 text-left group shrink-0"
        >
          <div className="w-9 h-9 rounded-lg bg-burgundy text-white flex items-center justify-center shadow-sm border border-gold/40 shrink-0 group-hover:bg-burgundy-hover transition-colors">
            <BookOpen size={18} />
          </div>
          <div className="hidden lg:flex flex-col leading-tight min-w-0 max-w-[200px]">
            <span className="font-serif font-semibold text-base tracking-tight text-ink truncate">
              {t('app.title', lang)}
            </span>
            <span className="text-[11px] uppercase tracking-widest text-gold font-medium truncate">
              {currentReferenceLabel || t('app.subtitle', lang)}
            </span>
          </div>
        </button>
      </div>

      {/* Center: Quick Search Trigger (Ctrl+K) */}
      <button
        type="button"
        onClick={onOpenSearch}
        className="flex-1 min-w-0 max-w-md h-9 px-3 rounded-lg bg-elevated/80 hover:bg-elevated border border-border hover:border-border-strong text-ink-muted flex items-center justify-between gap-2 transition-colors text-sm overflow-hidden"
      >
        <span className="flex items-center gap-2 min-w-0 truncate">
          <Search size={15} className="text-burgundy shrink-0" />
          <span className="truncate hidden xl:inline">{t('search.placeholder', lang)}</span>
          <span className="truncate xl:hidden">{t('search.short', lang)}</span>
        </span>
        <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[11px] font-mono bg-surface border border-border rounded text-ink-muted shrink-0">
          Ctrl K
        </kbd>
      </button>

      {/* Right: Theme Switcher, Bilingual Toggle, Settings, User / Local Storage */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        {/* Theme Segmented Control */}
        <div
          className="hidden md:flex items-center bg-elevated border border-border rounded-lg p-0.5"
          role="group"
          aria-label="Theme"
        >
          <button
            type="button"
            onClick={() => onChangeTheme('ivory')}
            title={t('theme.ivory', lang)}
            className={`px-2 py-1 rounded-md text-xs font-medium flex items-center gap-1 transition-colors ${
              theme === 'ivory'
                ? 'bg-surface text-burgundy shadow-sm'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            <Sun size={13} />
            <span className="hidden xl:inline">{t('theme.ivory', lang)}</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeTheme('sepia')}
            title={t('theme.sepia', lang)}
            className={`px-2 py-1 rounded-md text-xs font-medium flex items-center gap-1 transition-colors ${
              theme === 'sepia'
                ? 'bg-surface text-burgundy shadow-sm'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            <Coffee size={13} />
            <span className="hidden xl:inline">{t('theme.sepia', lang)}</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeTheme('dark')}
            title={t('theme.dark', lang)}
            className={`px-2 py-1 rounded-md text-xs font-medium flex items-center gap-1 transition-colors ${
              theme === 'dark'
                ? 'bg-surface text-gold shadow-sm'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            <Moon size={13} />
            <span className="hidden xl:inline">{t('theme.dark', lang)}</span>
          </button>
        </div>

        {/* Bilingual EN / KO Toggle */}
        <div
          className="flex items-center bg-elevated border border-border rounded-lg p-0.5"
          role="group"
          aria-label="Language"
        >
          <button
            type="button"
            onClick={() => onChangeLang('en')}
            className={`px-2 py-1 rounded-md text-xs font-semibold transition-colors ${
              lang === 'en'
                ? 'bg-burgundy text-white shadow-sm'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => onChangeLang('ko')}
            className={`px-2 py-1 rounded-md text-xs font-semibold transition-colors ${
              lang === 'ko'
                ? 'bg-burgundy text-white shadow-sm'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            한국어
          </button>
        </div>

        {/* Share / Install App */}
        <button
          type="button"
          onClick={onOpenShare}
          title={lang === 'ko' ? '앱 설치 및 가족 공유' : 'Install App & Share'}
          aria-label={lang === 'ko' ? '앱 설치 및 가족 공유' : 'Install App & Share'}
          className="relative h-9 px-2 sm:px-2.5 rounded-lg bg-elevated hover:bg-subtle border border-border hover:border-border-strong text-burgundy text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0"
        >
          <Share2 size={15} />
          <span className="hidden sm:inline">
            {canInstall && !isInstalled
              ? lang === 'ko'
                ? '설치·공유'
                : 'Install'
              : lang === 'ko'
              ? '공유'
              : 'Share'}
          </span>
          {canInstall && !isInstalled && (
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-gold border border-surface" />
          )}
        </button>

        {/* Settings */}
        <button
          type="button"
          onClick={onOpenSettings}
          title={t('nav.settings', lang)}
          className="p-2 rounded-lg text-ink-secondary hover:text-ink hover:bg-elevated border border-transparent hover:border-border transition-colors shrink-0"
        >
          <Settings size={18} />
        </button>

        {/* Auth / Local Browser Storage Badge */}
        <button
          type="button"
          onClick={onOpenAuth}
          className={`h-9 px-2.5 sm:px-3 rounded-lg border text-xs font-medium flex items-center gap-1.5 transition-colors ${
            standalone
              ? 'bg-gold-soft/50 border-gold/40 text-ink hover:bg-gold-soft'
              : user && !user.isGuest
              ? 'bg-burgundy-soft border-burgundy/30 text-burgundy hover:bg-burgundy/15'
              : 'bg-elevated border-border text-ink-secondary hover:text-ink hover:border-border-strong'
          }`}
        >
          {standalone ? (
            <Database size={14} className="text-gold" />
          ) : user && !user.isGuest ? (
            <UserCheck size={15} />
          ) : (
            <User size={15} />
          )}
          <span className="hidden sm:inline max-w-[120px] truncate">
            {standalone
              ? lang === 'ko'
                ? '로컬 브라우저 저장'
                : 'Local Storage'
              : user && !user.isGuest
              ? user.displayName
              : t('auth.signIn', lang)}
          </span>
        </button>
      </div>
    </header>
  );
};
