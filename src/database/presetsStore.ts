import { IdbDatabase } from './idb';
import { DB_NAME, DB_VERSION, STORE_SPECS, STORES } from './schema';
import type { TemplateId } from '../domain/constants/templates';
import type { PaperStyle } from '../domain/palette/palettes';
import { normalizeHex } from '../domain/palette/palettes';
import { uuid } from './entryRepository';

/**
 * Custom template presets (PRODUCT_SPEC §39) — locally persisted named
 * writing-environment configurations. Entries created from a preset keep
 * their own snapshot of these fields, so editing/deleting a preset never
 * mutates previously saved entries.
 */

const db = new IdbDatabase(DB_NAME, DB_VERSION, STORE_SPECS);
const KEY = 'presets';

export interface TemplatePreset {
  id: string;
  name: string;
  templateId: TemplateId;
  customColor: string | null;
  adaptiveTemplateEnabled: boolean;
  accentColor: string | null;
  writingFont: string;
  writingFontSize: number;
  soundscapeId: string | null;
  paperStyle: PaperStyle;
  paperTexture: boolean;
  createdAt: string;
  updatedAt: string;
}

export type PresetInput = Omit<TemplatePreset, 'id' | 'createdAt' | 'updatedAt'>;

async function readAll(): Promise<TemplatePreset[]> {
  const rec = await db.get<{ key: string; value: TemplatePreset[] }>(STORES.settings, KEY);
  return Array.isArray(rec?.value) ? rec.value : [];
}

async function writeAll(list: TemplatePreset[]): Promise<void> {
  await db.put(STORES.settings, { key: KEY, value: list });
}

export async function listPresets(): Promise<TemplatePreset[]> {
  return (await readAll()).sort((a, b) => a.name.localeCompare(b.name));
}

export async function savePreset(input: PresetInput, existingId?: string): Promise<TemplatePreset> {
  const list = await readAll();
  const now = new Date().toISOString();
  const idx = existingId ? list.findIndex((p) => p.id === existingId) : -1;
  const preset: TemplatePreset = {
    ...input,
    customColor: input.customColor ? normalizeHex(input.customColor) : null,
    accentColor: input.accentColor ? normalizeHex(input.accentColor) : null,
    id: idx >= 0 ? list[idx].id : uuid(),
    createdAt: idx >= 0 ? list[idx].createdAt : now,
    updatedAt: now,
  };
  if (idx >= 0) list[idx] = preset;
  else list.push(preset);
  await writeAll(list);
  return preset;
}

export async function deletePreset(id: string): Promise<void> {
  await writeAll((await readAll()).filter((p) => p.id !== id));
}
