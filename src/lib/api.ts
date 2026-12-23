import type {
  AppSettings,
  BibleVerse,
  BibleVersionId,
  ChapterData,
  CommentaryEntry,
  CustomBibleMeta,
  ReadingPlanProgress,
  ScholarId,
  SearchResult,
  SermonNote,
  StudyDataBundle,
  UserBookmark,
  UserHighlight,
  UserProfile,
  VerseNote,
} from '../../shared/types';

const GUEST_STORAGE_KEY = 'logos_study_bible_guest_v1';
const CUSTOM_BIBLES_STORAGE_KEY = 'logos_study_bible_custom_v1';
const CHAPTER_CACHE_PREFIX = 'logos_bible_ch_cache_v1:';
const COMM_CACHE_PREFIX = 'logos_bible_cm_cache_v1:';
const LIVE_PREF_KEY = 'logos_bible_prefer_live_v1';

// In-memory fallback if strict browser blocks localStorage on file://
const memoryStorage = new Map<string, string>();

function storageGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return memoryStorage.get(key) ?? null;
  }
}

function storageSet(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    memoryStorage.set(key, value);
  }
}

export function isStandaloneMode(): boolean {
  if (typeof window === 'undefined') return false;
  if ((window as any).__STANDALONE_MODE__ === true) return true;
  const proto = window.location?.protocol || '';
  const origin = window.location?.origin || '';
  return proto === 'file:' || proto === 'about:' || origin === 'null';
}

export function getPreferLiveOnlineApi(): boolean {
  return storageGet(LIVE_PREF_KEY) === 'true';
}

export function setPreferLiveOnlineApi(enabled: boolean): void {
  storageSet(LIVE_PREF_KEY, enabled ? 'true' : 'false');
  if (enabled) providerBackoffUntil.clear();
}

// ============================================================================
// Bundled Offline Coverage Sets (for zero-latency offline-first standalone)
// ============================================================================

const BUNDLED_CHAPTER_SET = new Set<string>([
  '1:1', '1:2', '1:3', '1:12', '1:22',
  '2:14', '2:20',
  '19:1', '19:23', '19:27', '19:46', '19:51', '19:91', '19:119', '19:121', '19:139',
  '20:3', '23:40', '23:53',
  '40:5', '40:6', '40:7', '40:28',
  '41:1', '42:2', '42:15',
  '43:1', '43:3', '43:4', '43:14', '43:15',
  '44:2', '44:16',
  '45:3', '45:5', '45:8', '45:12',
  '46:13', '48:5', '49:2', '49:6', '50:4',
  '58:11', '59:1', '62:4',
  '66:1', '66:2', '66:3', '66:21', '66:22',
]);

const BUNDLED_COMMENTARY_SET = new Set<string>([
  '1:1', '1:12', '2:20', '19:23', '19:91', '19:139', '23:53',
  '40:5', '43:1', '43:3', '43:14', '45:8', '46:13', '49:2', '49:6',
  '50:4', '58:11', '66:21',
]);

const USFM_BOOKS = [
  '', 'GEN', 'EXO', 'LEV', 'NUM', 'DEU', 'JOS', 'JDG', 'RUT', '1SA', '2SA',
  '1KI', '2KI', '1CH', '2CH', 'EZR', 'NEH', 'EST', 'JOB', 'PSA', 'PRO',
  'ECC', 'SNG', 'ISA', 'JER', 'LAM', 'EZK', 'DAN', 'HOS', 'JOL', 'AMO',
  'OBA', 'JON', 'MIC', 'NAM', 'HAB', 'ZEP', 'HAG', 'ZEC', 'MAL',
  'MAT', 'MRK', 'LUK', 'JHN', 'ACT', 'ROM', '1CO', '2CO', 'GAL', 'EPH',
  'PHP', 'COL', '1TH', '2TH', '1TI', '2TI', 'TIT', 'PHM', 'HEB', 'JAS',
  '1PE', '2PE', '1JN', '2JN', '3JN', 'JUD', 'REV',
];

