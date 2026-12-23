import { useEffect, useState } from 'react';
import type { BibleVerse, BibleVersionId, ChapterData, SearchResult } from '../../shared/types';
import { api } from '../lib/api';
import { BIBLE_BOOKS, getBookById } from './books';
import {
  BSB_GZIP_B64,
  KJV_GZIP_B64,
  KRV_GZIP_B64,
  type BundledCorpusId,
} from './bibles/compressedBibles';

// Matrix layout: [bookIndex 0..65][chapterIndex 0..C-1][verseIndex 0..V-1]
type BibleMatrix = string[][][];

const CORPUS_B64: Record<BundledCorpusId, string> = {
  bsb: BSB_GZIP_B64,
  kjv: KJV_GZIP_B64,
  krv: KRV_GZIP_B64,
};

const LOADED_CORPORA: Partial<Record<BundledCorpusId, BibleMatrix>> = {};
const LOADING_PROMISES: Partial<Record<BundledCorpusId, Promise<BibleMatrix>>> = {};
const READY_LISTENERS = new Set<() => void>();
let READY_VERSION = 0;

function notifyReady(): void {
  READY_VERSION++;
  for (const fn of READY_LISTENERS) {
    try {
      fn();
    } catch {
      // ignore subscriber errors
    }
  }
}

export function subscribeOfflineBibleReady(listener: () => void): () => void {
  READY_LISTENERS.add(listener);
  return () => {
    READY_LISTENERS.delete(listener);
  };
}

export function useOfflineBibleReady(version?: BibleVersionId | string): boolean {
  const targetCorpus: BundledCorpusId = version ? resolveCorpusId(version) : 'bsb';
  const [tick, setTick] = useState(READY_VERSION);

  useEffect(() => {
    const unsub = subscribeOfflineBibleReady(() => setTick(READY_VERSION));
    if (!LOADED_CORPORA[targetCorpus]) {
      void ensureCorpusLoaded(targetCorpus);
    }
    if (!LOADED_CORPORA.krv) {
      void ensureCorpusLoaded('krv');
    }
    return unsub;
  }, [targetCorpus]);

  void tick;
  return Boolean(LOADED_CORPORA[targetCorpus]);
}

