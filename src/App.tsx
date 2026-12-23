import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_APP_SETTINGS,
  type AppSettings,
  type CustomBibleMeta,
  type NavSection,
  type ReadingPlanProgress,
  type SermonNote,
  type StudyDataBundle,
  type ThemeMode,
  type UiLanguage,
  type UserBookmark,
  type UserHighlight,
  type UserProfile,
  type VerseNote,
} from '../shared/types';
import { AuthModal } from './components/layout/AuthModal';
import { NavRail } from './components/layout/NavRail';
import { SettingsModal } from './components/layout/SettingsModal';
import { ShareInstallModal } from './components/layout/ShareInstallModal';
import { TopBar } from './components/layout/TopBar';
import { BibleReader } from './components/reader/BibleReader';
import { QuickSearchModal } from './components/reader/QuickSearchModal';
import { PersonalStudyPanel } from './components/study/PersonalStudyPanel';
import { ReadingPlansPanel } from './components/study/ReadingPlansPanel';
import { type StudyDrawerTab } from './components/study/StudyDrawer';
import { TopicExplorer } from './components/study/TopicExplorer';
import { HymnBookView } from './components/hymns';
import { BibleAtlasView, SmartChapterMapPanel } from './components/maps';
import { formatReference } from './data/books';
import { getOfflineChapter, useOfflineBibleReady } from './data/offlineBible';
import { searchHymns as searchKoreanHymns } from './data/hymns';
import { api, isStandaloneMode, loadGuestStudyData, saveGuestStudyData } from './lib/api';

