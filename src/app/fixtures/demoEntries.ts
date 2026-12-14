/**
 * ⚠️ TEMPORARY PHASE-1 VISUAL FIXTURE — NOT PRODUCTION DATA.
 *
 * These sample entries exist ONLY so the redesigned Home/Archive visuals can be
 * reviewed before the real SQLite repository lands in Phase 2. They are never
 * persisted, never counted as diary functionality, and will be deleted once
 * the entries repository is wired up.
 */

import type { TemplateId } from '../../domain/constants/templates';

export interface DemoEntry {
  id: string;
  title: string;
  preview: string;
  dateLabel: string;
  createdLocalDate: string; // YYYY-MM-DD
  mood: string;             // display label only in Phase 1
  templateId: TemplateId;
  favorite?: boolean;
}

export const DEMO_ENTRIES: DemoEntry[] = [
  {
    id: 'demo-1',
    title: 'Golden hour walk',
    preview: 'The light was honey-colored and the whole street smelled like rain that never came...',
    dateLabel: 'Today',
    createdLocalDate: '2026-12-14',
    mood: 'content',
    templateId: 'sakura-notes',
    favorite: true,
  },
  {
    id: 'demo-2',
    title: 'Coffee and unfinished thoughts',
    preview: 'Sat by the window with a flat white. Kept circling the same worry...',
    dateLabel: 'Yesterday',
    createdLocalDate: '2026-12-13',
    mood: 'reflective',
    templateId: 'cozy-cafe',
  },
  {
    id: 'demo-3',
    title: 'Almost finished!',
    preview: 'Submitted the portfolio today after three weeks of late nights. My hands are still shaking...',
    dateLabel: 'Dec 11',
    createdLocalDate: '2026-12-11',
    mood: 'proud',
    templateId: 'cloud-journal',
  },
  {
    id: 'demo-4',
    title: 'Letters I never sent',
    preview: 'Wrote three pages to her and then folded them into the journal instead...',
    dateLabel: 'Dec 9',
    createdLocalDate: '2026-12-09',
    mood: 'tender',
    templateId: 'vintage-bloom',
  },
  {
    id: 'demo-5',
    title: 'Rainy Sunday',
    preview: 'Did absolutely nothing and it was perfect. Soup, a book, the cat asleep on my notes...',
    dateLabel: 'Dec 7',
    createdLocalDate: '2026-12-07',
    mood: 'calm',
    templateId: 'adaptive-diary',
  },
];

/** ⚠️ TEMPORARY fixture — demo trash items for the Trash screen preview. */
export interface DemoTrashItem extends DemoEntry {
  deletedLabel: string;
  daysLeft: number;
}

export const DEMO_TRASH: DemoTrashItem[] = [
  {
    id: 'trash-1',
    title: 'Rough draft — job worry',
    preview: 'Spilled everything out about the interview and then deleted the whole thing...',
    dateLabel: 'Dec 5',
    createdLocalDate: '2026-12-05',
    mood: 'anxious',
    templateId: 'cozy-cafe',
    deletedLabel: 'Deleted 3 days ago',
    daysLeft: 27,
  },
  {
    id: 'trash-2',
    title: 'Old grocery list',
    preview: 'Eggs, milk, that weird cheese. A whole entry for a grocery list, apparently.',
    dateLabel: 'Nov 30',
    createdLocalDate: '2026-11-30',
    mood: 'calm',
    templateId: 'adaptive-diary',
    deletedLabel: 'Deleted 12 days ago',
    daysLeft: 18,
  },
];
