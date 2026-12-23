import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type {
  AppSettings,
  ReadingPlanProgress,
  ScholarId,
  SermonNote,
  StudyDataBundle,
  UserBookmark,
  UserHighlight,
  VerseNote,
} from '../shared/types';
import {
  buildClearSessionCookieHeader,
  buildSessionCookieHeader,
  createSessionToken,
  getAuthenticatedUser,
  hashPassword,
  verifyPassword,
} from './auth';
import {
  fetchChapterWithCache,
  fetchCommentaryWithCache,
  isLiveApiLikelyAvailable,
  searchBibleWithCache,
} from './bibleProxy';
import {
  emptyStudyData,
  ensureDataDirs,
  getUserStudyData,
  getUsers,
  listCustomBibles,
  saveCustomBible,
  saveUserStudyData,
  saveUsers,
  toPublicProfile,
  type StoredUserRecord,
} from './storage';

const ROOT = path.resolve(import.meta.dir, '..');
const DIST_DIR = path.join(ROOT, 'dist');
const PORT = Number(process.env.PORT || 3000);

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

function jsonResponse(data: unknown, status = 200, extraHeaders?: Record<string, string>): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...(extraHeaders || {}),
    },
  });
}

async function readJsonBody<T = Record<string, any>>(req: Request): Promise<T | null> {
  try {
    return (await req.json()) as T;
  } catch {
    return null;
  }
}

function upsertById<T extends { id: string }>(items: T[], next: T): T[] {
  const idx = items.findIndex((i) => i.id === next.id);
  if (idx >= 0) {
    const copy = [...items];
    copy[idx] = next;
    return copy;
  }
  return [next, ...items];
}

