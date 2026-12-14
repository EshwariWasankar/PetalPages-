import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Reload, Trash } from 'pixelarticons/react';
import { Mascot } from '../../components/mascot/Mascot';
import { PxWastebasket, PxPaperclip } from '../../components/templates/pixel';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { SheetDecor } from '../../components/templates/PaperDecor';

import { ScreenHeader } from '../../components/ui/primitives';
import { useDiary } from '../state/DiaryContext';
import { entryPreview, trashDaysLeft, trashDeletedLabel } from '../utils/entryDisplay';
import type { DiaryEntry } from '../../domain/models/DiaryEntry';

/**
 * Trash — soft-deleted pages with restore / delete-forever.
 * Entries rest here for 30 days (spec retention window) before they
 * can be permanently removed.
 */
export function TrashScreen() {
  const navigate = useNavigate();
  const diary = useDiary();
  const [pendingForever, setPendingForever] = useState<DiaryEntry | null>(null);
  const [restored, setRestored] = useState<string | null>(null);

  const restore = (item: DiaryEntry) => {
    void diary.restoreEntry(item.id);
    setRestored(item.title || 'Untitled page');
    window.setTimeout(() => setRestored(null), 2500);
  };

  const deleteForever = () => {
    if (!pendingForever) return;
    void diary.purgeEntry(pendingForever.id);
    setPendingForever(null);
  };

  const items = diary.trash;

  return (
    <div className="pp-screen">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'linear-gradient(180deg, #f6f0fa 0%, var(--pp-cream) 45%)' }}
      />
      <div className="relative z-10 mx-auto flex w-full max-w-md flex-1 flex-col px-4 pb-6">
        <ScreenHeader eyebrow="Library" title="Trash" onBack={() => navigate(-1)} />

        {restored && (
          <div className="mb-3 rounded-[var(--pp-radius-md)] border border-[var(--pp-line)] bg-[var(--pp-surface)] px-4 py-3 text-[13px] font-bold text-[var(--pp-ink)] shadow-[var(--pp-shadow-sm)]">
            “{restored}” restored to your archive.
          </div>
        )}

        <div className="pointer-events-none absolute right-3 top-[118px] opacity-50"><PxPaperclip px={1.8} style={{ transform: 'rotate(-30deg)' }} /></div>
        <p className="mb-4 px-1 text-[12.5px] leading-relaxed text-[var(--pp-ink-faint)]">
          Deleted pages stay here for 30 days — restore them anytime, or
          remove them forever.
        </p>

        <div className="flex-1 space-y-2.5 overflow-y-auto pb-2">
          {items.length === 0 ? (
            <div className="flex flex-col items-center rounded-[var(--pp-radius-lg)] border border-dashed border-[var(--pp-line-strong)] bg-[var(--pp-surface)]/70 px-6 py-14 text-center">
              <div className="flex items-end gap-2">
                <PxWastebasket px={2.6} />
                <Mascot expression="sleepy" size="md" hideBubble />
              </div>
              <p className="mt-3 text-[15px] font-bold text-[var(--pp-ink)]">Trash is empty</p>
              <p className="mt-1 text-[13px] text-[var(--pp-ink-faint)]">Deleted pages will rest here for 30 days.</p>
            </div>
          ) : (
            items.map((item) => {
              const daysLeft = trashDaysLeft(item);
              return (
                <div
                  key={item.id}
                  className="rounded-[var(--pp-radius-md)] border border-[var(--pp-line)] bg-[var(--pp-surface)] px-4 py-3.5 shadow-[var(--pp-shadow-sm)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="truncate text-[14.5px] font-bold text-[var(--pp-ink)]">{item.title || 'Untitled page'}</h3>
                      <p className="mt-0.5 line-clamp-1 text-[13px] text-[var(--pp-ink-soft)]">{entryPreview(item, 90) || '—'}</p>
                      <p className="mt-1.5 text-[11.5px] font-semibold text-[var(--pp-ink-faint)]">
                        {trashDeletedLabel(item)} · {daysLeft} day{daysLeft === 1 ? '' : 's'} left
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={() => restore(item)}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-[var(--pp-radius-sm)] bg-[var(--pp-petal-soft)] px-3 py-2 text-[12.5px] font-bold text-[var(--pp-petal-deep)] transition-transform active:scale-95"
                    >
                      <Reload width={14} height={14} /> Restore
                    </button>
                    <button
                      onClick={() => setPendingForever(item)}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-[var(--pp-radius-sm)] border border-[var(--pp-line)] px-3 py-2 text-[12.5px] font-bold text-[#b0493e] transition-transform active:scale-95"
                    >
                      <Trash width={14} height={14} /> Delete forever
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      <BottomSheet open={!!pendingForever} onClose={() => setPendingForever(null)} title="Delete forever?" decor={<SheetDecor variant="trash" />}>
        <p className="px-1 pb-4 text-[13.5px] leading-relaxed text-[var(--pp-ink-soft)]">
          “{pendingForever?.title || 'Untitled page'}” will be permanently removed. This cannot
          be undone — even after the 30-day window.
        </p>
        <div className="flex gap-2 pb-2">
          <button
            onClick={() => setPendingForever(null)}
            className="flex-1 rounded-[var(--pp-radius-md)] border border-[var(--pp-line)] bg-[var(--pp-surface)] px-4 py-3 text-[14px] font-bold text-[var(--pp-ink)]"
          >
            Cancel
          </button>
          <button
            onClick={deleteForever}
            className="flex-1 rounded-[var(--pp-radius-md)] bg-[#b0493e] px-4 py-3 text-[14px] font-bold text-white"
          >
            Delete forever
          </button>
        </div>
      </BottomSheet>
    </div>
  );
}
