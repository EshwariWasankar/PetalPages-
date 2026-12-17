import type { TemplateId } from '../constants/templates';
import type { PaletteOverride, PaperStyle } from '../palette/palettes';

/** Diary domain models — spec §21. */

export type EntryStatus = 'draft' | 'saved';

export interface DiaryEntry {
  /** UUID — immutable identifier */
  id: string;
  title: string;
  /** Sanitized rich-text HTML (allowlisted tags only — never raw paste) */
  contentHtml: string;
  /** Derived searchable plain text */
  plainText: string;
  /** ISO-8601 UTC — immutable creation timestamp */
  createdAt: string;
  /** ISO-8601 UTC — bumped on every meaningful save */
  updatedAt: string;
  /** Local calendar date 'YYYY-MM-DD' at creation — never moves with timezone */
  createdLocalDate: string;
  creationTimezone: string;
  status: EntryStatus;
  deletedAt: string | null;
  isFavorite: boolean;
  tags: string[];
  templateId: TemplateId;
  customColor: string | null;
  adaptiveTemplateEnabled: boolean;
  writingFont: string;
  writingFontSize: number;
  soundscapeId: string | null;
  /** Paper line style (Phase 3 personalization) */
  paperStyle: PaperStyle;
  /** Paper grain texture overlay */
  paperTexture: boolean;
  /** Optional validated accent override for the template palette */
  accentColor: string | null;
  /** Custom preset this entry was created from (snapshot fields are kept;
   *  later preset edits never mutate saved entries) */
  presetId: string | null;
  contentRevision: number;
  /** Optional mood label captured at save time (companion expression) */
  moodLabel: string | null;
  /** Phase 5: final accepted dominant emotion category from LLM analysis */
  dominantMood?: string | null;
  /** Phase 5: saved AI-adapted palette snapshot (validated pastel override).
   *  Frozen at save time — later analysis never mutates a saved entry. */
  aiPalette?: PaletteOverride | null;
}

export interface Attachment {
  id: string;
  entryId: string;
  kind: 'photo';
  mime: string;
  fileName: string;
  createdAt: string;
  /** Image blob stored alongside metadata in the attachments store */
  blob: Blob;
}

export interface NewEntryInput {
  title?: string;
  contentHtml?: string;
  plainText?: string;
  templateId?: TemplateId;
  customColor?: string | null;
  adaptiveTemplateEnabled?: boolean;
  writingFont?: string;
  writingFontSize?: number;
  soundscapeId?: string | null;
  paperStyle?: PaperStyle;
  paperTexture?: boolean;
  accentColor?: string | null;
  presetId?: string | null;
  status?: EntryStatus;
}
