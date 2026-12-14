import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Heart, Pencil, Trash } from 'pixelarticons/react';
import { Mascot } from '../../components/mascot/Mascot';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { SheetDecor } from '../../components/templates/PaperDecor';

import { ScreenHeader } from '../../components/ui/primitives';
import { TemplateBackdrop, NotebookPaper, resolvePalette } from '../../components/templates/TemplateBackdrop';
import { templateById } from '../../domain/constants/templates';
import { writingFontById } from '../../domain/constants/fonts';
import { DEMO_ENTRIES } from '../fixtures/demoEntries';

/**
 * Read-only saved-entry view. Uses the entry's template palette and default
 * writing font so each page keeps its own visual identity (spec §38).
 * ⚠️ Body text is fixture preview data until real entries exist (Phase 2).
 */
export function EntryViewScreen() {
  const navigate = useNavigate();
  const { entryId } = useParams();
  const [favorite, setFavorite] = useState<boolean | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const entry = useMemo(() => DEMO_ENTRIES.find((e) => e.id === entryId), [entryId]);

  if (!entry) {
    return (
      <div className="pp-screen">
        <div className="relative z-10 mx-auto flex w-full max-w-md flex-1 flex-col px-4">
          <ScreenHeader eyebrow="Entry" title="Page not found" onBack={() => navigate(-1)} />
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <Mascot expression="sleepy" size="lg" hideBubble />
            <p className="mt-4 text-[15px] font-bold text-[var(--pp-ink)]">This page wandered off</p>
            <p className="mt-1 text-[13px] text-[var(--pp-ink-faint)]">It may be a demo page that isn't in this preview.</p>
          </div>
        </div>
      </div>
    );
  }

  const template = templateById(entry.templateId);
  const palette = resolvePalette(template);
  const font = writingFontById(template.defaultFont as Parameters<typeof writingFontById>[0]);
  const isFav = favorite ?? !!entry.favorite;

  return (
    <div className="pp-screen">
      <TemplateBackdrop templateId={entry.templateId} decor>
        <div className="relative z-10 mx-auto flex w-full max-w-md flex-1 flex-col px-4 pb-4">
          <ScreenHeader
            eyebrow={entry.dateLabel}
            title={entry.title}
            onBack={() => navigate(-1)}
            action={
              <button
                onClick={() => setFavorite(!isFav)}
                aria-label={isFav ? 'Remove favorite' : 'Favorite'}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--pp-line)] bg-[var(--pp-surface)]/90 text-[var(--pp-ink-soft)] shadow-[var(--pp-shadow-sm)]"
              >
                <Heart width={16} height={16} color={isFav ? 'var(--pp-petal-deep)' : 'var(--pp-ink-faint)'} fill={isFav ? 'var(--pp-petal)' : 'none'} />
              </button>
            }
          />

          {/* entry paper */}
          <NotebookPaper templateId={entry.templateId} lined texture surfaceClassName="flex-1 overflow-y-auto" className="flex min-h-0 flex-1 flex-col">
            <div className="px-5 py-5" style={{ fontFamily: font.cssFamily, color: palette.ink }}>
              <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: palette.accent }}>
                {template.name}
              </p>
              <h2 className="mb-4 text-[22px] font-bold leading-snug">{entry.title}</h2>
              <p className="whitespace-pre-wrap text-[16px] leading-[30px]">
                {entry.preview}
                {'\n\n'}
                {/* fixture note — replaced by real entry body in Phase 2 */}
                <span className="text-[13px] italic opacity-60">
                  (This is a preview page — your real entries will live here once saving is ready.)
                </span>
              </p>
            </div>
          </NotebookPaper>

          {/* meta + actions */}
          <div className="mt-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className="rounded-full px-3 py-1.5 text-[11.5px] font-bold"
                style={{ background: palette.soft, color: palette.ink }}
              >
                {entry.mood}
              </span>
              <span className="text-[12px] font-semibold text-[var(--pp-ink-faint)]">{entry.dateLabel}</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setConfirmDelete(true)}
                aria-label="Delete entry"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--pp-line)] bg-[var(--pp-surface)] text-[var(--pp-ink-soft)] shadow-[var(--pp-shadow-sm)] transition-transform active:scale-95"
              >
                <Trash width={16} height={16} />
              </button>
              <button
                onClick={() => navigate(`/write/${entry.id}`)}
                className="flex h-10 items-center gap-1.5 rounded-full bg-[var(--pp-petal)] px-4 text-[13px] font-bold text-[var(--pp-ink)] shadow-[var(--pp-shadow-petal)] transition-transform active:scale-95"
              >
                <Pencil width={14} height={14} /> Edit
              </button>
            </div>
          </div>
        </div>
      </TemplateBackdrop>

      <BottomSheet open={confirmDelete} onClose={() => setConfirmDelete(false)} title="Delete this page?" decor={<SheetDecor variant="entry" />}>
        <p className="px-1 pb-4 text-[13.5px] leading-relaxed text-[var(--pp-ink-soft)]">
          In the finished app, deleted pages rest in Trash for 30 days before
          being removed forever. For now this is only a preview.
        </p>
        <div className="flex gap-2 pb-2">
          <button
            onClick={() => setConfirmDelete(false)}
            className="flex-1 rounded-[var(--pp-radius-md)] border border-[var(--pp-line)] bg-[var(--pp-surface)] px-4 py-3 text-[14px] font-bold text-[var(--pp-ink)]"
          >
            Keep it
          </button>
          <button
            onClick={() => navigate('/archive')}
            className="flex-1 rounded-[var(--pp-radius-md)] bg-[#e58aa0] px-4 py-3 text-[14px] font-bold text-white"
          >
            Move to Trash
          </button>
        </div>
      </BottomSheet>
    </div>
  );
}
