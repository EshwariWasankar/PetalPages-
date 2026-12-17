/**
 * Companion behavior controller (PRODUCT_SPEC §43).
 *
 * Deterministic gate between LLM recommendations and what the UI actually
 * shows. The model proposes; this controller decides — cooldowns, confidence
 * floors, repetition suppression, typing awareness, staleness.
 */
import type { MascotExpression, EmotionCategory } from '../../domain/constants/emotions';
import type { AnalyzeResponse } from '../api/petalApi';
import type { PaletteOverride } from '../../domain/palette/palettes';
import { normalizeHex } from '../../domain/palette/palettes';

export const TIMING = {
  typingPauseMs: 4500,        // debounce after last keystroke
  continuousIntervalMs: 22000,// re-analyze while actively writing
  minRequestIntervalMs: 15000,// minimum gap between API requests
  expressionCooldownMs: 20000,// min gap between mascot expression changes
  messageCooldownMs: 60000,   // min gap between spoken messages
  bubbleVisibleMs: 9000,      // speech bubble auto-hide
  lowConfidence: 0.35,        // below → prefer neutral, stay silent
  dramaticFloor: 0.5,         // below → dramatic expressions downgraded
} as const;

/** Expressions that read as too intense for ordinary journaling context. */
const DRAMATIC: ReadonlySet<MascotExpression> = new Set(['pissed', 'shock', 'angry']);

export interface ControllerInput {
  /** true while the user typed within the last ~2.5s */
  activelyTyping: boolean;
}

export interface ControllerDecision {
  expression: MascotExpression;
  /** message to show, or null */
  message: string | null;
  speak: boolean;
  dominantMood: EmotionCategory;
  currentMood: EmotionCategory | null;
  confidence: number;
  palette?: PaletteOverride;
}

interface ControllerState {
  lastExpressionChangeAt: number;
  lastMessageAt: number;
  lastMessageText: string | null;
  lastRequestAt: number;
}

export class CompanionController {
  private state: ControllerState = {
    lastExpressionChangeAt: 0,
    lastMessageAt: 0,
    lastMessageText: null,
    lastRequestAt: 0,
  };

  /** May a new analysis request be sent now? */
  canRequest(now: number): boolean {
    return now - this.state.lastRequestAt >= TIMING.minRequestIntervalMs;
  }

  markRequested(now: number): void {
    this.state.lastRequestAt = now;
  }

  /**
   * Decide what to apply from a validated LLM response.
   * `currentExpression` is what the mascot shows right now.
   */
  decide(
    resp: AnalyzeResponse,
    currentExpression: MascotExpression,
    now: number = Date.now(),
    opts: ControllerInput = { activelyTyping: false },
  ): ControllerDecision {
    const { companion, confidence } = resp;

    // ── expression ──
    let expression = companion.expression;
    if (confidence < TIMING.lowConfidence) {
      expression = 'neutral-listening'; // insignificant fluctuation → stay neutral
    } else if (DRAMATIC.has(expression) && confidence < TIMING.dramaticFloor) {
      expression = 'concerned'; // soften unsuitable dramatic picks
    }
    const exprChanged = expression !== currentExpression;
    const exprAllowed =
      !exprChanged ||
      now - this.state.lastExpressionChangeAt >= TIMING.expressionCooldownMs ||
      currentExpression === 'neutral-listening'; // leaving neutral is cheaper
    const finalExpression = exprAllowed ? expression : currentExpression;
    if (finalExpression !== currentExpression) {
      this.state.lastExpressionChangeAt = now;
    }

    // ── message ──
    let message: string | null = null;
    let speak = false;
    const msg = companion.message?.trim() || null;
    const msgEligible =
      companion.shouldSpeak &&
      msg !== null &&
      confidence >= TIMING.lowConfidence &&
      !opts.activelyTyping && // don't interrupt mid-sentence
      msg !== this.state.lastMessageText &&
      now - this.state.lastMessageAt >= TIMING.messageCooldownMs;
    if (msgEligible && msg) {
      message = msg;
      speak = true;
      this.state.lastMessageAt = now;
      this.state.lastMessageText = msg;
    }

    // ── palette (already mode-gated server-side; re-validate hex client-side) ──
    let palette: PaletteOverride | undefined;
    const p = resp.palette;
    if (p) {
      const bg = normalizeHex(p.background);
      const paper = normalizeHex(p.paper);
      const accent = normalizeHex(p.accent);
      const soft = normalizeHex(p.highlight);
      if (bg && paper && accent) {
        palette = { bg, paper, accent, ...(soft ? { soft } : {}) };
      }
    }

    return {
      expression: finalExpression,
      message,
      speak,
      dominantMood: resp.dominantMood,
      currentMood: resp.currentMood,
      confidence,
      palette,
    };
  }
}