const BIBLE_API_BOOK_NAMES = [
  '', 'genesis', 'exodus', 'leviticus', 'numbers', 'deuteronomy', 'joshua', 'judges', 'ruth',
  '1+samuel', '2+samuel', '1+kings', '2+kings', '1+chronicles', '2+chronicles', 'ezra', 'nehemiah',
  'esther', 'job', 'psalms', 'proverbs', 'ecclesiastes', 'song+of+solomon', 'isaiah', 'jeremiah',
  'lamentations', 'ezekiel', 'daniel', 'hosea', 'joel', 'amos', 'obadiah', 'jonah', 'micah',
  'nahum', 'habakkuk', 'zephaniah', 'haggai', 'zechariah', 'malachi',
  'matthew', 'mark', 'luke', 'john', 'acts', 'romans', '1+corinthians', '2+corinthians',
  'galatians', 'ephesians', 'philippians', 'colossians', '1+thessalonians', '2+thessalonians',
  '1+timothy', '2+timothy', 'titus', 'philemon', 'hebrews', 'james', '1+peter', '2+peter',
  '1+john', '2+john', '3+john', 'jude', 'revelation',
];

const BOLLS_VERSION_MAP: Record<string, string> = {
  NKJV: 'NKJV', KJV: 'KJV', ESV: 'ESV', NIV: 'NIV', NASB: 'NASB',
  WEB: 'WEB', BSB: 'BSB', KRV: 'KRV', NKRV: 'NKRV', RNKSV: 'RNKSV',
};

const HELLOAO_VERSION_MAP: Record<string, string> = {
  BSB: 'BSB', WEB: 'ENGWEBP', KJV: 'eng_kjv',
};

const HELLOAO_COMMENTARY_MAP: Record<ScholarId, string> = {
  henry: 'matthew-henry',
  gill: 'john-gill',
  jfb: 'jamieson-fausset-brown',
  barnes: 'albert-barnes',
  spurgeon: 'charles-spurgeon',
};

const providerBackoffUntil = new Map<string, number>();

function getHostKey(url: string): string {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}

function isProviderEligible(url?: string): boolean {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return false;
  if (!url) return true;
  const until = providerBackoffUntil.get(getHostKey(url)) ?? 0;
  return Date.now() >= until;
}

function isBrowserLiveEligible(): boolean {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return false;
  return true;
}

function stripHtmlTags(raw: string): string {
  return raw
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

async function fetchExternalWithTimeout(url: string, timeoutMs = 4000): Promise<Response | null> {
  if (!isProviderEligible(url)) return null;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    window.clearTimeout(timer);
    if (!res.ok) {
      providerBackoffUntil.set(getHostKey(url), Date.now() + 15_000);
      return null;
    }
    return res;
  } catch {
    window.clearTimeout(timer);
    providerBackoffUntil.set(getHostKey(url), Date.now() + 20_000);
    return null;
  }
}

// ============================================================================
// Standalone Local Custom Bibles & Study Backup Helpers
// ============================================================================

interface LocalCustomBibleRecord {
  meta: CustomBibleMeta;
  verses: Array<{ bookId: number; chapter: number; verse: number; text: string; heading?: string }>;
}

function loadLocalCustomBiblesMap(): Record<string, LocalCustomBibleRecord> {
  try {
    const raw = storageGet(CUSTOM_BIBLES_STORAGE_KEY);
    if (raw) return JSON.parse(raw) as Record<string, LocalCustomBibleRecord>;
  } catch {
    // ignore
  }
  return {};
}

function saveLocalCustomBiblesMap(map: Record<string, LocalCustomBibleRecord>): void {
  storageSet(CUSTOM_BIBLES_STORAGE_KEY, JSON.stringify(map));
}

