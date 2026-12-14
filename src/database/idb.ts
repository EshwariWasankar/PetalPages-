/**
 * Minimal promise wrapper over IndexedDB — the browser-dev persistence
 * adapter. The repository layer sits above this so a SQLite adapter can
 * replace it for Capacitor without touching screens (spec §20).
 */

export interface IdbStoreSpec {
  name: string;
  keyPath: string;
  indexes?: Array<{ name: string; keyPath: string | string[]; options?: IDBIndexParameters }>;
}

function openDb(dbName: string, version: number, stores: IdbStoreSpec[]): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is not available in this environment'));
      return;
    }
    const req = indexedDB.open(dbName, version);
    req.onupgradeneeded = () => {
      const db = req.result;
      // additive migrations: create missing stores AND missing indexes on
      // existing stores. Data migrations are added as explicit versioned
      // steps alongside DB_VERSION bumps (see schema.ts).
      for (const s of stores) {
        if (!db.objectStoreNames.contains(s.name)) {
          const store = db.createObjectStore(s.name, { keyPath: s.keyPath });
          for (const idx of s.indexes ?? []) {
            store.createIndex(idx.name, idx.keyPath, idx.options ?? {});
          }
        } else {
          const os = req.transaction!.objectStore(s.name);
          for (const idx of s.indexes ?? []) {
            if (!os.indexNames.contains(idx.name)) {
              os.createIndex(idx.name, idx.keyPath, idx.options ?? {});
            }
          }
        }
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
    req.onblocked = () => reject(new Error('IndexedDB open blocked'));
  });
}

export class IdbDatabase {
  private dbPromise: Promise<IDBDatabase> | null = null;

  constructor(
    private dbName: string,
    private version: number,
    private stores: IdbStoreSpec[],
  ) {}

  private db(): Promise<IDBDatabase> {
    if (!this.dbPromise) this.dbPromise = openDb(this.dbName, this.version, this.stores);
    return this.dbPromise;
  }

  async get<T>(store: string, key: IDBValidKey): Promise<T | undefined> {
    const db = await this.db();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(store, 'readonly');
      const req = tx.objectStore(store).get(key);
      req.onsuccess = () => resolve(req.result as T | undefined);
      req.onerror = () => reject(req.error);
    });
  }

  async put<T>(store: string, value: T): Promise<void> {
    const db = await this.db();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(store, 'readwrite');
      tx.objectStore(store).put(value);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  }

  async delete(store: string, key: IDBValidKey): Promise<void> {
    const db = await this.db();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(store, 'readwrite');
      tx.objectStore(store).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  }

  async getAll<T>(store: string, indexName?: string, query?: IDBValidKey | IDBKeyRange): Promise<T[]> {
    const db = await this.db();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(store, 'readonly');
      const os = tx.objectStore(store);
      const target = indexName ? os.index(indexName) : os;
      const req = query !== undefined ? target.getAll(query) : target.getAll();
      req.onsuccess = () => resolve(req.result as T[]);
      req.onerror = () => reject(req.error);
    });
  }

  async getAllByIndex<T>(store: string, indexName: string, key: IDBValidKey): Promise<T[]> {
    return this.getAll<T>(store, indexName, key);
  }
}
