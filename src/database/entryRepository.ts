import { IdbDatabase } from './idb';
import { DB_NAME, DB_VERSION, STORE_SPECS, STORES } from './schema';
import { sanitizeEditorHtml, htmlToPlainText } from './sanitize';
import type { DiaryEntry, Attachment, NewEntryInput } from '../domain/models/DiaryEntry';
import { templateById } from '../domain/constants/templates';
import { writingFontById } from '../domain/constants/fonts';
import { normalizeHex, type PaperStyle } from '../domain/palette/palettes';

const PAPER_STYLES: PaperStyle[] = ['ruled', 'grid', 'dotted', 'blank'];

/** Fill Phase-3 personalization defaults for records written before they existed. */
function normalizeEntry(e: DiaryEntry): DiaryEntry {
  return {
    ...e,
    paperStyle: PAPER_STYLES.includes(e.paperStyle) ? e.paperStyle : 'ruled',
    paperTexture: e.paperTexture ?? true,
    accentColor: e.accentColor ? normalizeHex(e.accentColor) : null,
    presetId: e.presetId ?? null,
    dominantMood: e.dominantMood ?? null,
    aiPalette: e.aiPalette ?? null,
  };
}

/**
 * Entry repository — the single data-access layer for diary entries.
 * All writes sanitize content and maintain timestamps/revisions.
 */

const db = new IdbDatabase(DB_NAME, DB_VERSION, STORE_SPECS);

