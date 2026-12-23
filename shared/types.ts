// Single Source of Truth for all TypeScript types across Frontend & Backend
// Owned exclusively by @architect

export type BibleVersionId =
  | 'NKJV'
  | 'KJV'
  | 'ESV'
  | 'NIV'
  | 'NASB'
  | 'WEB'
  | 'BSB'
  | 'KRV'
  | 'NKRV'
  | 'RNKSV';

export type Testament = 'OT' | 'NT';
export type ThemeMode = 'ivory' | 'sepia' | 'dark';
export type UiLanguage = 'en' | 'ko';
export type NavSection = 'reader' | 'parallel' | 'topics' | 'hymns' | 'maps' | 'notes' | 'plans';

export interface BibleVersionMeta {
  id: BibleVersionId;
  name: string;
  nameKo: string;
  shortName: string;
  language: 'en' | 'ko';
  year?: string;
  copyright?: string;
  isPrimary?: boolean;
  description: string;
  descriptionKo: string;
}

export interface BibleBook {
  id: number; // 1 = Genesis ... 66 = Revelation
  slug: string; // e.g. 'genesis', 'john'
  abbr: string; // e.g. 'Gen', 'Jn'
  abbrKo: string; // e.g. '창', '요'
  name: string; // e.g. 'Genesis', 'John'
  nameKo: string; // e.g. '창세기', '요한복음'
  testament: Testament;
  chapters: number;
  category: string; // e.g. 'Pentateuch', 'Gospels', 'Pauline Epistles'
  categoryKo: string; // e.g. '모세오경', '복음서', '바울서신'
  author?: string;
  authorKo?: string;
  dateWritten?: string;
  summary?: string;
  summaryKo?: string;
}

export interface BibleVerse {
  bookId: number;
  chapter: number;
  verse: number;
  text: string;
  heading?: string;
  isRedLetter?: boolean;
  footnotes?: string[];
  strongsRefs?: string[];
}

export type ChapterSource = 'live' | 'cache' | 'custom' | 'fallback';

export interface ChapterData {
  version: BibleVersionId | string;
  bookId: number;
  chapter: number;
  verses: BibleVerse[];
  source: ChapterSource;
  fallbackNeeded?: boolean;
  fetchedAt?: string;
  copyrightNotice?: string;
}

export interface VerseReference {
  bookId: number;
  chapter: number;
  verse?: number;
  endVerse?: number;
  label?: string;
  labelEn?: string;
  labelKo?: string;
}

export interface SearchResult {
  version: BibleVersionId | string;
  bookId: number;
  bookName: string;
  bookNameKo?: string;
  chapter: number;
  verse: number;
  text: string;
  matchedTerms?: string[];
}

// ============================================================================
// Commentaries, Cross-References, Topics & Word Study
// ============================================================================

export type ScholarId = 'henry' | 'spurgeon' | 'gill' | 'jfb' | 'barnes';

export interface ScholarMeta {
  id: ScholarId;
  name: string;
  nameKo: string;
  years: string;
  workTitle: string;
  workTitleKo: string;
  tradition: string;
  traditionKo: string;
  bio: string;
  bioKo: string;
  accentColor: string;
}

export interface CommentaryEntry {
  id: string;
  scholar: ScholarId;
  bookId: number;
  chapter: number;
  verseStart: number;
  verseEnd?: number;
  title?: string;
  titleKo?: string;
  text: string;
  textKo?: string;
  source?: 'live' | 'cache' | 'bundled';
}

export interface CrossRefEntry {
  fromBookId: number;
  fromChapter: number;
  fromVerse: number;
  toBookId: number;
  toChapter: number;
  toVerse: number;
  toEndVerse?: number;
  relevance?: number; // 1-100
  category?: 'parallel' | 'prophecy' | 'quotation' | 'thematic' | 'allusion';
  note?: string;
  noteKo?: string;
}

export interface TopicCategory {
  id: string;
  name: string;
  nameKo: string;
  description: string;
  descriptionKo: string;
  icon?: string;
}

export interface TopicSubtopic {
  title: string;
  titleKo?: string;
  refs: VerseReference[];
}

