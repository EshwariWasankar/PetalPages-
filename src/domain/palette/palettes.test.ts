import { describe, expect, it } from 'vitest';
import {
  contrastRatio, isHexColor, normalizeHex, paletteFromBaseColor,
  resolveEntryPalette, validatePalette, writingMode, DEV_TEST_PALETTES,
} from './palettes';
import { templateById } from '../constants/templates';

describe('color validation', () => {
  it('accepts hex colors', () => {
    expect(isHexColor('#fff')).toBe(true);
    expect(isHexColor('#FFB5C5')).toBe(true);
    expect(isHexColor('red')).toBe(false);
    expect(isHexColor('#gg0000')).toBe(false);
  });
  it('normalizes shorthand hex', () => {
    expect(normalizeHex('#abc')).toBe('#aabbcc');
    expect(normalizeHex('#ABCDEF')).toBe('#abcdef');
    expect(normalizeHex('nope')).toBeNull();
  });
});

describe('paletteFromBaseColor', () => {
  it('derives a harmonious pastel palette', () => {
    const p = paletteFromBaseColor('#7fa8c9')!;
    expect(p).toBeTruthy();
    const v = validatePalette(p);
    expect(v.corrected ?? p).toBeTruthy();
    // surfaces stay light pastels
    for (const k of ['bg', 'paper', 'soft'] as const) {
      expect(validatePalette({ ...p, [k]: p[k] }).issues.length).toBe(0);
    }
  });
  it('rejects invalid colors', () => {
    expect(paletteFromBaseColor('not-a-color')).toBeNull();
  });
});

describe('validatePalette', () => {
  it('auto-lightens too-dark surfaces', () => {
    const dark = { bg: '#123456', paper: '#234567', soft: '#345678', accent: '#d3a451', ink: '#28252b' };
    const v = validatePalette(dark);
    expect(v.corrected).toBeTruthy();
    expect(v.corrected!.bg).not.toBe('#123456');
  });
  it('keeps ink contrast readable', () => {
    const bad = { bg: '#fff', paper: '#ffffff', soft: '#eee', accent: '#d3a451', ink: '#ffffff' };
    const v = validatePalette(bad);
    expect(contrastRatio(v.corrected!.ink, v.corrected!.paper)).toBeGreaterThanOrEqual(4.5);
  });
});

describe('writingMode', () => {
  it('maps configs to the four modes', () => {
    expect(writingMode('adaptive-diary', true)).toBe('adaptive');
    expect(writingMode('my-color', true, '#f00')).toBe('my-color');
    expect(writingMode('sakura-notes', false)).toBe('static');
    expect(writingMode('cozy-cafe', true)).toBe('adaptive-template');
  });
});

describe('resolveEntryPalette', () => {
  it('keeps template identity for static mode', () => {
    const r = resolveEntryPalette({ templateId: 'sakura-notes', adaptiveTemplateEnabled: false });
    expect(r.mode).toBe('static');
    expect(r.template.decor).toBe('petals');
    expect(r.palette.ink).toBe(templateById('sakura-notes').palette.ink);
  });
  it('derives full palette for my-color', () => {
    const r = resolveEntryPalette({ templateId: 'my-color', customColor: '#f7d9c4' });
    expect(r.mode).toBe('my-color');
    expect(r.override?.paper).toMatch(/^#/);
    expect(r.override?.accent).toMatch(/^#/);
  });
  it('applies only accent override for adaptive-template', () => {
    const r = resolveEntryPalette({
      templateId: 'cozy-cafe', adaptiveTemplateEnabled: true, accentColor: '#7fa8c9',
    });
    expect(r.mode).toBe('adaptive-template');
    expect(r.palette.accent).toBe('#7fa8c9');
    expect(r.palette.paper).toBe(templateById('cozy-cafe').palette.paper);
    expect(r.template.decor).toBe('cafe'); // artwork identity preserved
  });
  it('ignores invalid accent colors', () => {
    const r = resolveEntryPalette({ templateId: 'sakura-notes', accentColor: 'javascript:alert(1)' });
    expect(r.palette.accent).toBe(templateById('sakura-notes').palette.accent);
  });
  it('dev test palettes stay pastel-valid', () => {
    for (const p of Object.values(DEV_TEST_PALETTES)) {
      const merged = { ...templateById('cozy-cafe').palette, ...p };
      const v = validatePalette(merged);
      expect(v.corrected ?? merged).toBeTruthy();
    }
  });
});
