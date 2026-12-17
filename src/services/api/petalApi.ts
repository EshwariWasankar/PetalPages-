/**
 * PetalPages backend API client (Phase 5).
 *
 * - The Gemini key lives only on the backend; the app talks to the FastAPI
 *   service at VITE_API_BASE_URL (default http://localhost:8000 for dev).
 * - Guest sessions are issued by POST /api/v1/auth/guest-session and cached
 *   in the local settings store (not localStorage).
 * - Responses are validated with zod before use — malformed LLM output is
 *   rejected safely and never crashes the editor.
 */
import { z } from 'zod';
import { IdbDatabase } from '../../database/idb';
import { DB_NAME, DB_VERSION, STORE_SPECS, STORES } from '../../database/schema';
import type { MascotExpression, EmotionCategory } from '../../domain/constants/emotions';

const BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? 'http://localhost:8000';
const REQUEST_TIMEOUT_MS = 15000;

/* ── response schema (mirrors backend schemas.py §41) ── */

const hexColor = z.string().regex(/^#[0-9a-fA-F]{6}$/);

const EmotionCategorySchema = z.enum([
  'neutral', 'happiness', 'excitement', 'contentment', 'pride', 'sadness',
  'anxiety', 'frustration', 'anger', 'nostalgia', 'loneliness',
  'tiredness', 'surprise', 'affection', 'hope', 'confusion',
] as const);

const MascotExpressionSchema = z.enum([
  'angry', 'anxious', 'concerned', 'curious', 'excited', 'frustrated',
  'happy', 'laughing', 'neutral-listening', 'pissed', 'proud', 'shock',
  'side-peeking', 'sleepy', 'welcome-peeking', 'wink',
] as const);

export const AnalyzeResponseSchema = z.object({
  requestId: z.string(),
  contentRevision: z.number().int(),
  emotions: z.record(z.string(), z.number()).default({}),
  dominantMood: EmotionCategorySchema.catch('neutral'),
  currentMood: EmotionCategorySchema.nullable().catch(null),
  confidence: z.number().min(0).max(1).catch(0.5),
  companion: z.object({
    expression: MascotExpressionSchema.catch('neutral-listening'),
    message: z.string().max(90).nullable().catch(null),
    shouldSpeak: z.boolean().catch(false),
  }).catch({ expression: 'neutral-listening', message: null, shouldSpeak: false }),
  palette: z.object({
    background: hexColor,
    paper: hexColor,
    accent: hexColor,
    highlight: hexColor,
  }).nullable().catch(null),
});

export type AnalyzeResponse = z.infer<typeof AnalyzeResponseSchema>;

export interface AnalyzeRequest {
  requestId: string;
  contentRevision: number;
  text: string;
  contextSummary?: string | null;
  previousMood?: EmotionCategory | null;
  expressions?: MascotExpression[];
  templateId: string;
  writingMode: 'adaptive' | 'my-color' | 'static' | 'adaptive-template';
  language?: string | null;
}

export type ApiErrorKind = 'offline' | 'unauthorized' | 'rate-limited' | 'unavailable' | 'invalid';

export class ApiError extends Error {
  constructor(public kind: ApiErrorKind, message?: string) {
    super(message ?? kind);
  }
}

/* ── guest session (cached in IDB settings store) ── */

const sessionDb = new IdbDatabase(DB_NAME, DB_VERSION, STORE_SPECS);
const SESSION_KEY = 'aiGuestSession';

interface CachedSession { token: string; expiresAt: string }

async function loadSession(): Promise<CachedSession | null> {
  try {
    const rec = await sessionDb.get<{ key: string; value: CachedSession }>(STORES.settings, SESSION_KEY);
    if (rec?.value?.token && new Date(rec.value.expiresAt).getTime() > Date.now() + 60_000) {
      return rec.value;
    }
  } catch { /* storage unavailable */ }
  return null;
}

async function saveSession(s: CachedSession): Promise<void> {
  try { await sessionDb.put(STORES.settings, { key: SESSION_KEY, value: s }); } catch { /* ignore */ }
}

let sessionPromise: Promise<string> | null = null;

async function guestToken(): Promise<string> {
  const cached = await loadSession();
  if (cached) return cached.token;
  sessionPromise ??= (async () => {
    const res = await fetch(`${BASE_URL}/api/v1/auth/guest-session`, {
      method: 'POST',
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (!res.ok) throw new ApiError('unavailable', `guest-session ${res.status}`);
    const data = (await res.json()) as { token: string; expiresAt: string };
    await saveSession(data);
    return data.token;
  })();
  try {
    return await sessionPromise;
  } finally {
    sessionPromise = null;
  }
}

/* ── analyze ── */

export async function analyzeEmotion(req: AnalyzeRequest): Promise<AnalyzeResponse> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new ApiError('offline');
  }
  const token = await guestToken();
  let res: Response;
  try {
    res = await fetch(`${BASE_URL}/api/v1/emotion/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(req),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (e) {
    if (e instanceof DOMException && e.name === 'TimeoutError') throw new ApiError('unavailable', 'timeout');
    throw new ApiError('offline', String(e));
  }
  if (res.status === 401) throw new ApiError('unauthorized');
  if (res.status === 429) throw new ApiError('rate-limited');
  if (res.status === 413) throw new ApiError('invalid', 'text too large');
  if (!res.ok) throw new ApiError('unavailable', `status ${res.status}`);
  const parsed = AnalyzeResponseSchema.safeParse(await res.json().catch(() => null));
  if (!parsed.success) throw new ApiError('invalid', 'bad response shape');
  // stale-response protection: server echoes our ids — verify they match
  if (parsed.data.requestId !== req.requestId || parsed.data.contentRevision !== req.contentRevision) {
    throw new ApiError('invalid', 'stale response');
  }
  return parsed.data;
}

export async function apiHealth(): Promise<boolean> {
  try {
    const res = await fetch(`${BASE_URL}/health`, { signal: AbortSignal.timeout(4000) });
    return res.ok;
  } catch {
    return false;
  }
}