export function uuid(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

function localDateKey(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function nowIso(): string {
  return new Date().toISOString();
}

/** Create a new draft/saved entry shell. */
export async function createEntry(input: NewEntryInput = {}): Promise<DiaryEntry> {
  const template = templateById(input.templateId ?? 'adaptive-diary');
  const fontId = (input.writingFont ?? template.defaultFont) as Parameters<typeof writingFontById>[0];
  const font = writingFontById(fontId);
  const ts = nowIso();
  const entry: DiaryEntry = {
    id: uuid(),
    title: input.title ?? '',
    contentHtml: sanitizeEditorHtml(input.contentHtml ?? ''),
    plainText: htmlToPlainText(input.contentHtml ?? ''),
    createdAt: ts,
    updatedAt: ts,
    createdLocalDate: localDateKey(),
    creationTimezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC',
    status: input.status ?? 'draft',
    deletedAt: null,
    isFavorite: false,
    tags: [],
    templateId: template.id,
    customColor: input.customColor ?? null,
    adaptiveTemplateEnabled: input.adaptiveTemplateEnabled ?? template.allowsAdaptivePalette,
    writingFont: font.id,
    writingFontSize: input.writingFontSize ?? 17,
    soundscapeId: input.soundscapeId ?? null,
    paperStyle: input.paperStyle ?? 'ruled',
    paperTexture: input.paperTexture ?? true,
    accentColor: input.accentColor ? normalizeHex(input.accentColor) : null,
    presetId: input.presetId ?? null,
    contentRevision: 0,
    moodLabel: null,
  };
  entry.plainText = htmlToPlainText(entry.contentHtml);
  await db.put(STORES.entries, entry);
  return entry;
}

/** Upsert an entry — sanitizes content, bumps updatedAt/revision when stored content changed. */
export async function saveEntry(entry: DiaryEntry): Promise<DiaryEntry> {
  const cleanHtml = sanitizeEditorHtml(entry.contentHtml);
  const cleanText = htmlToPlainText(cleanHtml);
  const prev = await db.get<DiaryEntry>(STORES.entries, entry.id);
  const contentChanged = !prev
    || cleanHtml !== prev.contentHtml
    || cleanText !== prev.plainText
    || entry.title !== prev.title
    || entry.isFavorite !== prev.isFavorite
    || entry.tags.join(',') !== prev.tags.join(',')
    || entry.deletedAt !== prev.deletedAt;
  const next: DiaryEntry = {
    ...entry,
    title: entry.title.slice(0, 200),
    contentHtml: cleanHtml,
    plainText: cleanText,
    contentRevision: (prev?.contentRevision ?? entry.contentRevision) + (contentChanged ? 1 : 0),
    updatedAt: contentChanged ? nowIso() : (prev?.updatedAt ?? entry.updatedAt),
  };
  const stored = normalizeEntry(next);
  await db.put(STORES.entries, stored);
  return stored;
}

export async function getEntry(id: string): Promise<DiaryEntry | undefined> {
  const e = await db.get<DiaryEntry>(STORES.entries, id);
  return e ? normalizeEntry(e) : undefined;
}

export async function listEntries(): Promise<DiaryEntry[]> {
  const all = await db.getAll<DiaryEntry>(STORES.entries);
  return all.map(normalizeEntry).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function listVisibleEntries(): Promise<DiaryEntry[]> {
  const all = await listEntries();
  return all.filter((e) => !e.deletedAt && e.status === 'saved');
}

export async function listDrafts(): Promise<DiaryEntry[]> {
  const all = await listEntries();
  return all.filter((e) => !e.deletedAt && e.status === 'draft');
}

export async function listTrash(): Promise<DiaryEntry[]> {
  const all = await listEntries();
  return all
    .filter((e) => e.deletedAt)
    .sort((a, b) => (b.deletedAt ?? '').localeCompare(a.deletedAt ?? ''));
}

export async function softDelete(id: string): Promise<void> {
  const e = await getEntry(id);
  if (!e) return;
  await saveEntry({ ...e, deletedAt: nowIso() });
}

export async function restoreEntry(id: string): Promise<void> {
  const e = await getEntry(id);
  if (!e) return;
  await saveEntry({ ...e, deletedAt: null });
}

export const TRASH_RETENTION_MS = 30 * 24 * 60 * 60 * 1000;

/** Permanently remove entries whose trash time exceeded the retention window. */
export async function expireTrash(now: number = Date.now()): Promise<number> {
  const cutoff = new Date(now - TRASH_RETENTION_MS).toISOString();
  const trash = await listTrash();
  let removed = 0;
  for (const e of trash) {
    if (e.deletedAt && e.deletedAt < cutoff) {
      await purgeEntry(e.id);
      removed++;
    }
  }
  return removed;
}

export async function purgeEntry(id: string): Promise<void> {
  const e = await getEntry(id);
  if (e) {
    // clean up attachments belonging to this entry
    const atts = await db.getAllByIndex<Attachment>(STORES.attachments, 'byEntry', id);
    for (const a of atts) await db.delete(STORES.attachments, a.id);
  }
  await db.delete(STORES.entries, id);
}

export async function favoriteEntry(id: string, fav: boolean): Promise<void> {
  const e = await getEntry(id);
  if (e) await saveEntry({ ...e, isFavorite: fav });
}

export async function addTag(id: string, tag: string): Promise<void> {
  const e = await getEntry(id);
  if (!e) return;
  const t = tag.trim().toLowerCase().slice(0, 30);
  if (!t || e.tags.includes(t)) return;
  await saveEntry({ ...e, tags: [...e.tags, t] });
}

export async function removeTag(id: string, tag: string): Promise<void> {
  const e = await getEntry(id);
  if (!e) return;
  await saveEntry({ ...e, tags: e.tags.filter((t) => t !== tag) });
}

/* ---------- attachments ---------- */

export async function saveAttachment(entryId: string, blob: Blob, fileName: string): Promise<Attachment> {
  const att: Attachment = {
    id: `att-${uuid()}`,
    entryId,
    kind: 'photo',
    mime: blob.type || 'image/jpeg',
    fileName,
    createdAt: nowIso(),
    blob,
  };
  await db.put(STORES.attachments, att);
  return att;
}

export async function getAttachment(id: string): Promise<Attachment | undefined> {
  return db.get<Attachment>(STORES.attachments, id);
}

export async function listAttachmentsForEntry(entryId: string): Promise<Attachment[]> {
  return db.getAllByIndex<Attachment>(STORES.attachments, 'byEntry', entryId);
}

/** Remove attachments no longer referenced by any entry's content. */
export async function gcOrphanAttachments(): Promise<number> {
  const all = await db.getAll<Attachment>(STORES.attachments);
  const entries = await listEntries();
  const used = new Set<string>();
  const { attachmentIdsIn } = await import('./sanitize');
  for (const e of entries) for (const id of attachmentIdsIn(e.contentHtml)) used.add(id);
  let removed = 0;
  for (const a of all) {
    if (!used.has(a.id)) {
      await db.delete(STORES.attachments, a.id);
      removed++;
    }
  }
  return removed;
}

export { localDateKey };