function upsertById<T extends { id: string }>(items: T[], next: T): T[] {
  const idx = items.findIndex((i) => i.id === next.id);
  if (idx >= 0) {
    const copy = [...items];
    copy[idx] = next;
    return copy;
  }
  return [next, ...items];
}

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [customBibles, setCustomBibles] = useState<CustomBibleMeta[]>([]);

  // Core Study Data (persisted to disk when signed in, localStorage in guest mode)
  const [highlights, setHighlights] = useState<UserHighlight[]>([]);
  const [bookmarks, setBookmarks] = useState<UserBookmark[]>([]);
  const [notes, setNotes] = useState<VerseNote[]>([]);
  const [sermons, setSermons] = useState<SermonNote[]>([]);
  const [readingPlans, setReadingPlans] = useState<ReadingPlanProgress[]>([]);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_APP_SETTINGS);

  // Navigation & Cross-Module Deep Link State
  const [activeSection, setActiveSection] = useState<NavSection>('reader');
  const [currentBookId, setCurrentBookId] = useState<number>(43); // John
  const [currentChapter, setCurrentChapter] = useState<number>(3); // Chapter 3
  const [focusedVerse, setFocusedVerse] = useState<number | undefined>(undefined);
  const [readerDrawerTab, setReaderDrawerTab] = useState<StudyDrawerTab | undefined>(undefined);
  const [readerStrongsNumber, setReaderStrongsNumber] = useState<string | null>(null);
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [selectedHymnNumber, setSelectedHymnNumber] = useState<number | undefined>(undefined);
  const [mapFocus, setMapFocus] = useState<{ eraId?: string; locationId?: string }>({});

  const [railCollapsed, setRailCollapsed] = useState<boolean>(
    () => typeof window !== 'undefined' && window.innerWidth < 1200
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);

  // PWA Installability state (Chrome / Samsung Internet WebAPK)
  const [deferredInstallPrompt, setDeferredInstallPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia?.('(display-mode: standalone)')?.matches === true ||
      (window.navigator as any)?.standalone === true
    );
  });

  useEffect(() => {
    const onBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredInstallPrompt(e);
    };
    const onAppInstalled = () => {
      setIsInstalled(true);
      setDeferredInstallPrompt(null);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  const handleTriggerInstall = useCallback(async (): Promise<boolean> => {
    if (!deferredInstallPrompt) return false;
    try {
      await deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;
      if (choice?.outcome === 'accepted') {
        setIsInstalled(true);
        setDeferredInstallPrompt(null);
        return true;
      }
    } catch {
      // ignore prompt errors
    }
    return false;
  }, [deferredInstallPrompt]);

  const applyBundle = useCallback((bundle: StudyDataBundle) => {
    setHighlights(bundle.highlights || []);
    setBookmarks(bundle.bookmarks || []);
    setNotes(bundle.notes || []);
    setSermons(bundle.sermons || []);
    setReadingPlans(bundle.readingPlans || []);
    setSettings({ ...DEFAULT_APP_SETTINGS, ...(bundle.settings || {}) });
    if (bundle.customBibles) setCustomBibles(bundle.customBibles);
  }, []);

  // Hydrate auth & study data on mount
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [meRes, healthRes] = await Promise.all([api.me(), api.health()]);
        if (!active) return;
        setCustomBibles(healthRes.customBibles || []);
        if (meRes.user && meRes.studyData) {
          setUser(meRes.user);
          applyBundle(meRes.studyData);
        } else {
          applyBundle(loadGuestStudyData());
        }
      } catch {
        if (active) applyBundle(loadGuestStudyData());
      }
    })();
    return () => {
      active = false;
    };
  }, [applyBundle]);

  // Apply reading theme to <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', settings.theme);
  }, [settings.theme]);

  // Global Cmd/Ctrl+K quick search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isSignedIn = Boolean(user && !user.isGuest);

  const persistGuestSnapshot = useCallback(
    (override: Partial<StudyDataBundle>) => {
      saveGuestStudyData({
        highlights: override.highlights ?? highlights,
        bookmarks: override.bookmarks ?? bookmarks,
        notes: override.notes ?? notes,
        sermons: override.sermons ?? sermons,
        readingPlans: override.readingPlans ?? readingPlans,
        settings: override.settings ?? settings,
      });
    },
    [highlights, bookmarks, notes, sermons, readingPlans, settings]
  );

  // ==========================================================================
  // Persistence Handlers (Authenticated Backend <-> Guest LocalStorage)
  // ==========================================================================

  const handleUpdateSettings = useCallback(
    (patch: Partial<AppSettings>) => {
      setSettings((prev) => {
        const next = { ...prev, ...patch };
        if (isSignedIn) {
          api.saveSettings(patch).catch(() => {});
        } else {
          persistGuestSnapshot({ settings: next });
        }
        return next;
      });
    },
    [isSignedIn, persistGuestSnapshot]
  );

  const handleSaveHighlight = useCallback(
    (highlight: UserHighlight) => {
      setHighlights((prev) => {
        const filtered = prev.filter(
          (h) =>
            h.id !== highlight.id &&
            !(
              h.bookId === highlight.bookId &&
              h.chapter === highlight.chapter &&
              h.verse === highlight.verse
            )
        );
        const next = [highlight, ...filtered];
        if (isSignedIn) {
          api.saveHighlight(highlight).catch(() => {});
        } else {
          persistGuestSnapshot({ highlights: next });
        }
        return next;
      });
    },
    [isSignedIn, persistGuestSnapshot]
  );

  const handleDeleteHighlight = useCallback(
    (id: string) => {
      setHighlights((prev) => {
        const next = prev.filter((h) => h.id !== id);
        if (isSignedIn) {
          api.deleteHighlight(id).catch(() => {});
        } else {
          persistGuestSnapshot({ highlights: next });
        }
        return next;
      });
    },
    [isSignedIn, persistGuestSnapshot]
  );

  const handleSaveBookmark = useCallback(
    (bookmark: UserBookmark) => {
      setBookmarks((prev) => {
        const next = upsertById(prev, bookmark);
        if (isSignedIn) {
          api.saveBookmark(bookmark).catch(() => {});
        } else {
          persistGuestSnapshot({ bookmarks: next });
        }
        return next;
      });
    },
    [isSignedIn, persistGuestSnapshot]
  );

  const handleDeleteBookmark = useCallback(
    (id: string) => {
      setBookmarks((prev) => {
        const next = prev.filter((b) => b.id !== id);
        if (isSignedIn) {
          api.deleteBookmark(id).catch(() => {});
        } else {
          persistGuestSnapshot({ bookmarks: next });
        }
        return next;
      });
    },
    [isSignedIn, persistGuestSnapshot]
  );

  const handleSaveNote = useCallback(
    (note: VerseNote) => {
      setNotes((prev) => {
        const next = upsertById(prev, note);
        if (isSignedIn) {
          api.saveNote(note).catch(() => {});
        } else {
          persistGuestSnapshot({ notes: next });
        }
        return next;
      });
    },
    [isSignedIn, persistGuestSnapshot]
  );

  const handleDeleteNote = useCallback(
    (id: string) => {
      setNotes((prev) => {
        const next = prev.filter((n) => n.id !== id);
        if (isSignedIn) {
          api.deleteNote(id).catch(() => {});
        } else {
          persistGuestSnapshot({ notes: next });
        }
        return next;
      });
    },
    [isSignedIn, persistGuestSnapshot]
  );

  const handleSaveSermon = useCallback(
    (sermon: SermonNote) => {
      setSermons((prev) => {
        const next = upsertById(prev, sermon);
        if (isSignedIn) {
          api.saveSermon(sermon).catch(() => {});
        } else {
          persistGuestSnapshot({ sermons: next });
        }
        return next;
      });
    },
    [isSignedIn, persistGuestSnapshot]
  );

  const handleDeleteSermon = useCallback(
    (id: string) => {
      setSermons((prev) => {
        const next = prev.filter((s) => s.id !== id);
        if (isSignedIn) {
          api.deleteSermon(id).catch(() => {});
        } else {
          persistGuestSnapshot({ sermons: next });
        }
        return next;
      });
    },
    [isSignedIn, persistGuestSnapshot]
  );

  const handleSaveReadingPlan = useCallback(
    (progress: ReadingPlanProgress) => {
      setReadingPlans((prev) => {
        const idx = prev.findIndex((p) => p.planId === progress.planId);
        const next =
          idx >= 0 ? prev.map((p, i) => (i === idx ? progress : p)) : [...prev, progress];
        if (isSignedIn) {
          api.saveReadingPlan(progress).catch(() => {});
        } else {
          persistGuestSnapshot({ readingPlans: next });
        }
        return next;
      });
    },
    [isSignedIn, persistGuestSnapshot]
  );

  const handleDeleteReadingPlan = useCallback(
    (planId: string) => {
      setReadingPlans((prev) => {
        const next = prev.filter((p) => p.planId !== planId);
        if (isSignedIn) {
          api.deleteReadingPlan(planId).catch(() => {});
        } else {
          persistGuestSnapshot({ readingPlans: next });
        }
        return next;
      });
    },
    [isSignedIn, persistGuestSnapshot]
  );

  const handleToggleFavoriteHymn = useCallback(
    (hymnNumber: number) => {
      const current = settings.favoriteHymns ?? [1, 8, 305, 369, 413];
      const next = current.includes(hymnNumber)
        ? current.filter((n) => n !== hymnNumber)
        : [...current, hymnNumber];
      handleUpdateSettings({ favoriteHymns: next });
    },
    [settings.favoriteHymns, handleUpdateSettings]
  );

  const standalone = isStandaloneMode();

  const handleImportStudyData = useCallback(
    (bundle: StudyDataBundle) => {
      applyBundle(bundle);
      if (isSignedIn) {
        for (const h of bundle.highlights) api.saveHighlight(h).catch(() => {});
        for (const b of bundle.bookmarks) api.saveBookmark(b).catch(() => {});
        for (const n of bundle.notes) api.saveNote(n).catch(() => {});
        for (const s of bundle.sermons) api.saveSermon(s).catch(() => {});
        for (const p of bundle.readingPlans) api.saveReadingPlan(p).catch(() => {});
        if (bundle.settings) api.saveSettings(bundle.settings).catch(() => {});
      } else {
        saveGuestStudyData(bundle);
      }
    },
    [applyBundle, isSignedIn]
  );

  const currentStudyBundle: StudyDataBundle = useMemo(
    () => ({ highlights, bookmarks, notes, sermons, readingPlans, settings }),
    [highlights, bookmarks, notes, sermons, readingPlans, settings]
  );

  const handleLogout = async () => {
    try {
      await api.logout();
    } catch {
      // ignore
    }
    setUser(null);
    applyBundle(loadGuestStudyData());
  };

  // ==========================================================================
  // Cross-Module Navigation (Topics, Hymns, Maps, Notes, Plans -> Bible Reader)
  // ==========================================================================

  const handleNavigateToVerse = useCallback(
    (bookId: number, chapter: number, verse?: number) => {
      setCurrentBookId(bookId);
      setCurrentChapter(chapter);
      setFocusedVerse(verse);
      setActiveSection((prev) => (prev === 'parallel' ? 'parallel' : 'reader'));
    },
    []
  );

  const handleOpenFullAtlas = useCallback((eraId: string, locationId?: string) => {
    setMapFocus({ eraId, locationId });
    setActiveSection('maps');
  }, []);

  const handleSearchHymns = useCallback((query: string) => {
    return searchKoreanHymns(query)
      .slice(0, 8)
      .map((h) => ({
        number: h.number,
        titleKo: h.titleKo,
        titleEn: h.titleEn,
      }));
  }, []);

  // Verse text snapshot for SmartChapterMapPanel place-name auto-detection
  const offlineBibleReady = useOfflineBibleReady(settings.primaryVersion);
  const currentChapterTexts = useMemo(() => {
    void offlineBibleReady;
    const ch = getOfflineChapter(settings.primaryVersion, currentBookId, currentChapter);
    return ch.verses.map((v) => v.text);
  }, [settings.primaryVersion, currentBookId, currentChapter, offlineBibleReady]);

  const currentReferenceLabel = useMemo(
    () =>
      formatReference(
        { bookId: currentBookId, chapter: currentChapter, verse: focusedVerse },
        settings.uiLanguage
      ),
    [currentBookId, currentChapter, focusedVerse, settings.uiLanguage]
  );

  const savedStudyCount =
    highlights.length + bookmarks.length + notes.length + sermons.length;

  const smartMapSlot = settings.showSmartChapterMap ? (
    <SmartChapterMapPanel
      bookId={currentBookId}
      chapter={currentChapter}
      verseTexts={currentChapterTexts}
      lang={settings.uiLanguage}
      onNavigateToVerse={handleNavigateToVerse}
      onOpenFullAtlas={handleOpenFullAtlas}
    />
  ) : undefined;

  return (
    <div className="h-screen flex flex-col bg-canvas text-ink overflow-hidden">
      <TopBar
        lang={settings.uiLanguage}
        theme={settings.theme}
        user={user}
        standalone={standalone}
        canInstall={Boolean(deferredInstallPrompt)}
        isInstalled={isInstalled}
        currentReferenceLabel={currentReferenceLabel}
        onChangeLang={(uiLanguage: UiLanguage) => handleUpdateSettings({ uiLanguage })}
        onChangeTheme={(theme: ThemeMode) => handleUpdateSettings({ theme })}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenShare={() => setShareModalOpen(true)}
        onOpenSettings={() => setSettingsModalOpen(true)}
        onOpenAuth={() => setAuthModalOpen(true)}
        onToggleMobileMenu={() => setMobileMenuOpen((v) => !v)}
        onGoHome={() => setActiveSection('reader')}
      />

      <div className="flex-1 flex min-h-0 overflow-hidden">
        <NavRail
          activeSection={activeSection}
          lang={settings.uiLanguage}
          collapsed={railCollapsed}
          mobileOpen={mobileMenuOpen}
          savedStudyCount={savedStudyCount}
          onSelectSection={setActiveSection}
          onToggleCollapse={() => setRailCollapsed((v) => !v)}
          onCloseMobile={() => setMobileMenuOpen(false)}
          onOpenSettings={() => setSettingsModalOpen(true)}
        />

        <main className="flex-1 min-w-0 min-h-0 overflow-y-auto bg-canvas">
          {(activeSection === 'reader' || activeSection === 'parallel') && (
            <BibleReader
              bookId={currentBookId}
              chapter={currentChapter}
              focusedVerse={focusedVerse}
              parallelMode={activeSection === 'parallel'}
              lang={settings.uiLanguage}
              settings={settings}
              onUpdateSettings={handleUpdateSettings}
              onNavigate={handleNavigateToVerse}
              highlights={highlights}
              bookmarks={bookmarks}
              notes={notes}
              customBibles={customBibles}
              onSaveHighlight={handleSaveHighlight}
              onDeleteHighlight={handleDeleteHighlight}
              onSaveBookmark={handleSaveBookmark}
              onDeleteBookmark={handleDeleteBookmark}
              onSaveNote={handleSaveNote}
              onDeleteNote={handleDeleteNote}
              initialDrawerTab={readerDrawerTab}
              initialStrongsNumber={readerStrongsNumber}
              smartMapSlot={smartMapSlot}
            />
          )}

          {activeSection === 'topics' && (
            <TopicExplorer
              lang={settings.uiLanguage}
              primaryVersion={settings.primaryVersion}
              initialTopicId={selectedTopicId}
              onNavigateToVerse={handleNavigateToVerse}
            />
          )}

          {activeSection === 'hymns' && (
            <HymnBookView
              lang={settings.uiLanguage}
              onNavigateToVerse={handleNavigateToVerse}
              favoriteHymns={settings.favoriteHymns}
              onToggleFavorite={handleToggleFavoriteHymn}
              initialHymnNumber={selectedHymnNumber}
            />
          )}

          {activeSection === 'maps' && (
            <BibleAtlasView
              lang={settings.uiLanguage}
              initialEraId={mapFocus.eraId}
              initialLocationId={mapFocus.locationId}
              onNavigateToVerse={handleNavigateToVerse}
            />
          )}

          {activeSection === 'notes' && (
            <PersonalStudyPanel
              lang={settings.uiLanguage}
              primaryVersion={settings.primaryVersion}
              highlights={highlights}
              bookmarks={bookmarks}
              notes={notes}
              sermons={sermons}
              onDeleteHighlight={handleDeleteHighlight}
              onDeleteBookmark={handleDeleteBookmark}
              onSaveNote={handleSaveNote}
              onDeleteNote={handleDeleteNote}
              onSaveSermon={handleSaveSermon}
              onDeleteSermon={handleDeleteSermon}
              onNavigateToVerse={handleNavigateToVerse}
            />
          )}

          {activeSection === 'plans' && (
            <ReadingPlansPanel
              lang={settings.uiLanguage}
              progressList={readingPlans}
              onSaveProgress={handleSaveReadingPlan}
              onDeleteProgress={handleDeleteReadingPlan}
              onNavigateToPassage={(b, c) => handleNavigateToVerse(b, c)}
            />
          )}
        </main>
      </div>

      {/* Universal Quick Search Modal (Cmd/Ctrl+K) */}
      <QuickSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        lang={settings.uiLanguage}
        primaryVersion={settings.primaryVersion}
        onNavigateToVerse={(bookId, chapter, verse) => {
          handleNavigateToVerse(bookId, chapter, verse);
          setSearchOpen(false);
        }}
        onSelectTopic={(topicId) => {
          setSelectedTopicId(topicId);
          setActiveSection('topics');
          setSearchOpen(false);
        }}
        onSelectStrongs={(strongsNumber) => {
          setReaderDrawerTab('wordstudy');
          setReaderStrongsNumber(strongsNumber);
          setActiveSection('reader');
          setSearchOpen(false);
        }}
        onSelectHymn={(hymnNumber) => {
          setSelectedHymnNumber(hymnNumber);
          setActiveSection('hymns');
          setSearchOpen(false);
        }}
        searchHymns={handleSearchHymns}
      />

      {/* Local User Auth Modal / Standalone Storage Panel */}
      <AuthModal
        open={authModalOpen}
        lang={settings.uiLanguage}
        user={user}
        standalone={standalone}
        guestData={currentStudyBundle}
        onClose={() => setAuthModalOpen(false)}
        onAuthSuccess={(u, data) => {
          setUser(u);
          applyBundle(data);
        }}
        onImportStudyData={handleImportStudyData}
        onLogout={handleLogout}
      />

      {/* Install App & One-Tap Family Share Modal (with QR Code) */}
      <ShareInstallModal
        open={shareModalOpen}
        lang={settings.uiLanguage}
        canInstall={Boolean(deferredInstallPrompt)}
        isInstalled={isInstalled}
        onTriggerInstall={handleTriggerInstall}
        onClose={() => setShareModalOpen(false)}
      />

      {/* Study Bible Settings, Typography, Backup/Restore, API Keys & Custom JSON Importer */}
      <SettingsModal
        open={settingsModalOpen}
        lang={settings.uiLanguage}
        settings={settings}
        standalone={standalone}
        studyData={currentStudyBundle}
        customBibles={customBibles}
        onClose={() => setSettingsModalOpen(false)}
        onUpdateSettings={handleUpdateSettings}
        onCustomBiblesChanged={setCustomBibles}
        onImportStudyData={handleImportStudyData}
      />
    </div>
  );
}
