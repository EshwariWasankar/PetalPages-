import type { IdbStoreSpec } from './idb';

/** PetalPages local database — schema v1 (IndexedDB dev adapter).
 *  A SQLite adapter implementing the same repository interface replaces
 *  this in the Capacitor phase without touching screens. */

export const DB_NAME = 'petalpages';
export const DB_VERSION = 1;

export const STORES = {
  entries: 'entries',
  attachments: 'attachments',
  settings: 'settings',
} as const;

export const STORE_SPECS: IdbStoreSpec[] = [
  {
    name: STORES.entries,
    keyPath: 'id',
    indexes: [
      { name: 'byCreatedLocalDate', keyPath: 'createdLocalDate' },
      { name: 'byStatus', keyPath: 'status' },
      { name: 'byDeletedAt', keyPath: 'deletedAt' },
      { name: 'byUpdatedAt', keyPath: 'updatedAt' },
    ],
  },
  {
    name: STORES.attachments,
    keyPath: 'id',
    indexes: [
      { name: 'byEntry', keyPath: 'entryId' },
    ],
  },
  { name: STORES.settings, keyPath: 'key' },
];
