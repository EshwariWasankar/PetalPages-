import type { TemplateId, TemplatePalette, WritingTemplate } from '../constants/templates';
import { templateById } from '../constants/templates';

/** Partial palette override — merged over a template's permanent palette. */
export interface PaletteOverride {
  bg?: string;
  paper?: string;
  accent?: string;
  ink?: string;
  soft?: string;
}

/**
 * Palette architecture (PRODUCT_SPEC §36–38).
 *
 * - A WritingTemplate keeps its permanent visual identity (decor set, ink,
 *   layout). Only palette *properties* may be customized or adapted.
 * - All colors are validated hex; derived palettes are forced into the
 *   approved pastel range so readability and the cozy stationery identity
 *   are preserved.
 * - Phase 5 will feed real LLM palette decisions into the same pipeline;
 *   nothing here pretends to be emotional analysis.
 */

export type WritingMode = 'adaptive' | 'my-color' | 'static' | 'adaptive-template';
export type PaperStyle = 'ruled' | 'grid' | 'dotted' | 'blank';

export interface EntryPaletteConfig {
  templateId: TemplateId;
  customColor?: string | null;
  adaptiveTemplateEnabled?: boolean;
  /** Optional user/preset accent override (validated hex). */
  accentColor?: string | null;
}

export interface ResolvedPalette {
  template: WritingTemplate;
  palette: TemplatePalette;
  mode: WritingMode;
  /** CSS override object for TemplateBackdrop/NotebookPaper. */
  override?: PaletteOverride;
}

/* ---------------- color math ---------------- */

export function isHexColor(v: unknown): v is string {
  return typeof v === 'string' && /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(v);
}

export function normalizeHex(v: string): string | null {
  if (!isHexColor(v)) return null;
  let h = v.toLowerCase();
  if (h.length === 4) h = '#' + [...h.slice(1)].map((c) => c + c).join('');
  return h;
}

function hexToHsl(hex: string): [number, number, number] {
  const h = normalizeHex(hex);
  if (!h) return [0, 0, 0];
  const r = parseInt(h.slice(1, 3), 16) / 255;
  const g = parseInt(h.slice(3, 5), 16) / 255;
  const b = parseInt(h.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let s = 0, hue = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) hue = ((g - b) / d + (g < b ? 6 : 0)) * 60;
    else if (max === g) hue = ((b - r) / d + 2) * 60;
    else hue = ((r - g) / d + 4) * 60;
  }
  return [hue, s, l];
}

function hslToHex(h: number, s: number, l: number): string {
  s = Math.min(1, Math.max(0, s));
  l = Math.min(1, Math.max(0, l));
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0, g = 0, b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  const to = (v: number) => Math.round((v + m) * 255).toString(16).padStart(2, '0');
  return `#${to(r)}${to(g)}${to(b)}`;
}