async function handleApi(req: Request, url: URL): Promise<Response> {
  const { pathname } = url;
  const method = req.method.toUpperCase();

  // Health check
  if (method === 'GET' && pathname === '/api/health') {
    return jsonResponse({
      ok: true,
      liveApisAvailable: isLiveApiLikelyAvailable(),
      customBibles: listCustomBibles(),
    });
  }

  // ============================================================================
  // Bible & Commentary Endpoints
  // ============================================================================

  if (method === 'GET' && pathname === '/api/bible/search') {
    const q = url.searchParams.get('q') || '';
    const version = url.searchParams.get('version') || 'NKJV';
    const result = await searchBibleWithCache(q, version);
    return jsonResponse(result);
  }

  const bibleMatch = pathname.match(/^\/api\/bible\/([^/]+)\/(\d+)\/(\d+)$/);
  if (method === 'GET' && bibleMatch) {
    const version = decodeURIComponent(bibleMatch[1]);
    const bookId = Number(bibleMatch[2]);
    const chapter = Number(bibleMatch[3]);
    if (bookId < 1 || bookId > 66 || chapter < 1 || chapter > 150) {
      return jsonResponse({ error: 'Invalid bookId or chapter' }, 400);
    }
    const auth = getAuthenticatedUser(req);
    const apiKeys = auth ? getUserStudyData(auth.record.id).settings?.apiKeys : undefined;
    const data = await fetchChapterWithCache(version, bookId, chapter, apiKeys);
    return jsonResponse(data);
  }

  const commMatch = pathname.match(/^\/api\/commentary\/([^/]+)\/(\d+)\/(\d+)$/);
  if (method === 'GET' && commMatch) {
    const scholar = decodeURIComponent(commMatch[1]) as ScholarId;
    const bookId = Number(commMatch[2]);
    const chapter = Number(commMatch[3]);
    const allowed: ScholarId[] = ['henry', 'spurgeon', 'gill', 'jfb', 'barnes'];
    if (!allowed.includes(scholar)) {
      return jsonResponse({ error: 'Unknown scholar' }, 400);
    }
    const data = await fetchCommentaryWithCache(scholar, bookId, chapter);
    return jsonResponse(data);
  }

  // ============================================================================
  // Custom Bible Import Endpoints
  // ============================================================================

  if (method === 'GET' && pathname === '/api/custom-bibles') {
    return jsonResponse({ customBibles: listCustomBibles() });
  }

  if (method === 'POST' && pathname === '/api/custom-bibles/import') {
    const body = await readJsonBody<{
      id?: string;
      name?: string;
      nameKo?: string;
      language?: 'en' | 'ko';
      verses?: Array<{ bookId: number; chapter: number; verse: number; text: string; heading?: string }>;
    }>(req);

    if (!body?.id || !body?.name || !Array.isArray(body?.verses) || body.verses.length === 0) {
      return jsonResponse(
        { error: 'Invalid custom Bible JSON. Expected { id, name, language, verses: [...] }.' },
        400
      );
    }

    const cleanVerses = body.verses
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
      return jsonResponse({ error: 'No valid verses found in uploaded JSON.' }, 400);
    }

    const bookIds = new Set(cleanVerses.map((v) => v.bookId));
    const meta = saveCustomBible({
      meta: {
        id: body.id.trim().toUpperCase().slice(0, 16),
        name: body.name.trim(),
        nameKo: body.nameKo?.trim(),
        language: body.language === 'ko' ? 'ko' : 'en',
        bookCount: bookIds.size,
        verseCount: cleanVerses.length,
        importedAt: new Date().toISOString(),
      },
      verses: cleanVerses,
    });

    return jsonResponse({ meta, customBibles: listCustomBibles() }, 201);
  }

  // ============================================================================
  // Auth Endpoints
  // ============================================================================

  if (method === 'GET' && pathname === '/api/auth/me') {
    const auth = getAuthenticatedUser(req);
    if (!auth) return jsonResponse({ user: null });
    const studyData = getUserStudyData(auth.record.id);
    studyData.customBibles = listCustomBibles();
    return jsonResponse({ user: auth.profile, studyData });
  }

  if (method === 'POST' && pathname === '/api/auth/register') {
    const body = await readJsonBody<{
      username?: string;
      password?: string;
      displayName?: string;
      email?: string;
      migrateGuestData?: StudyDataBundle;
    }>(req);

    const username = (body?.username || '').trim().toLowerCase();
    const password = body?.password || '';
    const displayName = (body?.displayName || username).trim();

    if (username.length < 2 || username.length > 32 || !/^[a-z0-9._-]+$/.test(username)) {
      return jsonResponse(
        { error: 'Username must be 2–32 characters (letters, numbers, ., _, -).' },
        400
      );
    }
    if (password.length < 4) {
      return jsonResponse({ error: 'Password must be at least 4 characters.' }, 400);
    }

    const users = getUsers();
    if (users.some((u) => u.username === username)) {
      return jsonResponse({ error: 'Username is already taken.' }, 409);
    }

    const { salt, hash } = hashPassword(password);
    const record: StoredUserRecord = {
      id: `usr_${crypto.randomBytes(8).toString('hex')}`,
      username,
      displayName: displayName || username,
      email: body?.email?.trim() || undefined,
      passwordSalt: salt,
      passwordHash: hash,
      createdAt: new Date().toISOString(),
    };

    users.push(record);
    saveUsers(users);

    const initialData: StudyDataBundle = body?.migrateGuestData
      ? {
          highlights: body.migrateGuestData.highlights ?? [],
          bookmarks: body.migrateGuestData.bookmarks ?? [],
          notes: body.migrateGuestData.notes ?? [],
          sermons: body.migrateGuestData.sermons ?? [],
          readingPlans: body.migrateGuestData.readingPlans ?? [],
          settings: body.migrateGuestData.settings ?? {},
        }
      : emptyStudyData();

    saveUserStudyData(record.id, initialData);
    const token = createSessionToken(record.id);
    return jsonResponse(
      {
        user: toPublicProfile(record),
        studyData: { ...initialData, customBibles: listCustomBibles() },
      },
      201,
      { 'Set-Cookie': buildSessionCookieHeader(token) }
    );
  }

  if (method === 'POST' && pathname === '/api/auth/login') {
    const body = await readJsonBody<{ username?: string; password?: string }>(req);
    const username = (body?.username || '').trim().toLowerCase();
    const password = body?.password || '';

    const users = getUsers();
    const record = users.find((u) => u.username === username);
    if (!record || !verifyPassword(password, record.passwordSalt, record.passwordHash)) {
      return jsonResponse({ error: 'Invalid username or password.' }, 401);
    }

    const studyData = getUserStudyData(record.id);
    studyData.customBibles = listCustomBibles();
    const token = createSessionToken(record.id);
    return jsonResponse(
      { user: toPublicProfile(record), studyData },
      200,
      { 'Set-Cookie': buildSessionCookieHeader(token) }
    );
  }

  if (method === 'POST' && pathname === '/api/auth/logout') {
    return jsonResponse(
      { ok: true },
      200,
      { 'Set-Cookie': buildClearSessionCookieHeader() }
    );
  }

  // ============================================================================
  // Personal Study Suite Persistence Endpoints (Authenticated)
  // ============================================================================

  if (pathname.startsWith('/api/study/')) {
    const auth = getAuthenticatedUser(req);
    if (!auth) {
      return jsonResponse({ error: 'Authentication required' }, 401);
    }
    const userId = auth.record.id;
    const data = getUserStudyData(userId);

    // Highlights
    if (pathname === '/api/study/highlights') {
      if (method === 'GET') return jsonResponse({ highlights: data.highlights });
      if (method === 'PUT') {
        const item = await readJsonBody<UserHighlight>(req);
        if (!item?.id) return jsonResponse({ error: 'Missing highlight id' }, 400);
        // Replace existing highlight for same verse or id
        data.highlights = data.highlights.filter(
          (h) =>
            h.id !== item.id &&
            !(h.bookId === item.bookId && h.chapter === item.chapter && h.verse === item.verse)
        );
        data.highlights.unshift(item);
        saveUserStudyData(userId, data);
        return jsonResponse({ highlights: data.highlights });
      }
    }
    const hlDel = pathname.match(/^\/api\/study\/highlights\/([^/]+)$/);
    if (method === 'DELETE' && hlDel) {
      const id = decodeURIComponent(hlDel[1]);
      data.highlights = data.highlights.filter((h) => h.id !== id);
      saveUserStudyData(userId, data);
      return jsonResponse({ highlights: data.highlights });
    }

    // Bookmarks
    if (pathname === '/api/study/bookmarks') {
      if (method === 'GET') return jsonResponse({ bookmarks: data.bookmarks });
      if (method === 'PUT') {
        const item = await readJsonBody<UserBookmark>(req);
        if (!item?.id) return jsonResponse({ error: 'Missing bookmark id' }, 400);
        data.bookmarks = upsertById(data.bookmarks, item);
        saveUserStudyData(userId, data);
        return jsonResponse({ bookmarks: data.bookmarks });
      }
    }
    const bmDel = pathname.match(/^\/api\/study\/bookmarks\/([^/]+)$/);
    if (method === 'DELETE' && bmDel) {
      const id = decodeURIComponent(bmDel[1]);
      data.bookmarks = data.bookmarks.filter((b) => b.id !== id);
      saveUserStudyData(userId, data);
      return jsonResponse({ bookmarks: data.bookmarks });
    }

    // Verse Notes
    if (pathname === '/api/study/notes') {
      if (method === 'GET') return jsonResponse({ notes: data.notes });
      if (method === 'PUT') {
        const item = await readJsonBody<VerseNote>(req);
        if (!item?.id) return jsonResponse({ error: 'Missing note id' }, 400);
        data.notes = upsertById(data.notes, item);
        saveUserStudyData(userId, data);
        return jsonResponse({ notes: data.notes });
      }
    }
    const noteDel = pathname.match(/^\/api\/study\/notes\/([^/]+)$/);
    if (method === 'DELETE' && noteDel) {
      const id = decodeURIComponent(noteDel[1]);
      data.notes = data.notes.filter((n) => n.id !== id);
      saveUserStudyData(userId, data);
      return jsonResponse({ notes: data.notes });
    }

    // Sermon Notes
    if (pathname === '/api/study/sermons') {
      if (method === 'GET') return jsonResponse({ sermons: data.sermons });
      if (method === 'PUT') {
        const item = await readJsonBody<SermonNote>(req);
        if (!item?.id) return jsonResponse({ error: 'Missing sermon id' }, 400);
        data.sermons = upsertById(data.sermons, item);
        saveUserStudyData(userId, data);
        return jsonResponse({ sermons: data.sermons });
      }
    }
    const sermonDel = pathname.match(/^\/api\/study\/sermons\/([^/]+)$/);
    if (method === 'DELETE' && sermonDel) {
      const id = decodeURIComponent(sermonDel[1]);
      data.sermons = data.sermons.filter((s) => s.id !== id);
      saveUserStudyData(userId, data);
      return jsonResponse({ sermons: data.sermons });
    }

    // Reading Plans
    if (pathname === '/api/study/reading-plans') {
      if (method === 'GET') return jsonResponse({ readingPlans: data.readingPlans });
      if (method === 'PUT') {
        const item = await readJsonBody<ReadingPlanProgress>(req);
        if (!item?.planId) return jsonResponse({ error: 'Missing planId' }, 400);
        const idx = data.readingPlans.findIndex((p) => p.planId === item.planId);
        if (idx >= 0) data.readingPlans[idx] = item;
        else data.readingPlans.push(item);
        saveUserStudyData(userId, data);
        return jsonResponse({ readingPlans: data.readingPlans });
      }
    }
    const planDel = pathname.match(/^\/api\/study\/reading-plans\/([^/]+)$/);
    if (method === 'DELETE' && planDel) {
      const planId = decodeURIComponent(planDel[1]);
      data.readingPlans = data.readingPlans.filter((p) => p.planId !== planId);
      saveUserStudyData(userId, data);
      return jsonResponse({ readingPlans: data.readingPlans });
    }

    // Settings
    if (pathname === '/api/study/settings') {
      if (method === 'GET') return jsonResponse({ settings: data.settings });
      if (method === 'PUT') {
        const patch = await readJsonBody<Partial<AppSettings>>(req);
        if (!patch) return jsonResponse({ error: 'Invalid settings payload' }, 400);
        data.settings = { ...data.settings, ...patch };
        saveUserStudyData(userId, data);
        return jsonResponse({ settings: data.settings });
      }
    }
  }

  return jsonResponse({ error: 'Not found' }, 404);
}

function serveStatic(pathname: string): Response {
  const safePath = pathname === '/' ? '/index.html' : pathname;
  const resolved = path.normalize(path.join(DIST_DIR, safePath));
  if (!resolved.startsWith(DIST_DIR)) {
    return new Response('Forbidden', { status: 403 });
  }

  let target = resolved;
  if (!fs.existsSync(target) || fs.statSync(target).isDirectory()) {
    // SPA fallback to dist/index.html
    target = path.join(DIST_DIR, 'index.html');
  }

  if (!fs.existsSync(target)) {
    return new Response('Frontend not built yet. Run `bun run build`.', { status: 503 });
  }

  const ext = path.extname(target).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  return new Response(Bun.file(target), {
    headers: { 'Content-Type': contentType },
  });
}

ensureDataDirs();

const server = Bun.serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);
    if (url.pathname.startsWith('/api/')) {
      return handleApi(req, url);
    }
    return serveStatic(url.pathname);
  },
});

console.log(`[Logos Study Bible] Server running at http://localhost:${server.port}`);