function listLocalCustomBibles(): CustomBibleMeta[] {
  return Object.values(loadLocalCustomBiblesMap())
    .map((r) => r.meta)
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function loadGuestStudyData(): StudyDataBundle {
  try {
    const raw = storageGet(GUEST_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StudyDataBundle>;
      return {
        highlights: parsed.highlights ?? [],
        bookmarks: parsed.bookmarks ?? [],
        notes: parsed.notes ?? [],
        sermons: parsed.sermons ?? [],
        readingPlans: parsed.readingPlans ?? [],
        settings: parsed.settings ?? {},
        customBibles: parsed.customBibles ?? listLocalCustomBibles(),
      };
    }
  } catch {
    // ignore storage errors
  }
  return {
    highlights: [],
    bookmarks: [],
    notes: [],
    sermons: [],
    readingPlans: [],
    settings: {},
    customBibles: listLocalCustomBibles(),
  };
}

export function saveGuestStudyData(data: StudyDataBundle): void {
  storageSet(GUEST_STORAGE_KEY, JSON.stringify(data));
}

export function parseStudyBackupJson(raw: unknown): StudyDataBundle {
  if (!raw || typeof raw !== 'object') {
    throw new Error('Invalid backup JSON format.');
  }
  const obj = raw as Partial<StudyDataBundle>;
  return {
    highlights: Array.isArray(obj.highlights) ? obj.highlights : [],
    bookmarks: Array.isArray(obj.bookmarks) ? obj.bookmarks : [],
    notes: Array.isArray(obj.notes) ? obj.notes : [],
    sermons: Array.isArray(obj.sermons) ? obj.sermons : [],
    readingPlans: Array.isArray(obj.readingPlans) ? obj.readingPlans : [],
    settings: obj.settings && typeof obj.settings === 'object' ? obj.settings : {},
  };
}

// ============================================================================
// Direct Browser-Side Live Bible & Commentary Proxy (Standalone Mode)
// ============================================================================

async function fetchChapterStandalone(
  version: string,
  bookId: number,
  chapter: number
): Promise<ChapterData> {
  const ver = version.toUpperCase();

  // 1. Check Custom Imported Bible in localStorage
  const customRec = loadLocalCustomBiblesMap()[ver];
  if (customRec) {
    const verses: BibleVerse[] = customRec.verses
      .filter((v) => v.bookId === bookId && v.chapter === chapter)
      .sort((a, b) => a.verse - b.verse);
    if (verses.length > 0) {
      return { version: ver, bookId, chapter, verses, source: 'custom' };
    }
  }

  // 2. Check localStorage chapter cache
  const cacheKey = `${CHAPTER_CACHE_PREFIX}${ver}:${bookId}:${chapter}`;
  try {
    const cachedRaw = storageGet(cacheKey);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw) as ChapterData;
      if (Array.isArray(cached.verses) && cached.verses.length > 0) {
        return { ...cached, source: 'cache' };
      }
    }
  } catch {
    // ignore corrupt cache
  }

  // 3. Offline-first across all 1,189 bundled chapters unless user enabled live online APIs
  if (!getPreferLiveOnlineApi()) {
    return { version: ver, bookId, chapter, verses: [], source: 'fallback', fallbackNeeded: true };
  }

  // 4. Direct CORS fetch: Bolls.life
  const bollsSlug = BOLLS_VERSION_MAP[ver];
  if (bollsSlug && isBrowserLiveEligible()) {
    const res = await fetchExternalWithTimeout(
      `https://bolls.life/get-text/${bollsSlug}/${bookId}/${chapter}/`
    );
    if (res?.ok) {
      try {
        const arr = (await res.json()) as Array<{ verse: number; text: string }>;
        if (Array.isArray(arr) && arr.length > 0) {
          const verses: BibleVerse[] = arr.map((item) => ({
            bookId,
            chapter,
            verse: Number(item.verse),
            text: stripHtmlTags(String(item.text || '')),
          }));
          const payload: ChapterData = {
            version: ver,
            bookId,
            chapter,
            verses,
            source: 'live',
            fetchedAt: new Date().toISOString(),
          };
          storageSet(cacheKey, JSON.stringify(payload));
          return payload;
        }
      } catch {
        // fall through
      }
    }
  }

  // 5. Direct CORS fetch: HelloAO
  const helloId = HELLOAO_VERSION_MAP[ver];
  const usfm = USFM_BOOKS[bookId];
  if (helloId && usfm && isBrowserLiveEligible()) {
    const res = await fetchExternalWithTimeout(
      `https://bible.helloao.org/api/${helloId}/${usfm}/${chapter}.json`
    );
    if (res?.ok) {
      try {
        const data = (await res.json()) as {
          chapter?: { content?: Array<{ type: string; number?: number; content?: any[] }> };
        };
        const verses: BibleVerse[] = [];
        for (const item of data.chapter?.content || []) {
          if (item.type === 'verse' && item.number) {
            const text = (item.content || [])
              .map((c) => (typeof c === 'string' ? c : c?.text || ''))
              .join(' ')
              .replace(/\s+/g, ' ')
              .trim();
            if (text) verses.push({ bookId, chapter, verse: item.number, text });
          }
        }
        if (verses.length > 0) {
          const payload: ChapterData = {
            version: ver,
            bookId,
            chapter,
            verses,
            source: 'live',
            fetchedAt: new Date().toISOString(),
          };
          storageSet(cacheKey, JSON.stringify(payload));
          return payload;
        }
      } catch {
        // fall through
      }
    }
  }

  // 6. Direct CORS fetch: bible-api.com (English WEB/KJV fallback)
  const bookSlug = BIBLE_API_BOOK_NAMES[bookId];
  if (bookSlug && !['KRV', 'NKRV', 'RNKSV'].includes(ver) && isBrowserLiveEligible()) {
    const transParam = ver === 'KJV' ? '?translation=kjv' : '?translation=web';
    const res = await fetchExternalWithTimeout(
      `https://bible-api.com/${bookSlug}+${chapter}${transParam}`
    );
    if (res?.ok) {
      try {
        const data = (await res.json()) as { verses?: Array<{ verse: number; text: string }> };
        const verses: BibleVerse[] = (data.verses || []).map((v) => ({
          bookId,
          chapter,
          verse: Number(v.verse),
          text: String(v.text || '').replace(/\s+/g, ' ').trim(),
        }));
        if (verses.length > 0) {
          const payload: ChapterData = {
            version: ver,
            bookId,
            chapter,
            verses,
            source: 'live',
            fetchedAt: new Date().toISOString(),
          };
          storageSet(cacheKey, JSON.stringify(payload));
          return payload;
        }
      } catch {
        // fall through
      }
    }
  }

  return { version: ver, bookId, chapter, verses: [], source: 'fallback', fallbackNeeded: true };
}