function base64ToUint8Array(b64: string): Uint8Array {
  if (typeof Buffer !== 'undefined') {
    return new Uint8Array(Buffer.from(b64, 'base64'));
  }
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function trySyncGunzip(bytes: Uint8Array): string | null {
  // Fast synchronous path in Bun runtime (CLI scripts / server / tests)
  const bunGlobal = (globalThis as any).Bun;
  if (bunGlobal && typeof bunGlobal.gunzipSync === 'function') {
    const out: Uint8Array = bunGlobal.gunzipSync(bytes);
    return new TextDecoder('utf-8').decode(out);
  }
  return null;
}

async function gunzipToString(bytes: Uint8Array): Promise<string> {
  const syncText = trySyncGunzip(bytes);
  if (syncText !== null) return syncText;

  if (typeof DecompressionStream !== 'undefined') {
    const ds = new DecompressionStream('gzip');
    const stream = new Blob([bytes]).stream().pipeThrough(ds);
    return await new Response(stream).text();
  }

  throw new Error('Gzip decompression is not supported in this browser.');
}

function ensureCorpusLoadedSyncIfAvailable(corpus: BundledCorpusId): BibleMatrix | null {
  if (LOADED_CORPORA[corpus]) return LOADED_CORPORA[corpus]!;
  const bytes = base64ToUint8Array(CORPUS_B64[corpus]);
  const syncText = trySyncGunzip(bytes);
  if (syncText !== null) {
    const parsed = JSON.parse(syncText) as BibleMatrix;
    LOADED_CORPORA[corpus] = parsed;
    return parsed;
  }
  return null;
}

export async function ensureCorpusLoaded(corpus: BundledCorpusId): Promise<BibleMatrix> {
  if (LOADED_CORPORA[corpus]) return LOADED_CORPORA[corpus]!;
  const syncLoaded = ensureCorpusLoadedSyncIfAvailable(corpus);
  if (syncLoaded) {
    notifyReady();
    return syncLoaded;
  }
  if (!LOADING_PROMISES[corpus]) {
    LOADING_PROMISES[corpus] = (async () => {
      const bytes = base64ToUint8Array(CORPUS_B64[corpus]);
      const text = await gunzipToString(bytes);
      const parsed = JSON.parse(text) as BibleMatrix;
      LOADED_CORPORA[corpus] = parsed;
      notifyReady();
      return parsed;
    })();
  }
  return LOADING_PROMISES[corpus]!;
}

// Pre-warm primary English (BSB) and Korean (KRV) corpora immediately in browser so previews/search are instant
if (typeof window !== 'undefined') {
  void ensureCorpusLoaded('bsb');
  void ensureCorpusLoaded('krv');
}

function isKoreanVersion(version: string): boolean {
  return version === 'KRV' || version === 'NKRV' || version === 'RNKSV';
}

function resolveCorpusId(version: string): BundledCorpusId {
  if (isKoreanVersion(version)) return 'krv';
  if (version === 'KJV') return 'kjv';
  return 'bsb';
}

// ============================================================================
// Red-Letter Words of Christ Index (major discourses & sayings across NT)
// Format: "bookId:chapter" -> Array<[startVerse, endVerse]>
// ============================================================================

const RED_LETTER_RANGES: Record<string, Array<[number, number]>> = {
  // Matthew
  '40:5': [[3, 48]],
  '40:6': [[1, 34]],
  '40:7': [[1, 27]],
  '40:10': [[5, 42]],
  '40:11': [[4, 30]],
  '40:13': [[3, 9], [11, 23], [24, 33], [37, 52]],
  '40:18': [[3, 35]],
  '40:23': [[2, 39]],
  '40:24': [[4, 51]],
  '40:25': [[1, 46]],
  '40:28': [[18, 20]],
  // Mark
  '41:1': [[15, 15], [17, 17], [38, 38]],
  '41:4': [[3, 9], [11, 32]],
  '41:10': [[14, 15], [21, 21], [23, 31], [42, 45]],
  '41:13': [[5, 37]],
  '41:16': [[15, 18]],
  // Luke
  '42:2': [[49, 49]],
  '42:6': [[20, 49]],
  '42:10': [[2, 16], [21, 24], [30, 37], [41, 42]],
  '42:11': [[2, 13], [17, 26], [29, 36]],
  '42:12': [[1, 12], [15, 59]],
  '42:15': [[4, 32]],
  '42:21': [[8, 36]],
  // John
  '43:3': [[3, 3], [5, 8], [10, 21]],
  '43:4': [[10, 10], [13, 14], [21, 24], [26, 26], [34, 38]],
  '43:5': [[19, 47]],
  '43:6': [[26, 27], [29, 29], [32, 33], [35, 40], [43, 51], [53, 58], [61, 65]],
  '43:8': [[12, 12], [14, 18], [21, 21], [23, 24], [28, 29], [31, 32], [34, 47], [49, 51], [54, 56], [58, 58]],
  '43:10': [[1, 18], [25, 30], [32, 32], [34, 38]],
  '43:11': [[25, 26]],
  '43:12': [[23, 28], [30, 32], [35, 36], [44, 50]],
  '43:13': [[12, 20], [31, 35]],
  '43:14': [[1, 4], [6, 7], [9, 21], [23, 31]],
  '43:15': [[1, 27]],
  '43:16': [[1, 16], [19, 28], [31, 33]],
  '43:17': [[1, 26]],
  // Acts
  '44:1': [[4, 5], [7, 8]],
  // Revelation
  '66:1': [[8, 8], [11, 11], [17, 20]],
  '66:2': [[1, 29]],
  '66:3': [[1, 22]],
  '66:21': [[5, 8]],
  '66:22': [[7, 7], [12, 16], [20, 20]],
};

function isRedLetterVerse(bookId: number, chapter: number, verse: number): boolean {
  const ranges = RED_LETTER_RANGES[`${bookId}:${chapter}`];
  if (!ranges) return false;
  for (const [start, end] of ranges) {
    if (verse >= start && verse <= end) return true;
  }
  return false;
}

// ============================================================================
// Curated Section Headings for Key Chapters (EN & KO)
// ============================================================================

const SECTION_HEADINGS: Record<string, [string, string]> = {
  '1:1:1': ['The Creation of the World', '천지 창조'],
  '1:1:26': ['The Creation of Humanity', '인간의 창조'],
  '1:2:1': ['The Seventh Day & the Garden of Eden', '안식일과 에덴 동산'],
  '1:3:1': ['The Temptation, the Fall & the First Promise', '유혹과 타락, 그리고 원시 복음'],
  '1:12:1': ['The Call and Covenant of Abram', '아브람의 소명과 언약'],
  '1:22:1': ['Abraham’s Faith Tested on Mount Moriah', '모리아산의 시험과 여호와 이레'],
  '2:14:1': ['Crossing the Red Sea', '홍해를 건넘'],
  '2:20:1': ['The Ten Commandments', '십계명'],
  '19:1:1': ['The Way of the Righteous and the Wicked', '복 있는 사람과 악인의 길'],
  '19:23:1': ['The LORD Is My Shepherd', '여호와는 나의 목자'],
  '19:27:1': ['The LORD Is My Light and My Salvation', '나의 빛, 나의 구원 여호와'],
  '19:46:1': ['God Is Our Refuge and Strength', '우리의 피난처와 산성 되신 하나님'],
  '19:51:1': ['Create in Me a Clean Heart', '정결한 마음을 구하는 회개의 기도'],
  '19:91:1': ['Under the Shadow of the Almighty', '전능자의 그늘 아래 보호하심'],
  '19:119:1': ['The Excellencies of the Word of God', '주의 말씀을 즐거워하는 찬가'],
  '19:119:105': ['Nun — Your Word Is a Lamp to My Feet', '눈(Nun) — 내 발의 등불 되신 주의 말씀'],
  '19:121:1': ['The Keeper of Israel', '이스라엘을 지키시는 여호와'],
  '19:139:1': ['God’s Omniscience and Omnipresence', '나를 감찰하시고 아시는 하나님'],
  '20:3:1': ['Trust in the LORD with All Your Heart', '여호와를 의뢰하는 지혜의 축복'],
  '23:40:1': ['Comfort My People & Renewed Strength', '내 백성을 위로하라 · 독수리 같은 새 힘'],
  '23:53:1': ['The Suffering Servant', '고난받는 여호와의 종'],
  '40:5:1': ['The Sermon on the Mount — The Beatitudes', '산상수훈 — 팔복'],
  '40:5:13': ['Salt and Light', '세상의 소금과 빛'],
  '40:6:5': ['The Lord’s Prayer', '주기도문'],
  '40:6:25': ['Do Not Worry — Seek First the Kingdom', '염려하지 말고 먼저 그의 나라를 구하라'],
  '40:7:7': ['Ask, Seek, Knock & the Wise Builder', '구하라 찾으라 두드리라 및 반석 위의 집'],
  '40:28:1': ['The Resurrection & the Great Commission', '부활과 지상대명령'],
  '41:1:1': ['The Beginning of the Gospel of Jesus Christ', '복음의 시작과 갈릴리 사역'],
  '42:2:1': ['The Birth of Jesus Christ', '예수 그리스도의 탄생'],
  '42:15:1': ['The Lost Sheep & the Prodigal Son', '잃은 양과 탕자의 비유'],
  '43:1:1': ['The Eternal Word Made Flesh', '태초에 계신 말씀이 육신이 되시다'],
  '43:3:1': ['You Must Be Born Again & God’s Love', '거듭남과 하나님의 사랑'],
  '43:4:1': ['Living Water & Worship in Spirit and Truth', '영원한 생수와 영과 진리의 예배'],
  '43:14:1': ['The Way, the Truth, and the Life', '길과 진리와 생명, 보혜사 성령'],
  '43:15:1': ['The True Vine and the Branches', '참 포도나무와 가지'],
  '44:2:1': ['The Coming of the Holy Spirit at Pentecost', '오순절 성령 강림과 초대 교회'],
  '44:16:1': ['The Macedonian Call & the Philippian Jailer', '마게도냐 환상과 빌립보 감옥의 구원'],
  '45:3:21': ['Righteousness Through Faith in Christ', '오직 믿음으로 말미암는 하나님의 의'],
  '45:5:1': ['Peace with God & Christ’s Dying Love', '하나님과의 화평과 확증된 사랑'],
  '45:8:1': ['Life in the Spirit & More Than Conquerors', '성령 안의 생명과 끊을 수 없는 사랑'],
  '45:12:1': ['Living Sacrifices & Marks of True Love', '거룩한 산 제사와 사랑의 실천'],
  '46:13:1': ['The Supremacy of Agape Love', '가장 좋은 길, 사랑장'],
  '48:5:1': ['Freedom in Christ & the Fruit of the Spirit', '그리스도 안의 자유와 성령의 열매'],
  '49:2:1': ['Saved by Grace Through Faith', '은혜로 말미암은 구원과 하나님의 걸작'],
  '49:6:10': ['The Whole Armor of God', '하나님의 전신 갑주'],
  '50:4:4': ['Rejoice Always & the Peace of God', '항상 기뻐하라, 모든 지각에 뛰어난 평강'],
  '58:11:1': ['The Hall of Faith', '믿음의 정의와 믿음의 선진들'],
  '59:1:1': ['Joy in Trials, Wisdom & Doing the Word', '시험 중의 기쁨과 지혜를 구함'],
  '62:4:7': ['God Is Love', '하나님은 사랑이시라'],
  '66:1:1': ['Vision of the Glorified Christ', '알파와 오메가, 영광의 그리스도'],
  '66:2:1': ['Letters to Ephesus, Smyrna, Pergamum & Thyatira', '일곱 교회에 주신 말씀 I'],
  '66:3:1': ['Letters to Sardis, Philadelphia & Laodicea', '일곱 교회에 주신 말씀 II'],
  '66:21:1': ['New Heaven, New Earth & the New Jerusalem', '새 하늘과 새 땅, 새 예루살렘'],
  '66:22:1': ['The River of Life & “Come, Lord Jesus!”', '생명수의 강과 “아멘 주 예수여 오시옵소서”'],
};

function adaptKoreanVariant(ko: string, version: string): string {
  if (version === 'KRV') return ko;
  let modern = ko
    .replace(/가라사대/g, '이르시되')
    .replace(/가로되/g, '이르되')
    .replace(/어두움/g, '어둠')
    .replace(/비취/g, '비추')
    .replace(/좇아/g, '따라')
    .replace(/저희/g, '그들')
    .replace(/저가/g, '그가')
    .replace(/저를/g, '그를')
    .replace(/찌어다/g, '지어다')
    .replace(/지니라/g, '라');
  if (version === 'RNKSV') {
    modern = modern
      .replace(/이르시되/g, '말씀하셨다.')
      .replace(/이르되/g, '말하였다.')
      .replace(/하시니라/g, '하셨다.')
      .replace(/하였더라/g, '하였다.')
      .replace(/이니라$/g, '이다.');
  }
  return modern;
}

function buildChapterFromMatrix(
  matrix: BibleMatrix,
  version: BibleVersionId | string,
  bookId: number,
  chapter: number
): ChapterData {
  const isKo = isKoreanVersion(version);
  const corpus = resolveCorpusId(version);
  const bookChapters = matrix[bookId - 1];
  const rawVerses = bookChapters?.[chapter - 1] ?? [];

  const verses: BibleVerse[] = rawVerses.map((rawText, idx) => {
    const vNum = idx + 1;
    const headingPair = SECTION_HEADINGS[`${bookId}:${chapter}:${vNum}`];
    return {
      bookId,
      chapter,
      verse: vNum,
      text: isKo ? adaptKoreanVariant(rawText, version) : rawText,
      isRedLetter: isRedLetterVerse(bookId, chapter, vNum),
      heading: headingPair ? (isKo ? headingPair[1] : headingPair[0]) : undefined,
    };
  });

  let copyrightNotice: string;
  if (isKo) {
    copyrightNotice =
      version === 'KRV'
        ? '전체 66권 오프라인 내장 (개역한글 1961 퍼블릭 도메인)'
        : '전체 66권 오프라인 본문 (개역한글 1961 기반 · 온라인 시 해당 역본 연동)';
  } else if (corpus === 'kjv') {
    copyrightNotice = 'Complete 66-Book Offline Bible — King James Version (Public Domain)';
  } else if (version === 'BSB') {
    copyrightNotice = 'Complete 66-Book Offline Bible — Berean Standard Bible (CC0 Public Domain)';
  } else {
    copyrightNotice = `Complete 66-Book Offline Fallback (Berean Standard Bible CC0; live ${version} loads when online)`;
  }

  return {
    version,
    bookId,
    chapter,
    verses,
    source: 'fallback',
    copyrightNotice,
  };
}

// ============================================================================
// Public API (100% Backwards-Compatible + Full 66-Book / 1,189-Chapter Coverage)
// ============================================================================

export function hasBundledChapter(bookId: number, chapter: number): boolean {
  const book = getBookById(bookId);
  if (!book) return false;
  return chapter >= 1 && chapter <= book.chapters;
}

export function getBundledChapterKeys(): Array<{ bookId: number; chapter: number }> {
  const keys: Array<{ bookId: number; chapter: number }> = [];
  for (const book of BIBLE_BOOKS) {
    for (let c = 1; c <= book.chapters; c++) {
      keys.push({ bookId: book.id, chapter: c });
    }
  }
  return keys;
}

export function getOfflineChapter(
  version: BibleVersionId | string,
  bookId: number,
  chapter: number
): ChapterData {
  const corpus = resolveCorpusId(version);
  const loaded = LOADED_CORPORA[corpus] ?? ensureCorpusLoadedSyncIfAvailable(corpus);
  if (loaded) {
    return buildChapterFromMatrix(loaded, version, bookId, chapter);
  }
  // Kick off async decompression so subscribed views update within ~20ms
  void ensureCorpusLoaded(corpus);
  return {
    version,
    bookId,
    chapter,
    verses: [],
    source: 'fallback',
  };
}

export async function getOfflineChapterAsync(
  version: BibleVersionId | string,
  bookId: number,
  chapter: number
): Promise<ChapterData> {
  const corpus = resolveCorpusId(version);
  const matrix = await ensureCorpusLoaded(corpus);
  return buildChapterFromMatrix(matrix, version, bookId, chapter);
}

// Client-side chapter cache so switching tabs or parallel columns is instantaneous
const CLIENT_CHAPTER_CACHE = new Map<string, ChapterData>();

export async function fetchChapterWithFallback(
  version: BibleVersionId | string,
  bookId: number,
  chapter: number
): Promise<ChapterData> {
  const cacheKey = `${version}:${bookId}:${chapter}`;
  const cached = CLIENT_CHAPTER_CACHE.get(cacheKey);
  if (cached && cached.verses.length > 0) return cached;

  try {
    const res = await api.getChapter(version, bookId, chapter);
    if (res && Array.isArray(res.verses) && res.verses.length > 0 && !res.fallbackNeeded) {
      // Attach our Red-Letter & section headings when live API doesn't include them
      const isKo = isKoreanVersion(version);
      const enriched: ChapterData = {
        ...res,
        verses: res.verses.map((v) => {
          const headingPair = SECTION_HEADINGS[`${bookId}:${chapter}:${v.verse}`];
          return {
            ...v,
            isRedLetter: v.isRedLetter ?? isRedLetterVerse(bookId, chapter, v.verse),
            heading: v.heading ?? (headingPair ? (isKo ? headingPair[1] : headingPair[0]) : undefined),
          };
        }),
      };
      CLIENT_CHAPTER_CACHE.set(cacheKey, enriched);
      return enriched;
    }
  } catch {
    // Fall back smoothly to complete 66-book bundled offline Bible
  }

  const offline = await getOfflineChapterAsync(version, bookId, chapter);
  if (offline.verses.length > 0) {
    CLIENT_CHAPTER_CACHE.set(cacheKey, offline);
  }
  return offline;
}

export function getVersePreview(
  bookId: number,
  chapter: number,
  verse: number,
  version: BibleVersionId | string = 'NKJV'
): string | null {
  const corpus = resolveCorpusId(version);
  const loaded = LOADED_CORPORA[corpus] ?? ensureCorpusLoadedSyncIfAvailable(corpus);
  if (!loaded) {
    void ensureCorpusLoaded(corpus);
    return null;
  }
  const raw = loaded[bookId - 1]?.[chapter - 1]?.[verse - 1];
  if (!raw) return null;
  return isKoreanVersion(version) ? adaptKoreanVariant(raw, version) : raw;
}

function runSearchOnLoadedCorpora(
  query: string,
  version: BibleVersionId | string,
  limit: number
): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q || q.length < 2) return [];
  const terms = q.split(/\s+/).filter(Boolean);
  const results: SearchResult[] = [];

  const queryHasHangul = /[가-힣]/.test(q);
  const preferKo = isKoreanVersion(version) || queryHasHangul;
  const primaryCorpus: BundledCorpusId = preferKo ? 'krv' : resolveCorpusId(version);
  const secondaryCorpus: BundledCorpusId = preferKo ? 'bsb' : 'krv';

  const searchCorpus = (corpusId: BundledCorpusId, displayVersion: string) => {
    const matrix = LOADED_CORPORA[corpusId] ?? ensureCorpusLoadedSyncIfAvailable(corpusId);
    if (!matrix) {
      void ensureCorpusLoaded(corpusId);
      return;
    }
    const isKo = corpusId === 'krv';
    for (let bIdx = 0; bIdx < matrix.length; bIdx++) {
      const book = BIBLE_BOOKS[bIdx];
      const chapters = matrix[bIdx];
      for (let cIdx = 0; cIdx < chapters.length; cIdx++) {
        const verses = chapters[cIdx];
        for (let vIdx = 0; vIdx < verses.length; vIdx++) {
          const raw = verses[vIdx];
          const lower = raw.toLowerCase();
          let matched = true;
          for (let t = 0; t < terms.length; t++) {
            if (!lower.includes(terms[t])) {
              matched = false;
              break;
            }
          }
          if (matched) {
            results.push({
              version: displayVersion,
              bookId: bIdx + 1,
              bookName: book?.name ?? `Book ${bIdx + 1}`,
              bookNameKo: book?.nameKo,
              chapter: cIdx + 1,
              verse: vIdx + 1,
              text: isKo ? adaptKoreanVariant(raw, displayVersion) : raw,
              matchedTerms: terms,
            });
            if (results.length >= limit) return;
          }
        }
      }
    }
  };

  searchCorpus(primaryCorpus, preferKo ? (isKoreanVersion(version) ? version : 'KRV') : version);
  if (results.length < limit && !queryHasHangul) {
    searchCorpus(secondaryCorpus, secondaryCorpus === 'krv' ? 'KRV' : 'BSB');
  }
  return results;
}

export function searchOfflineBible(
  query: string,
  version: BibleVersionId | string = 'NKJV',
  limit = 30
): SearchResult[] {
  return runSearchOnLoadedCorpora(query, version, limit);
}

export async function searchOfflineBibleAsync(
  query: string,
  version: BibleVersionId | string = 'NKJV',
  limit = 30
): Promise<SearchResult[]> {
  const q = query.trim();
  if (q.length < 2) return [];
  const queryHasHangul = /[가-힣]/.test(q);
  const primaryCorpus: BundledCorpusId =
    isKoreanVersion(version) || queryHasHangul ? 'krv' : resolveCorpusId(version);
  await ensureCorpusLoaded(primaryCorpus);
  return runSearchOnLoadedCorpora(query, version, limit);
}
