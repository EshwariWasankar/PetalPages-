import type { TemplateId } from '../constants/templates';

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
  contentRevision: number;
  /** Optional mood label captured at save time (keyword hint until Phase 5) */
  moodLabel: string | null;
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
  status?: EntryStatus;
}
