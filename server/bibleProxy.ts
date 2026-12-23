import fs from 'node:fs';
import path from 'node:path';
import type {
  ApiKeyConfig,
  BibleVerse,
  ChapterData,
  CommentaryEntry,
  ScholarId,
  SearchResult,
} from '../shared/types';
import {
  CACHE_BIBLE_DIR,
  CACHE_COMM_DIR,
  atomicWriteJson,
  ensureDataDirs,
  getCustomBible,
  listCustomBibles,
  readJsonSafe,
} from './storage';

// Circuit breaker so offline VMs return immediately in <2ms instead of waiting on DNS timeouts
let liveOfflineUntil = 0;
const OFFLINE_COOLDOWN_MS = 60_000;

export function isLiveApiLikelyAvailable(): boolean {
  return Date.now() >= liveOfflineUntil;
}

function markOffline(): void {
  liveOfflineUntil = Date.now() + OFFLINE_COOLDOWN_MS;
}

async function fetchWithTimeout(url: string, headers?: Record<string, string>, ms = 2500): Promise<Response | null> {
  if (!isLiveApiLikelyAvailable()) return null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    const res = await fetch(url, {
      headers: {
        Accept: 'application/json',
        ...(headers || {}),
      },
      signal: controller.signal,
    });
    clearTimeout(timer);
    return res;
  } catch {
    clearTimeout(timer);
    markOffline();
    return null;
  }
}

function stripHtmlTags(raw: string): string {
  return raw
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// Mapping from our version IDs to Bolls.life translation slugs
const BOLLS_VERSION_MAP: Record<string, string> = {
  NKJV: 'NKJV',
  KJV: 'KJV',
  ESV: 'ESV',
  NIV: 'NIV',
  NASB: 'NASB',
  WEB: 'WEB',
  BSB: 'BSB',
  KRV: 'KRV',
  NKRV: 'NKRV',
  RNKSV: 'RNKSV',
};

// HelloAO Bible translation IDs (fallback open-license API)
const HELLOAO_VERSION_MAP: Record<string, string> = {
  BSB: 'BSB',
  WEB: 'ENGWEBP',
  KJV: 'eng_kjv',
};

// Standard 3-letter USFM book codes for HelloAO (1..66)
const USFM_BOOKS = [
  '', 'GEN', 'EXO', 'LEV', 'NUM', 'DEU', 'JOS', 'JDG', 'RUT', '1SA', '2SA',
  '1KI', '2KI', '1CH', '2CH', 'EZR', 'NEH', 'EST', 'JOB', 'PSA', 'PRO',
  'ECC', 'SNG', 'ISA', 'JER', 'LAM', 'EZK', 'DAN', 'HOS', 'JOL', 'AMO',
  'OBA', 'JON', 'MIC', 'NAM', 'HAB', 'ZEP', 'HAG', 'ZEC', 'MAL',
  'MAT', 'MRK', 'LUK', 'JHN', 'ACT', 'ROM', '1CO', '2CO', 'GAL', 'EPH',
  'PHP', 'COL', '1TH', '2TH', '1TI', '2TI', 'TIT', 'PHM', 'HEB', 'JAS',
  '1PE', '2PE', '1JN', '2JN', '3JN', 'JUD', 'REV',
];

const HELLOAO_COMMENTARY_MAP: Record<ScholarId, string> = {
  henry: 'matthew-henry',
  gill: 'john-gill',
  jfb: 'jamieson-fausset-brown',
  barnes: 'albert-barnes',
  spurgeon: 'charles-spurgeon',
};

export async function fetchChapterWithCache(
  version: string,
  bookId: number,
  chapter: number,
  apiKeys?: ApiKeyConfig
): Promise<ChapterData> {
  ensureDataDirs();
  const ver = version.toUpperCase();

  // 1. Check Custom Imported Bible first
  const custom = getCustomBible(ver);
  if (custom) {
    const verses: BibleVerse[] = custom.verses
      .filter((v) => v.bookId === bookId && v.chapter === chapter)
      .sort((a, b) => a.verse - b.verse);
    if (verses.length > 0) {
      return {
        version: ver,
        bookId,
        chapter,
        verses,
        source: 'custom',
      };
    }
  }

  // 2. Check Disk Cache
  const cacheFile = path.join(CACHE_BIBLE_DIR, `${ver}_${bookId}_${chapter}.json`);
  const cached = readJsonSafe<ChapterData | null>(cacheFile, null);
  if (cached && Array.isArray(cached.verses) && cached.verses.length > 0) {
    return { ...cached, source: 'cache' };
  }

  // 3. Try User-Configured ESV API Key (when requesting ESV)
  if (ver === 'ESV' && apiKeys?.esvApiKey && isLiveApiLikelyAvailable()) {
    const bookCode = USFM_BOOKS[bookId];
    if (bookCode) {
      const res = await fetchWithTimeout(
        `https://api.esv.org/v3/passage/text/?q=${encodeURIComponent(`${bookCode} ${chapter}`)}&include-verse-numbers=true&include-headings=false&include-footnotes=false&include-passage-references=false`,
        { Authorization: `Token ${apiKeys.esvApiKey}` }
      );
      if (res?.ok) {
        try {
          const json = (await res.json()) as { passages?: string[] };
          const text = json.passages?.[0] || '';
          const verses = parseBracketedVerses(text, bookId, chapter);
          if (verses.length > 0) {
            const payload: ChapterData = {
              version: ver,
              bookId,
              chapter,
              verses,
              source: 'live',
              fetchedAt: new Date().toISOString(),
            };
            atomicWriteJson(cacheFile, payload);
            return payload;
          }
        } catch {
          // fall through
        }
      }
    }
  }

  // 4. Try Bolls.life Live Bible API
  const bollsSlug = BOLLS_VERSION_MAP[ver];
  if (bollsSlug && isLiveApiLikelyAvailable()) {
    const res = await fetchWithTimeout(`https://bolls.life/get-text/${bollsSlug}/${bookId}/${chapter}/`);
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
          atomicWriteJson(cacheFile, payload);
          return payload;
        }
      } catch {
        // fall through
      }
    }
  }

  // 5. Try HelloAO Bible API
  const helloAoId = HELLOAO_VERSION_MAP[ver];
  const usfm = USFM_BOOKS[bookId];
  if (helloAoId && usfm && isLiveApiLikelyAvailable()) {
    const res = await fetchWithTimeout(
      `https://bible.helloao.org/api/${helloAoId}/${usfm}/${chapter}.json`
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
            if (text) {
              verses.push({ bookId, chapter, verse: item.number, text });
            }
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
          atomicWriteJson(cacheFile, payload);
          return payload;
        }
      } catch {
        // fall through
      }
    }
  }

  // 6. Seamless Offline Fallback Signal
  return {
    version: ver,
    bookId,
    chapter,
    verses: [],
    source: 'fallback',
    fallbackNeeded: true,
  };
}