async function searchBibleStandalone(
  query: string,
  version = 'NKJV'
): Promise<{ results: SearchResult[]; source: 'live' | 'cache' | 'fallback'; fallbackNeeded?: boolean }> {
  const q = query.trim();
  if (!q) return { results: [], source: 'fallback', fallbackNeeded: true };
  const ver = version.toUpperCase();
  const lower = q.toLowerCase();

  // Search local custom Bibles first
  const customMap = loadLocalCustomBiblesMap();
  const localHits: SearchResult[] = [];
  for (const rec of Object.values(customMap)) {
    for (const v of rec.verses) {
      if (v.text.toLowerCase().includes(lower)) {
        localHits.push({
          version: rec.meta.id,
          bookId: v.bookId,
          bookName: USFM_BOOKS[v.bookId] || `Book ${v.bookId}`,
          chapter: v.chapter,
          verse: v.verse,
          text: v.text,
          matchedTerms: [q],
        });
        if (localHits.length >= 25) break;
      }
    }
  }

  // If live online preference is active, also query Bolls.life directly
  const bollsSlug = BOLLS_VERSION_MAP[ver] || 'NKJV';
  if (getPreferLiveOnlineApi() && isBrowserLiveEligible()) {
    const res = await fetchExternalWithTimeout(
      `https://bolls.life/find/${bollsSlug}/?search=${encodeURIComponent(q)}`
    );
    if (res?.ok) {
      try {
        const arr = (await res.json()) as Array<{
          book: number;
          chapter: number;
          verse: number;
          text: string;
        }>;
        if (Array.isArray(arr) && arr.length > 0) {
          const liveHits: SearchResult[] = arr.slice(0, 30).map((item) => ({
            version: ver,
            bookId: Number(item.book),
            bookName: USFM_BOOKS[Number(item.book)] || `Book ${item.book}`,
            chapter: Number(item.chapter),
            verse: Number(item.verse),
            text: stripHtmlTags(String(item.text || '')),
            matchedTerms: [q],
          }));
          return { results: [...localHits, ...liveHits], source: 'live' };
        }
      } catch {
        // fall through
      }
    }
  }

  return { results: localHits, source: 'fallback', fallbackNeeded: true };
}

