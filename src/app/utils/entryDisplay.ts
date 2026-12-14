import type { DiaryEntry } from '../../domain/models/DiaryEntry';
import type { EntryCardData } from '../../components/diary/EntryCard';

/** Display helpers that adapt stored DiaryEntry records for list UIs. */

export function localDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** 'Today' / 'Yesterday' / 'Dec 9' style label for a createdLocalDate. */
export function entryDateLabel(e: Pick<DiaryEntry, 'createdLocalDate'>): string {
  const today = localDateKey(new Date());
  if (e.createdLocalDate === today) return 'Today';
  const y = new Date();
  y.setDate(y.getDate() - 1);
  if (e.createdLocalDate === localDateKey(y)) return 'Yesterday';
  return new Date(`${e.createdLocalDate}T12:00:00`).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric',
  });
}

/** Short preview text derived from stored plainText (never HTML). */
export function entryPreview(e: Pick<DiaryEntry, 'plainText'>, max = 140): string {
  const t = e.plainText.replace(/\s+/g, ' ').trim();
  return t.length > max ? `${t.slice(0, max).trimEnd()}…` : t;
}

export function toCardData(e: DiaryEntry): EntryCardData {
  return {
    id: e.id,
    title: e.title || 'Untitled page',
    preview: entryPreview(e) || '—',
    dateLabel: entryDateLabel(e),
    moodLabel: e.moodLabel ?? undefined,
    templateId: e.templateId,
    favorite: e.isFavorite,
  };
}

/** Days remaining in the 30-day trash window (0 = expires today). */
export function trashDaysLeft(e: DiaryEntry): number {
  if (!e.deletedAt) return 0;
  const deleted = new Date(e.deletedAt).getTime();
  const expires = deleted + 30 * 86400000;
  return Math.max(0, Math.ceil((expires - Date.now()) / 86400000));
}

export function trashDeletedLabel(e: DiaryEntry): string {
  if (!e.deletedAt) return '';
  const days = Math.floor((Date.now() - new Date(e.deletedAt).getTime()) / 86400000);
  if (days <= 0) return 'Deleted today';
  if (days === 1) return 'Deleted yesterday';
  return `Deleted ${days} days ago`;
}