export interface TopicEntry {
  id: string;
  categoryId: string;
  title: string;
  titleKo: string;
  summary: string;
  summaryKo: string;
  subtopics?: TopicSubtopic[];
  references: VerseReference[];
  relatedTopicIds?: string[];
}

export type StrongsLanguage = 'hebrew' | 'greek';

export interface StrongsEntry {
  strongsNumber: string; // e.g. 'H7225', 'G3056'
  language: StrongsLanguage;
  lemma: string; // original Hebrew or Greek script
  transliteration: string;
  pronunciation: string;
  partOfSpeech: string;
  shortDef: string;
  shortDefKo: string;
  fullDef: string;
  fullDefKo?: string;
  kjvUsage?: string;
  occurrences?: number;
  keyRefs?: VerseReference[];
}

export interface WordStudyToken {
  surface: string; // English or original word in verse
  strongsNumber?: string;
  lemma?: string;
  transliteration?: string;
  gloss: string;
  glossKo?: string;
  morphology?: string;
}

export interface VerseWordStudy {
  bookId: number;
  chapter: number;
  verse: number;
  language: StrongsLanguage;
  originalText: string;
  tokens: WordStudyToken[];
}

// ============================================================================
// Korean Hymn Book (찬송가)
// ============================================================================

export interface HymnCategory {
  id: string;
  name: string;
  nameKo: string;
  rangeStart?: number;
  rangeEnd?: number;
  description?: string;
  descriptionKo?: string;
}

export interface HymnNote {
  pitch: string; // e.g., 'C4', 'G#4', 'Bb4', 'R', or 'REST'
  beats: number; // duration in beats (e.g., 1 = quarter, 0.5 = eighth, 2 = half)
  duration?: number; // optional alias for beats
  lyric?: string;
  chord?: string;
  measure?: number;
}

export interface HymnVerse {
  number: number;
  linesKo: string[];
  linesEn?: string[];
  chords?: string[];
}

export interface Hymn {
  number: number; // 새찬송가 번호
  oldNumber?: number; // 통일찬송가 번호
  titleKo: string;
  titleEn: string;
  categoryId: string;
  keySignature: string; // e.g., 'G Major', 'Eb Major'
  timeSignature: string; // e.g., '4/4', '3/4', '6/8'
  tempo: number; // BPM
  year?: string | number;
  composer?: string;
  composerKo?: string;
  lyricist?: string;
  lyricistKo?: string;
  tuneName?: string;
  scriptureRefs: VerseReference[];
  verses: HymnVerse[];
  chorus?: {
    linesKo: string[];
    linesEn?: string[];
    chords?: string[];
  };
  melody: HymnNote[];
  accompaniment?: HymnNote[];
  historyNote?: string;
  historyNoteKo?: string;
}

// ============================================================================
// Interactive Bible Maps (OT & NT)
// ============================================================================

export type BibleMapEraId =
  | 'patriarchs'
  | 'exodus'
  | 'tribes-kingdom'
  | 'divided-exile'
  | 'jesus-ministry'
  | 'jerusalem-nt'
  | 'paul-journeys'
  | 'seven-churches';

export interface BibleMapEra {
  id: BibleMapEraId;
  name: string;
  nameKo: string;
  subtitle?: string;
  subtitleKo?: string;
  period: string;
  periodKo: string;
  testament: Testament;
  description: string;
  descriptionKo: string;
  viewBox: [number, number, number, number]; // [minX, minY, width, height]
  bookIds: number[];
}

export type MapLocationType =
  | 'city'
  | 'mountain'
  | 'water'
  | 'landmark'
  | 'region-center'
  | 'battle'
  | 'miracle'
  | 'church'
  | 'port'
  | 'temple'
  | 'wilderness';

export interface MapLocationEvent {
  title: string;
  titleKo: string;
  ref: VerseReference;
}

export interface MapLocation {
  id: string;
  name: string;
  nameKo: string;
  ancientName?: string;
  modernName?: string;
  type: MapLocationType;
  x: number; // SVG coordinate X
  y: number; // SVG coordinate Y
  eras: BibleMapEraId[];
  summary: string;
  summaryKo: string;
  keyEvents: MapLocationEvent[];
  scriptureRefs: VerseReference[];
  bookIds: number[];
  chapters?: { bookId: number; chapter: number }[];
}