/** WCAG relative luminance. */
export function luminance(hex: string): number {
  const h = normalizeHex(hex) ?? '#000000';
  const chan = (i: number) => {
    const v = parseInt(h.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * chan(1) + 0.7152 * chan(3) + 0.0722 * chan(5);
}

export function contrastRatio(a: string, b: string): number {
  const [l1, l2] = [luminance(a), luminance(b)];
  const [hi, lo] = l1 > l2 ? [l1, l2] : [l2, l1];
  return (hi + 0.05) / (lo + 0.05);
}

/* ---------------- validation ---------------- */

export interface PaletteValidation {
  ok: boolean;
  /** human-readable issues (empty when ok) */
  issues: string[];
  /** auto-corrected palette when issues were fixable */
  corrected?: TemplatePalette;
}

const PASTEL_MIN_LIGHTNESS = 0.72; // surfaces must stay light for readability

/**
 * Validate a full palette. Surfaces that are too dark are auto-lightened
 * into the pastel range; ink must keep ≥ 4.5:1 contrast on paper.
 */
export function validatePalette(p: TemplatePalette): PaletteValidation {
  const issues: string[] = [];
  const out: TemplatePalette = { ...p };

  for (const key of ['bg', 'paper', 'soft', 'accent', 'ink'] as const) {
    const v: string = out[key];
    if (!/^#[0-9a-fA-F]{3}$|^#[0-9a-fA-F]{6}$/.test(v) && !v.startsWith('var(')) {
      issues.push(`${key} is not a valid color`);
    }
  }
  if (issues.length) return { ok: false, issues };

  // surfaces must remain light pastels (or CSS vars handled by themes)
  for (const key of ['bg', 'paper', 'soft'] as const) {
    const v = out[key];
    if (v.startsWith('var(')) continue;
    const [, , l] = hexToHsl(v);
    if (l < PASTEL_MIN_LIGHTNESS) {
      issues.push(`${key} too dark for pastel stationery (${v})`);
      const [h, s] = hexToHsl(v);
      out[key] = hslToHex(h, s * 0.55, Math.max(l, PASTEL_MIN_LIGHTNESS));
    }
  }
  // ink contrast on paper
  if (!out.paper.startsWith('var(') && !out.ink.startsWith('var(')) {
    const ratio = contrastRatio(out.ink, out.paper);
    if (ratio < 4.5) {
      issues.push(`ink/paper contrast ${ratio.toFixed(2)} below 4.5`);
      out.ink = '#28252b'; // approved soft ink — always readable on light paper
    }
  }
  return { ok: issues.length === 0, issues, corrected: issues.length ? out : undefined };
}

/* ---------------- My Color harmony ---------------- */

/**
 * Derive a coordinated pastel writing environment around a user-chosen base
 * color. The base becomes the accent; surfaces are gentle tints of the same
 * hue. Fixed soft ink keeps text readable.
 */
export function paletteFromBaseColor(base: string): TemplatePalette | null {
  const hex = normalizeHex(base);
  if (!hex) return null;
  const [h, s] = hexToHsl(hex);
  const sat = Math.min(0.65, Math.max(0.18, s));
  return {
    bg: hslToHex(h, sat * 0.45, 0.93),
    paper: hslToHex(h, sat * 0.4, 0.965),
    accent: hslToHex(h, sat, Math.min(0.62, Math.max(0.38, hexToHsl(hex)[2]))),
    ink: '#28252b',
    soft: hslToHex(h, sat * 0.5, 0.89),
  };
}

/* ---------------- mode resolution ---------------- */

export function writingMode(
  templateId: TemplateId,
  adaptiveTemplateEnabled: boolean,
  _customColor?: string | null,
): WritingMode {
  if (templateId === 'adaptive-diary') return 'adaptive';
  if (templateId === 'my-color') return 'my-color';
  return adaptiveTemplateEnabled ? 'adaptive-template' : 'static';
}

/**
 * Resolve the effective palette for an entry/environment config.
 * `extraOverride` is the Phase-5 hook: the adaptive engine will pass
 * mood-derived palette overrides here; until then it stays undefined.
 */
export function resolveEntryPalette(
  cfg: EntryPaletteConfig,
  extraOverride?: PaletteOverride,
): ResolvedPalette {
  const template = templateById(cfg.templateId);
  const mode = writingMode(cfg.templateId, !!cfg.adaptiveTemplateEnabled, cfg.customColor);
  const validation = { ok: true, issues: [] as string[] };
  void validation;

  if (mode === 'my-color') {
    const derived = cfg.customColor ? paletteFromBaseColor(cfg.customColor) : null;
    if (derived) {
      const v = validatePalette(derived);
      return {
        template,
        palette: v.corrected ?? derived,
        mode,
        override: { ...derived, ...(v.corrected ?? {}) },
      };
    }
  }

  // themed templates keep their permanent identity; only accent/paper-tint
  // properties may be overridden by user choice or (Phase 5) adaptation
  const override: PaletteOverride = { ...(extraOverride ?? {}) };
  const accent = normalizeHex(cfg.accentColor ?? '');
  if (accent && template.allowsAdaptivePalette) override.accent = accent;
  if (cfg.customColor && mode === 'adaptive-template') {
    // adaptive-template may receive a validated mood palette here (Phase 5);
    // for now only an explicit accent override applies.
  }

  return { template, palette: { ...template.palette, ...override }, mode, override };
}

/* ---------------- development test palettes ---------------- */

/**
 * DEV-ONLY palettes for exercising the adaptive pipeline before Phase 5.
 * These are NOT emotional analysis — they exist so testers can preview how
 * adaptive-template mode will shift paper/accent properties while the
 * template's decorations stay fixed.
 */
export const DEV_TEST_PALETTES: Record<string, PaletteOverride> = {
  'dev-calm': { bg: '#eef3f8', paper: '#f7f4ee', accent: '#8fa8c8', soft: '#e2ecf5' },
  'dev-warm': { bg: '#f9ecd9', paper: '#fdf3e7', accent: '#d3a451', soft: '#f7e6cf' },
  'dev-floral': { bg: '#fbe9ef', paper: '#fdf1f5', accent: '#d98aa8', soft: '#f6dfe8' },
};
