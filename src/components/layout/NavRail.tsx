import React from 'react';
import {
  BookOpen,
  CalendarCheck,
  ChevronsLeft,
  ChevronsRight,
  Columns2,
  Compass,
  Library,
  Map,
  Music,
  NotebookPen,
  Settings,
  X,
} from 'lucide-react';
import type { NavSection, UiLanguage } from '../../../shared/types';
import { t, type TranslationKey } from '../../lib/i18n';

export interface NavRailProps {
  activeSection: NavSection;
  lang: UiLanguage;
  collapsed: boolean;
  mobileOpen: boolean;
  savedStudyCount: number;
  onSelectSection: (section: NavSection) => void;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
  onOpenSettings: () => void;
}

const NAV_ITEMS: Array<{
  id: NavSection;
  labelKey: TranslationKey;
  Icon: React.FC<any>;
  subLabelEn?: string;
  subLabelKo?: string;
}> = [
  { id: 'reader', labelKey: 'nav.reader', Icon: BookOpen, subLabelEn: 'NKJV & Study', subLabelKo: '본문 & 주석' },
  { id: 'parallel', labelKey: 'nav.parallel', Icon: Columns2, subLabelEn: 'EN / KO Side-by-Side', subLabelKo: '영한 대조' },
  { id: 'topics', labelKey: 'nav.topics', Icon: Library, subLabelEn: "Nave's Index", subLabelKo: '주제별 성경' },
  { id: 'hymns', labelKey: 'nav.hymns', Icon: Music, subLabelEn: '찬송가 & Audio', subLabelKo: '찬송가 & 반주' },
  { id: 'maps', labelKey: 'nav.maps', Icon: Map, subLabelEn: 'OT & NT Atlas', subLabelKo: '구약·신약 지도' },
  { id: 'notes', labelKey: 'nav.notes', Icon: NotebookPen, subLabelEn: 'Notes & Sermons', subLabelKo: '묵상·설교 노트' },
  { id: 'plans', labelKey: 'nav.plans', Icon: CalendarCheck, subLabelEn: 'Daily Tracker', subLabelKo: '통독 진행표' },
];

export const NavRail: React.FC<NavRailProps> = ({
  activeSection,
  lang,
  collapsed,
  mobileOpen,
  savedStudyCount,
  onSelectSection,
  onToggleCollapse,
  onCloseMobile,
  onOpenSettings,
}) => {
  const renderNavList = (isCollapsed: boolean, onAfterSelect?: () => void) => (
    <nav className="flex-1 py-3 px-2 space-y-1 overflow-y-auto">
      {NAV_ITEMS.map(({ id, labelKey, Icon, subLabelEn, subLabelKo }) => {
        const active = activeSection === id;
        const label = t(labelKey, lang);
        const sub = lang === 'ko' ? subLabelKo : subLabelEn;
        return (
          <button
            key={id}
            type="button"
            title={isCollapsed ? label : undefined}
            onClick={() => {
              onSelectSection(id);
              onAfterSelect?.();
            }}
            className={`w-full relative flex items-center gap-3 rounded-lg transition-all text-left ${
              isCollapsed ? 'justify-center px-2 py-2.5' : 'px-3 py-2.5'
            } ${
              active
                ? 'bg-burgundy-soft text-burgundy font-semibold shadow-sm'
                : 'text-ink-secondary hover:text-ink hover:bg-elevated'
            }`}
          >
            {active && (
              <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full bg-burgundy" />
            )}
            <Icon size={19} className={active ? 'text-burgundy shrink-0' : 'text-ink-muted shrink-0'} />
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <div className="text-sm leading-tight truncate">{label}</div>
                {sub && (
                  <div className="text-[11px] text-ink-muted truncate mt-0.5 font-normal">
                    {sub}
                  </div>
                )}
              </div>
            )}
            {!isCollapsed && id === 'notes' && savedStudyCount > 0 && (
              <span className="px-1.5 py-0.5 text-[11px] font-semibold rounded-full bg-gold-soft text-gold">
                {savedStudyCount}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Desktop Left Rail */}
      <aside
        className={`hidden lg:flex flex-col shrink-0 bg-surface border-r border-border transition-all duration-200 ${
          collapsed ? 'w-16' : 'w-60'
        }`}
      >
        {renderNavList(collapsed)}

        <div className="p-2 border-t border-border space-y-1">
          {!collapsed && (
            <div className="px-3 py-2 rounded-lg bg-elevated/70 border border-border/70 text-[11px] text-ink-muted flex items-center gap-2">
              <Compass size={14} className="text-gold shrink-0" />
              <span className="leading-snug">
                {lang === 'ko'
                  ? '5대 클래식 주석 · 스트롱 원어 · 찬송가 · 성경지도'
                  : '5 Classic Scholars · Strong’s · Hymnal · Atlas'}
              </span>
            </div>
          )}
          <button
            type="button"
            onClick={onToggleCollapse}
            className="w-full flex items-center justify-center gap-2 px-2.5 py-2 rounded-lg text-xs text-ink-muted hover:text-ink hover:bg-elevated transition-colors"
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronsRight size={16} /> : <ChevronsLeft size={16} />}
            {!collapsed && (
              <span>{lang === 'ko' ? '사이드바 접기' : 'Collapse Rail'}</span>
            )}
          </button>
        </div>
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <div className="relative w-72 max-w-[82vw] bg-surface border-r border-border flex flex-col shadow-2xl z-10">
            <div className="h-14 px-4 border-b border-border flex items-center justify-between">
              <span className="font-serif font-semibold text-base text-burgundy">
                {t('app.title', lang)}
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                className="p-1.5 rounded-lg text-ink-muted hover:text-ink hover:bg-elevated"
              >
                <X size={18} />
              </button>
            </div>
            {renderNavList(false, onCloseMobile)}
            <div className="p-3 border-t border-border">
              <button
                type="button"
                onClick={() => {
                  onCloseMobile();
                  onOpenSettings();
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-ink-secondary hover:bg-elevated"
              >
                <Settings size={16} />
                <span>{t('nav.settings', lang)}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