export interface MapRoute {
  id: string;
  name: string;
  nameKo: string;
  eraId: BibleMapEraId;
  color: string;
  dashed?: boolean;
  points: [number, number][];
  stops: string[]; // MapLocation IDs
  description: string;
  descriptionKo: string;
  scriptureRefs: VerseReference[];
}

export interface MapRegion {
  id: string;
  name: string;
  nameKo: string;
  eraIds: BibleMapEraId[];
  path: string; // SVG path d attribute
  labelX: number;
  labelY: number;
  fillColor: string;
  description?: string;
  descriptionKo?: string;
}

// ============================================================================
// Personal Study Suite, Accounts & Settings
// ============================================================================

export type HighlightColor = 'gold' | 'amber' | 'sage' | 'sky' | 'rose' | 'lavender';

export interface UserHighlight {
  id: string;
  bookId: number;
  chapter: number;
  verse: number;
  color: HighlightColor;
  note?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserBookmark {
  id: string;
  bookId: number;
  chapter: number;
  verse?: number;
  label: string;
  folder?: string;
  createdAt: string;
}

export interface VerseNote {
  id: string;
  bookId: number;
  chapter: number;
  verse: number;
  title?: string;
  content: string;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface SermonNote {
  id: string;
  title: string;
  date: string;
  speaker?: string;
  passageRefs: VerseReference[];
  outline?: string;
  content: string;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ReadingPlanReading {
  bookId: number;
  startChapter: number;
  endChapter: number;
  label: string;
  labelKo: string;
}

export interface ReadingPlanDay {
  day: number;
  title: string;
  titleKo: string;
  readings: ReadingPlanReading[];
}

export interface ReadingPlan {
  id: string;
  name: string;
  nameKo: string;
  description: string;
  descriptionKo: string;
  durationDays: number;
  category: string;
  categoryKo: string;
  days: ReadingPlanDay[];
}

export interface ReadingPlanProgress {
  planId: string;
  startedAt: string;
  completedDays: number[];
  currentDay: number;
  updatedAt: string;
}

export interface UserProfile {
  id: string;
  username: string;
  displayName: string;
  email?: string;
  isGuest?: boolean;
  createdAt: string;
}

export interface ApiKeyConfig {
  esvApiKey?: string;
  apiBibleKey?: string;
  customEndpoint?: string;
}

export interface CustomBibleMeta {
  id: string;
  name: string;
  nameKo?: string;
  language: 'en' | 'ko';
  bookCount: number;
  verseCount: number;
  importedAt: string;
}

export interface AppSettings {
  theme: ThemeMode;
  uiLanguage: UiLanguage;
  primaryVersion: BibleVersionId | string;
  parallelVersions: (BibleVersionId | string)[];
  fontSize: number; // px, e.g. 16..28
  lineHeight: number; // e.g. 1.6..2.2
  fontFamily: 'crimson' | 'garamond' | 'sans';
  showRedLetter: boolean;
  showVerseNumbers: boolean;
  showFootnotes: boolean;
  showStrongsInline: boolean;
  showCrossRefsInline: boolean;
  showSmartChapterMap: boolean;
  activeScholar: ScholarId;
  favoriteHymns?: number[];
  apiKeys?: ApiKeyConfig;
}

export interface StudyDataBundle {
  highlights: UserHighlight[];
  bookmarks: UserBookmark[];
  notes: VerseNote[];
  sermons: SermonNote[];
  readingPlans: ReadingPlanProgress[];
  settings: Partial<AppSettings>;
  customBibles?: CustomBibleMeta[];
}

export const DEFAULT_APP_SETTINGS: AppSettings = {
  theme: 'ivory',
  uiLanguage: 'en',
  primaryVersion: 'NKJV',
  parallelVersions: ['NKJV', 'KRV'],
  fontSize: 19,
  lineHeight: 1.85,
  fontFamily: 'crimson',
  showRedLetter: true,
  showVerseNumbers: true,
  showFootnotes: true,
  showStrongsInline: false,
  showCrossRefsInline: true,
  showSmartChapterMap: true,
  activeScholar: 'henry',
  favoriteHymns: [1, 8, 305, 369, 413],
};