function parseBracketedVerses(text: string, bookId: number, chapter: number): BibleVerse[] {
  const verses: BibleVerse[] = [];
  const regex = /\[(\d+)\]\s*([^\[]+)/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    const vNum = Number(match[1]);
    const vText = match[2].replace(/\s+/g, ' ').trim();
    if (vNum > 0 && vText) {
      verses.push({ bookId, chapter, verse: vNum, text: vText });
    }
  }
  return verses;
}

export async function searchBibleWithCache(
  query: string,
  version = 'NKJV'
): Promise<{ results: SearchResult[]; source: 'live' | 'cache' | 'fallback'; fallbackNeeded?: boolean }> {
  const q = query.trim();
  if (!q) return { results: [], source: 'fallback', fallbackNeeded: true };
  const ver = version.toUpperCase();
  const lower = q.toLowerCase();

  // Check custom Bible first if requested
  const custom = getCustomBible(ver);
  if (custom) {
    const matches: SearchResult[] = [];
    for (const v of custom.verses) {
      if (v.text.toLowerCase().includes(lower)) {
        matches.push({
          version: ver,
          bookId: v.bookId,
          bookName: USFM_BOOKS[v.bookId] || `Book ${v.bookId}`,
          chapter: v.chapter,
          verse: v.verse,
          text: v.text,
          matchedTerms: [q],
        });
        if (matches.length >= 40) break;
      }
    }
    return { results: matches, source: 'cache' };
  }

  // Try Bolls.life search when live
  const bollsSlug = BOLLS_VERSION_MAP[ver] || 'NKJV';
  if (isLiveApiLikelyAvailable()) {
    const res = await fetchWithTimeout(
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
          const results: SearchResult[] = arr.slice(0, 40).map((item) => ({
            version: ver,
            bookId: Number(item.book),
            bookName: USFM_BOOKS[Number(item.book)] || `Book ${item.book}`,
            chapter: Number(item.chapter),
            verse: Number(item.verse),
            text: stripHtmlTags(String(item.text || '')),
            matchedTerms: [q],
          }));
          return { results, source: 'live' };
        }
      } catch {
        // fall through
      }
    }
  }

  // Also search any custom Bibles on disk
  const results: SearchResult[] = [];
  for (const meta of listCustomBibles()) {
    const rec = getCustomBible(meta.id);
    if (!rec) continue;
    for (const v of rec.verses) {
      if (v.text.toLowerCase().includes(lower)) {
        results.push({
          version: meta.id,
          bookId: v.bookId,
          bookName: USFM_BOOKS[v.bookId] || `Book ${v.bookId}`,
          chapter: v.chapter,
          verse: v.verse,
          text: v.text,
        });
        if (results.length >= 25) break;
      }
    }
  }

  return {
    results,
    source: 'fallback',
    fallbackNeeded: true,
  };
}

export async function fetchCommentaryWithCache(
  scholar: ScholarId,
  bookId: number,
  chapter: number
): Promise<{ entries: CommentaryEntry[]; source: 'live' | 'cache' | 'fallback'; fallbackNeeded?: boolean }> {
  ensureDataDirs();
  const cacheFile = path.join(CACHE_COMM_DIR, `${scholar}_${bookId}_${chapter}.json`);
  const cached = readJsonSafe<CommentaryEntry[] | null>(cacheFile, null);
  if (cached && cached.length > 0) {
    return { entries: cached, source: 'cache' };
  }

  const helloId = HELLOAO_COMMENTARY_MAP[scholar];
  const usfm = USFM_BOOKS[bookId];
  if (helloId && usfm && isLiveApiLikelyAvailable()) {
    const res = await fetchWithTimeout(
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
          atomicWriteJson(cacheFile, entries);
          return { entries, source: 'live' };
        }
      } catch {
        // fall through
      }
    }
  }

  return {
    entries: [],
    source: 'fallback',
    fallbackNeeded: true,
  };
}
