import fs from 'node:fs';
import path from 'node:path';
import type {
  CustomBibleMeta,
  StudyDataBundle,
  UserProfile,
} from '../shared/types';

const ROOT = path.resolve(import.meta.dir, '..');
export const DATA_DIR = path.join(ROOT, 'server', 'data');
export const STUDY_DIR = path.join(DATA_DIR, 'study');
export const CACHE_BIBLE_DIR = path.join(DATA_DIR, 'cache', 'bible');
export const CACHE_COMM_DIR = path.join(DATA_DIR, 'cache', 'commentary');
export const CUSTOM_BIBLES_DIR = path.join(DATA_DIR, 'custom-bibles');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

export interface StoredUserRecord {
  id: string;
  username: string;
  displayName: string;
  email?: string;
  passwordSalt: string;
  passwordHash: string;
  createdAt: string;
}

export interface CustomBibleRecord {
  meta: CustomBibleMeta;
  verses: Array<{
    bookId: number;
    chapter: number;
    verse: number;
    text: string;
    heading?: string;
  }>;
}

export function ensureDataDirs(): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.mkdirSync(STUDY_DIR, { recursive: true });
  fs.mkdirSync(CACHE_BIBLE_DIR, { recursive: true });
  fs.mkdirSync(CACHE_COMM_DIR, { recursive: true });
  fs.mkdirSync(CUSTOM_BIBLES_DIR, { recursive: true });
}

export function atomicWriteJson(filePath: string, data: unknown): void {
  const dir = path.dirname(filePath);
  fs.mkdirSync(dir, { recursive: true });
  const tmpPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmpPath, filePath);
}

export function readJsonSafe<T>(filePath: string, fallback: T): T {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const raw = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function getUsers(): StoredUserRecord[] {
  ensureDataDirs();
  return readJsonSafe<StoredUserRecord[]>(USERS_FILE, []);
}

export function saveUsers(users: StoredUserRecord[]): void {
  ensureDataDirs();
  atomicWriteJson(USERS_FILE, users);
}

export function toPublicProfile(record: StoredUserRecord): UserProfile {
  return {
    id: record.id,
    username: record.username,
    displayName: record.displayName,
    email: record.email,
    isGuest: false,
    createdAt: record.createdAt,
  };
}

export function emptyStudyData(): StudyDataBundle {
  return {
    highlights: [],
    bookmarks: [],
    notes: [],
    sermons: [],
    readingPlans: [],
    settings: {},
  };
}

function sanitizeId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

export function getUserStudyData(userId: string): StudyDataBundle {
  ensureDataDirs();
  const safeId = sanitizeId(userId);
  const file = path.join(STUDY_DIR, `${safeId}.json`);
  const parsed = readJsonSafe<Partial<StudyDataBundle>>(file, {});
  return {
    highlights: parsed.highlights ?? [],
    bookmarks: parsed.bookmarks ?? [],
    notes: parsed.notes ?? [],
    sermons: parsed.sermons ?? [],
    readingPlans: parsed.readingPlans ?? [],
    settings: parsed.settings ?? {},
  };
}

export function saveUserStudyData(userId: string, data: StudyDataBundle): void {
  ensureDataDirs();
  const safeId = sanitizeId(userId);
  const file = path.join(STUDY_DIR, `${safeId}.json`);
  atomicWriteJson(file, data);
}

// Custom Bible Storage
export function listCustomBibles(): CustomBibleMeta[] {
  ensureDataDirs();
  const metas: CustomBibleMeta[] = [];
  for (const entry of fs.readdirSync(CUSTOM_BIBLES_DIR)) {
    if (!entry.endsWith('.json')) continue;
    const rec = readJsonSafe<CustomBibleRecord | null>(
      path.join(CUSTOM_BIBLES_DIR, entry),
      null
    );
    if (rec?.meta) metas.push(rec.meta);
  }
  return metas.sort((a, b) => a.name.localeCompare(b.name));
}

export function saveCustomBible(record: CustomBibleRecord): CustomBibleMeta {
  ensureDataDirs();
  const safeId = sanitizeId(record.meta.id).toUpperCase();
  const normalized: CustomBibleRecord = {
    meta: { ...record.meta, id: safeId },
    verses: record.verses,
  };
  atomicWriteJson(path.join(CUSTOM_BIBLES_DIR, `${safeId}.json`), normalized);
  return normalized.meta;
}

export function getCustomBible(versionId: string): CustomBibleRecord | null {
  ensureDataDirs();
  const safeId = sanitizeId(versionId).toUpperCase();
  const file = path.join(CUSTOM_BIBLES_DIR, `${safeId}.json`);
  return readJsonSafe<CustomBibleRecord | null>(file, null);
}
