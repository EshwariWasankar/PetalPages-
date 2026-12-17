/**
 * Emotion-analysis scheduler (PRODUCT_SPEC §40, §44).
 *
 * - Never per keystroke: 4.5 s pause after typing stops, then one request.
 * - While writing continues, re-analyze at most every ~22 s.
 * - Server-side minimum interval enforced by CompanionController.canRequest.
 * - One request in flight; stale responses are dropped by revision+requestId.
 * - Offline/unavailable → silent fallback (last accepted state persists).
 */
import { useCallback, useEffect, useRef } from 'react';
import { analyzeEmotion, ApiError, type AnalyzeResponse } from '../../services/api/petalApi';
import { CompanionController, TIMING } from '../../services/companion/controller';
import type { MascotExpression, EmotionCategory } from '../../domain/constants/emotions';
import type { WritingMode } from '../../domain/palette/palettes';

export interface AnalysisContext {
  templateId: string;
  writingMode: WritingMode;
  language?: string | null;
}

interface Snapshot {
  text: string;
  title: string;
}

const MIN_TEXT_CHARS = 30;
const MAX_SEND_CHARS = 8000;

export function useEmotionAnalysis(opts: {
  enabled: boolean;
  getSnapshot: () => Snapshot;
  getContext: () => AnalysisContext;
  expressions: MascotExpression[];
  onResult: (resp: AnalyzeResponse) => void;
  onOffline?: () => void;
}) {
  const { enabled, getSnapshot, getContext, expressions, onResult, onOffline } = opts;

  const controllerRef = useRef<CompanionController | null>(null);
  if (!controllerRef.current) controllerRef.current = new CompanionController();
  const controller = controllerRef.current;

  const revRef = useRef(0);
  const inFlightRef = useRef(false);
  const lastSentTextRef = useRef('');
  const lastAcceptedMoodRef = useRef<EmotionCategory | null>(null);
  const debounceRef = useRef<number | null>(null);
  const lastTypingAtRef = useRef(0);
  const mountedRef = useRef(true);
  const cbRef = useRef({ getSnapshot, getContext, expressions, onResult, onOffline });
  cbRef.current = { getSnapshot, getContext, expressions, onResult, onOffline };

  const tryAnalyze = useCallback(async () => {
    if (!enabled || inFlightRef.current || !controller.canRequest(Date.now())) return;
    const { text } = cbRef.current.getSnapshot();
    const trimmed = text.trim();
    if (trimmed.length < MIN_TEXT_CHARS || trimmed === lastSentTextRef.current) return;

    const ctx = cbRef.current.getContext();
    const rev = ++revRef.current;
    const requestId = crypto.randomUUID();
    // bounded context: keep the tail (most recent writing) plus head for tone
    const sendText =
      trimmed.length <= MAX_SEND_CHARS
        ? trimmed
        : `${trimmed.slice(0, 1200)}\n…\n${trimmed.slice(-MAX_SEND_CHARS + 1200)}`;

    inFlightRef.current = true;
    controller.markRequested(Date.now());
    lastSentTextRef.current = trimmed;
    try {
      const resp = await analyzeEmotion({
        requestId,
        contentRevision: rev,
        text: sendText,
        previousMood: lastAcceptedMoodRef.current,
        expressions: cbRef.current.expressions,
        templateId: ctx.templateId,
        writingMode: ctx.writingMode,
        language: ctx.language ?? null,
      });
      if (!mountedRef.current) return;
      // stale protection: only apply if this is still the newest revision
      if (rev !== revRef.current) return;
      lastAcceptedMoodRef.current = resp.dominantMood;
      cbRef.current.onResult(resp);
    } catch (e) {
      if (e instanceof ApiError && (e.kind === 'offline' || e.kind === 'unavailable')) {
        cbRef.current.onOffline?.();
      }
      // rate-limited / invalid / unauthorized → stay silent, try again later
    } finally {
      inFlightRef.current = false;
    }
  }, [enabled, controller]);

  /** Called on every editor content change. */
  const noteChange = useCallback(() => {
    if (!enabled) return;
    lastTypingAtRef.current = Date.now();
    revRef.current += 1; // mark content as newer than any in-flight analysis
    if (debounceRef.current) window.clearTimeout(debounceRef.current);
    debounceRef.current = window.setTimeout(() => {
      // only fire after the typing pause has actually elapsed
      const waited = Date.now() - lastTypingAtRef.current;
      if (waited >= TIMING.typingPauseMs - 500) void tryAnalyze();
      else debounceRef.current = window.setTimeout(() => void tryAnalyze(), TIMING.typingPauseMs - waited + 100);
    }, TIMING.typingPauseMs);
  }, [enabled, tryAnalyze]);

  // continuous-writing cadence: while content keeps changing, re-check every 22 s
  useEffect(() => {
    if (!enabled) return;
    const iv = window.setInterval(() => {
      const { text } = cbRef.current.getSnapshot();
      const trimmed = text.trim();
      if (trimmed.length >= MIN_TEXT_CHARS && trimmed !== lastSentTextRef.current) {
        void tryAnalyze();
      }
    }, TIMING.continuousIntervalMs);
    return () => window.clearInterval(iv);
  }, [enabled, tryAnalyze]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (debounceRef.current) window.clearTimeout(debounceRef.current);
    };
  }, []);

  return { noteChange, controller };
}