async function fetchCommentaryStandalone(
  scholar: ScholarId,
  bookId: number,
  chapter: number
): Promise<{ entries: CommentaryEntry[]; source: 'live' | 'cache' | 'fallback'; fallbackNeeded?: boolean }> {
  const cacheKey = `${COMM_CACHE_PREFIX}${scholar}:${bookId}:${chapter}`;
  try {
    const cachedRaw = storageGet(cacheKey);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw) as CommentaryEntry[];
      if (Array.isArray(cached) && cached.length > 0) {
        return { entries: cached, source: 'cache' };
      }
    }
  } catch {
    // ignore
  }

  const isBundled = BUNDLED_COMMENTARY_SET.has(`${bookId}:${chapter}`);
  if (isBundled && !getPreferLiveOnlineApi()) {
    return { entries: [], source: 'fallback', fallbackNeeded: true };
  }

  const helloId = HELLOAO_COMMENTARY_MAP[scholar];
  const usfm = USFM_BOOKS[bookId];
  if (helloId && usfm && isBrowserLiveEligible()) {
    const res = await fetchExternalWithTimeout(
      `https://bible.helloao.org/api/c/${helloId}/${usfm}/${chapter}.json`
    );
    if (res?.ok) {
      try {
        const data = (await res.json()) as {
          chapter?: { content?: Array<{ verse?: number; content?: any[] }> };
        };
        const entries: CommentaryEntry[] = [];
        let idx = 0;
        for (const item of data.chapter?.content || []) {
          const text = (item.content || [])
            .map((c) => (typeof c === 'string' ? c : c?.text || ''))
            .join('\n')
            .trim();
          if (text) {
            entries.push({
              id: `${scholar}-${bookId}-${chapter}-${++idx}`,
              scholar,
              bookId,
              chapter,
              verseStart: item.verse || 1,
              text,
              source: 'live',
            });
          }
        }
        if (entries.length > 0) {
          storageSet(cacheKey, JSON.stringify(entries));
          return { entries, source: 'live' };
        }
      } catch {
        // fall through
      }
    }
  }

  return { entries: [], source: 'fallback', fallbackNeeded: true };
}

// ============================================================================
// Standard Backend Fetch Helper (Full-Stack Server Mode)
// ============================================================================

async function apiFetch<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers || {}),
    },
    ...options,
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      if (body?.error) message = body.error;
    } catch {
      // ignore json parse failure
    }
    throw new Error(message);
  }

  return res.json() as Promise<T>;
}

export interface ApiHealthResponse {
  ok: boolean;
  liveApisAvailable: boolean;
  customBibles: CustomBibleMeta[];
  standalone?: boolean;
}

