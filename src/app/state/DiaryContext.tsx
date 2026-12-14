import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { DiaryEntry, NewEntryInput } from '../../domain/models/DiaryEntry';
import * as repo from '../../database/entryRepository';
import { loadSettings, saveSettings, DEFAULT_SETTINGS, type AppSettings } from '../../database/settingsStore';

interface DiaryContextValue {
  ready: boolean;
  entries: DiaryEntry[];          // all non-deleted saved entries, newest first
  drafts: DiaryEntry[];           // status='draft', not deleted
  trash: DiaryEntry[];            // soft-deleted
  settings: AppSettings;
  getEntry: (id: string) => DiaryEntry | undefined;
  createEntry: (input?: NewEntryInput) => Promise<DiaryEntry>;
  saveEntry: (entry: DiaryEntry) => Promise<DiaryEntry>;
  patchEntry: (id: string, patch: Partial<DiaryEntry>) => Promise<void>;
  softDelete: (id: string) => Promise<void>;
  restoreEntry: (id: string) => Promise<void>;
  purgeEntry: (id: string) => Promise<void>;
  toggleFavorite: (id: string) => Promise<void>;
  addTag: (id: string, tag: string) => Promise<void>;
  removeTag: (id: string, tag: string) => Promise<void>;
  updateSettings: (patch: Partial<AppSettings>) => Promise<void>;
  refresh: () => Promise<void>;
}

const DiaryContext = createContext<DiaryContextValue | null>(null);

export function DiaryProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [all, setAll] = useState<DiaryEntry[]>([]);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);

  const refresh = useCallback(async () => {
    try {
      const [list, s] = await Promise.all([repo.listEntries(), loadSettings()]);
      setAll(list);
      setSettings(s);
    } catch {
      // storage unavailable (e.g. test env) — app runs with empty state
      setAll([]);
      setSettings(DEFAULT_SETTINGS);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      // enforce the 30-day trash expiration policy on startup
      try { if (await repo.expireTrash() > 0) await repo.gcOrphanAttachments(); } catch { /* storage unavailable */ }
      await refresh();
      if (!cancelled) setReady(true);
    })();
    // re-check periodically while the app is open
    const iv = window.setInterval(() => {
      void repo.expireTrash().then(async (n) => {
        if (n > 0) { await repo.gcOrphanAttachments(); await refresh(); }
      }).catch(() => {});
    }, 30 * 60 * 1000);
    return () => { cancelled = true; window.clearInterval(iv); };
  }, [refresh]);

  const upsert = useCallback((saved: DiaryEntry) => {
    setAll((prev) => {
      const idx = prev.findIndex((e) => e.id === saved.id);
      const next = idx >= 0 ? prev.map((e) => (e.id === saved.id ? saved : e)) : [saved, ...prev];
      return next.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    });
  }, []);

  const value = useMemo<DiaryContextValue>(() => {
    const entries = all.filter((e) => !e.deletedAt && e.status === 'saved');
    const drafts = all.filter((e) => !e.deletedAt && e.status === 'draft');
    const trash = all.filter((e) => e.deletedAt);

    return {
      ready,
      entries,
      drafts,
      trash,
      settings,
      getEntry: (id) => all.find((e) => e.id === id),
      createEntry: async (input) => {
        const e = await repo.createEntry(input);
        upsert(e);
        return e;
      },
      saveEntry: async (entry) => {
        const saved = await repo.saveEntry(entry);
        upsert(saved);
        return saved;
      },
      patchEntry: async (id, patch) => {
        const e = all.find((x) => x.id === id);
        if (!e) return;
        const saved = await repo.saveEntry({ ...e, ...patch });
        upsert(saved);
      },
      softDelete: async (id) => {
        const e = all.find((x) => x.id === id);
        if (e) upsert({ ...e, deletedAt: new Date().toISOString() });
        await repo.softDelete(id);
      },
      restoreEntry: async (id) => {
        const e = all.find((x) => x.id === id);
        if (e) upsert({ ...e, deletedAt: null });
        await repo.restoreEntry(id);
      },
      purgeEntry: async (id) => {
        setAll((prev) => prev.filter((e) => e.id !== id));
        await repo.purgeEntry(id);
      },
      toggleFavorite: async (id) => {
        const e = all.find((x) => x.id === id);
        if (e) {
          const fav = !e.isFavorite;
          upsert({ ...e, isFavorite: fav });
          await repo.favoriteEntry(id, fav);
        }
      },
      addTag: async (id, tag) => {
        const e = all.find((x) => x.id === id);
        if (e && !e.tags.includes(tag.trim().toLowerCase())) {
          upsert({ ...e, tags: [...e.tags, tag.trim().toLowerCase()] });
          await repo.addTag(id, tag);
        }
      },
      removeTag: async (id, tag) => {
        const e = all.find((x) => x.id === id);
        if (e) {
          upsert({ ...e, tags: e.tags.filter((t) => t !== tag) });
          await repo.removeTag(id, tag);
        }
      },
      updateSettings: async (patch) => {
        const next = await saveSettings(patch);
        setSettings(next);
      },
      refresh,
    };
  }, [ready, all, settings, upsert, refresh]);

  return <DiaryContext.Provider value={value}>{children}</DiaryContext.Provider>;
}

export function useDiary(): DiaryContextValue {
  const ctx = useContext(DiaryContext);
  if (!ctx) throw new Error('useDiary must be used within DiaryProvider');
  return ctx;
}