export const api = {
  async health(): Promise<ApiHealthResponse> {
    if (isStandaloneMode()) {
      return {
        ok: true,
        liveApisAvailable: isBrowserLiveEligible(),
        customBibles: listLocalCustomBibles(),
        standalone: true,
      };
    }
    return apiFetch<ApiHealthResponse>('/api/health');
  },

  async getChapter(
    version: BibleVersionId | string,
    bookId: number,
    chapter: number
  ): Promise<ChapterData> {
    if (isStandaloneMode()) {
      return fetchChapterStandalone(version, bookId, chapter);
    }
    try {
      return await apiFetch<ChapterData>(
        `/api/bible/${encodeURIComponent(version)}/${bookId}/${chapter}`
      );
    } catch {
      return {
        version,
        bookId,
        chapter,
        verses: [],
        source: 'fallback',
        fallbackNeeded: true,
      };
    }
  },

  async searchBible(
    query: string,
    version?: BibleVersionId | string
  ): Promise<{ results: SearchResult[]; source: 'live' | 'cache' | 'fallback'; fallbackNeeded?: boolean }> {
    if (isStandaloneMode()) {
      return searchBibleStandalone(query, version);
    }
    try {
      const params = new URLSearchParams({ q: query });
      if (version) params.set('version', version);
      return await apiFetch(`/api/bible/search?${params.toString()}`);
    } catch {
      return { results: [], source: 'fallback', fallbackNeeded: true };
    }
  },

  async getCommentary(
    scholar: ScholarId,
    bookId: number,
    chapter: number
  ): Promise<{ entries: CommentaryEntry[]; source: 'live' | 'cache' | 'fallback'; fallbackNeeded?: boolean }> {
    if (isStandaloneMode()) {
      return fetchCommentaryStandalone(scholar, bookId, chapter);
    }
    try {
      return await apiFetch(
        `/api/commentary/${encodeURIComponent(scholar)}/${bookId}/${chapter}`
      );
    } catch {
      return { entries: [], source: 'fallback', fallbackNeeded: true };
    }
  },

  // ============================================================================
  // Auth API (Skipped cleanly in Standalone Mode)
  // ============================================================================

  async me(): Promise<{ user: UserProfile | null; studyData?: StudyDataBundle }> {
    if (isStandaloneMode()) {
      return { user: null };
    }
    return apiFetch('/api/auth/me');
  },

  async register(payload: {
    username: string;
    password: string;
    displayName: string;
    email?: string;
    migrateGuestData?: StudyDataBundle;
  }): Promise<{ user: UserProfile; studyData: StudyDataBundle }> {
    if (isStandaloneMode()) {
      throw new Error('Server accounts require the local full-stack server. In Standalone HTML mode, your study data is automatically saved in browser localStorage.');
    }
    return apiFetch('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async login(payload: {
    username: string;
    password: string;
  }): Promise<{ user: UserProfile; studyData: StudyDataBundle }> {
    if (isStandaloneMode()) {
      throw new Error('Server accounts require the local full-stack server. In Standalone HTML mode, your study data is automatically saved in browser localStorage.');
    }
    return apiFetch('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async logout(): Promise<{ ok: boolean }> {
    if (isStandaloneMode()) return { ok: true };
    return apiFetch('/api/auth/logout', { method: 'POST' });
  },

  // ============================================================================
  // Personal Study Suite Persistence API (Full-Stack Mode)
  // ============================================================================

  getHighlights(): Promise<{ highlights: UserHighlight[] }> {
    if (isStandaloneMode()) return Promise.resolve({ highlights: loadGuestStudyData().highlights });
    return apiFetch('/api/study/highlights');
  },
  saveHighlight(highlight: UserHighlight): Promise<{ highlights: UserHighlight[] }> {
    if (isStandaloneMode()) return Promise.resolve({ highlights: loadGuestStudyData().highlights });
    return apiFetch('/api/study/highlights', {
      method: 'PUT',
      body: JSON.stringify(highlight),
    });
  },
  deleteHighlight(id: string): Promise<{ highlights: UserHighlight[] }> {
    if (isStandaloneMode()) return Promise.resolve({ highlights: loadGuestStudyData().highlights });
    return apiFetch(`/api/study/highlights/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  },

  getBookmarks(): Promise<{ bookmarks: UserBookmark[] }> {
    if (isStandaloneMode()) return Promise.resolve({ bookmarks: loadGuestStudyData().bookmarks });
    return apiFetch('/api/study/bookmarks');
  },
  saveBookmark(bookmark: UserBookmark): Promise<{ bookmarks: UserBookmark[] }> {
    if (isStandaloneMode()) return Promise.resolve({ bookmarks: loadGuestStudyData().bookmarks });
    return apiFetch('/api/study/bookmarks', {
      method: 'PUT',
      body: JSON.stringify(bookmark),
    });
  },
  deleteBookmark(id: string): Promise<{ bookmarks: UserBookmark[] }> {
    if (isStandaloneMode()) return Promise.resolve({ bookmarks: loadGuestStudyData().bookmarks });
    return apiFetch(`/api/study/bookmarks/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  },

  getNotes(): Promise<{ notes: VerseNote[] }> {
    if (isStandaloneMode()) return Promise.resolve({ notes: loadGuestStudyData().notes });
    return apiFetch('/api/study/notes');
  },
  saveNote(note: VerseNote): Promise<{ notes: VerseNote[] }> {
    if (isStandaloneMode()) return Promise.resolve({ notes: loadGuestStudyData().notes });
    return apiFetch('/api/study/notes', {
      method: 'PUT',
      body: JSON.stringify(note),
    });
  },
  deleteNote(id: string): Promise<{ notes: VerseNote[] }> {
    if (isStandaloneMode()) return Promise.resolve({ notes: loadGuestStudyData().notes });
    return apiFetch(`/api/study/notes/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  },

  getSermons(): Promise<{ sermons: SermonNote[] }> {
    if (isStandaloneMode()) return Promise.resolve({ sermons: loadGuestStudyData().sermons });
    return apiFetch('/api/study/sermons');
  },
  saveSermon(sermon: SermonNote): Promise<{ sermons: SermonNote[] }> {
    if (isStandaloneMode()) return Promise.resolve({ sermons: loadGuestStudyData().sermons });
    return apiFetch('/api/study/sermons', {
      method: 'PUT',
      body: JSON.stringify(sermon),
    });
  },
  deleteSermon(id: string): Promise<{ sermons: SermonNote[] }> {
    if (isStandaloneMode()) return Promise.resolve({ sermons: loadGuestStudyData().sermons });
    return apiFetch(`/api/study/sermons/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  },

  getReadingPlans(): Promise<{ readingPlans: ReadingPlanProgress[] }> {
    if (isStandaloneMode()) return Promise.resolve({ readingPlans: loadGuestStudyData().readingPlans });
    return apiFetch('/api/study/reading-plans');
  },
  saveReadingPlan(progress: ReadingPlanProgress): Promise<{ readingPlans: ReadingPlanProgress[] }> {
    if (isStandaloneMode()) return Promise.resolve({ readingPlans: loadGuestStudyData().readingPlans });
    return apiFetch('/api/study/reading-plans', {
      method: 'PUT',
      body: JSON.stringify(progress),
    });
  },
  deleteReadingPlan(planId: string): Promise<{ readingPlans: ReadingPlanProgress[] }> {
    if (isStandaloneMode()) return Promise.resolve({ readingPlans: loadGuestStudyData().readingPlans });
    return apiFetch(`/api/study/reading-plans/${encodeURIComponent(planId)}`, {
      method: 'DELETE',
    });
  },

  getSettings(): Promise<{ settings: Partial<AppSettings> }> {
    if (isStandaloneMode()) return Promise.resolve({ settings: loadGuestStudyData().settings });
    return apiFetch('/api/study/settings');
  },
  saveSettings(settings: Partial<AppSettings>): Promise<{ settings: Partial<AppSettings> }> {
    if (isStandaloneMode()) return Promise.resolve({ settings: loadGuestStudyData().settings });
    return apiFetch('/api/study/settings', {
      method: 'PUT',
      body: JSON.stringify(settings),
    });
  },

  // ============================================================================
  // Custom Bible JSON Import (Works in BOTH Full-Stack and Standalone Mode!)
  // ============================================================================

  async listCustomBibles(): Promise<{ customBibles: CustomBibleMeta[] }> {
    if (isStandaloneMode()) {
      return { customBibles: listLocalCustomBibles() };
    }
    return apiFetch('/api/custom-bibles');
  },

  async importCustomBible(payload: {
    id: string;
    name: string;
    nameKo?: string;
    language: 'en' | 'ko';
    verses: Array<{ bookId: number; chapter: number; verse: number; text: string; heading?: string }>;
  }): Promise<{ meta: CustomBibleMeta; customBibles: CustomBibleMeta[] }> {
    if (isStandaloneMode()) {
      if (!payload?.id || !payload?.name || !Array.isArray(payload?.verses) || payload.verses.length === 0) {
        throw new Error('Invalid custom Bible JSON. Expected { id, name, language, verses: [...] }.');
      }
      const cleanVerses = payload.verses
        .filter(
          (v) =>
            v &&
            Number.isInteger(Number(v.bookId)) &&
            Number.isInteger(Number(v.chapter)) &&
            Number.isInteger(Number(v.verse)) &&
            typeof v.text === 'string' &&
            v.text.trim().length > 0
        )
        .map((v) => ({
          bookId: Number(v.bookId),
          chapter: Number(v.chapter),
          verse: Number(v.verse),
          text: v.text.trim(),
          heading: v.heading ? String(v.heading).trim() : undefined,
        }));
      if (cleanVerses.length === 0) {
        throw new Error('No valid verses found in uploaded JSON.');
      }
      const id = payload.id.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 16) || 'CUSTOM';
      const meta: CustomBibleMeta = {
        id,
        name: payload.name.trim(),
        nameKo: payload.nameKo?.trim(),
        language: payload.language === 'ko' ? 'ko' : 'en',
        bookCount: new Set(cleanVerses.map((v) => v.bookId)).size,
        verseCount: cleanVerses.length,
        importedAt: new Date().toISOString(),
      };
      const map = loadLocalCustomBiblesMap();
      map[id] = { meta, verses: cleanVerses };
      saveLocalCustomBiblesMap(map);
      return { meta, customBibles: listLocalCustomBibles() };
    }

    return apiFetch('/api/custom-bibles/import', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
};
