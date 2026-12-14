import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Heart, Pencil, Plus, Trash, X } from 'pixelarticons/react';
import { Mascot } from '../../components/mascot/Mascot';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { SheetDecor } from '../../components/templates/PaperDecor';

import { ScreenHeader } from '../../components/ui/primitives';
import { TemplateBackdrop, NotebookPaper } from '../../components/templates/TemplateBackdrop';
import { resolveEntryPalette } from '../../domain/palette/palettes';
import { writingFontById } from '../../domain/constants/fonts';
import { sanitizeEditorHtml } from '../../database/sanitize';
import { useDiary } from '../state/DiaryContext';
import { hydrateAttachments, hydrateStickers } from '../../database/hydrate';
import { audio } from '../../services/audio/AudioManager';

/**
 * Read-only saved-entry view. Uses the entry's own template palette, font,
 * and stored rich-text HTML (already sanitized at save time; sanitized again
 * on render). Opening an entry never triggers AI or changes its visual state.
 */
export function EntryViewScreen() {
  const navigate = useNavigate();
  const { entryId } = useParams();
  const diary = useDiary();
  const entry = entryId ? diary.getEntry(entryId) : undefined;

  const [confirmDelete, setConfirmDelete] = useState(false);
  const [tagsOpen, setTagsOpen] = useState(false);
  const [tagInput, setTagInput] = useState('');
  const bodyRef = useRef<HTMLDivElement>(null);

  const trashed = !!entry?.deletedAt;

  // hydrate photo attachments into blob URLs
  useEffect(() => {
    if (bodyRef.current) {
      void hydrateAttachments(bodyRef.current);
      hydrateStickers(bodyRef.current);
    }
  }, [entry?.id, entry?.contentRevision]);

  if (!diary.ready) {
    return <div className="pp-screen" />;
  }

  if (!entry || trashed) {
    return (
      <div className="pp-screen">
        <div className="relative z-10 mx-auto flex w-full max-w-md flex-1 flex-col px-4">
          <ScreenHeader eyebrow="Entry" title="Page not found" onBack={() => navigate(-1)} />
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <Mascot expression="sleepy" size="lg" hideBubble />
            <p className="mt-4 text-[15px] font-bold text-[var(--pp-ink)]">This page wandered off</p>
            <p className="mt-1 text-[13px] text-[var(--pp-ink-faint)]">
              {trashed ? 'This page is in Trash.' : "It doesn't exist or was permanently deleted."}
            </p>
            {trashed && (
              <button
                onClick={() => { void diary.restoreEntry(entry.id); navigate('/trash'); }}
                className="mt-4 rounded-full bg-[var(--pp-petal)] px-5 py-2.5 text-[13px] font-bold text-[var(--pp-ink)] shadow-[var(--pp-shadow-petal)]"
              >
                Restore from Trash
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  const resolved = resolveEntryPalette({
    templateId: entry.templateId,
    customColor: entry.customColor,
    adaptiveTemplateEnabled: entry.adaptiveTemplateEnabled,
    accentColor: entry.accentColor,
  });
  const template = resolved.template;
  const palette = resolved.palette;
  const font = writingFontById(entry.writingFont as Parameters<typeof writingFontById>[0]);
  const safeHtml = sanitizeEditorHtml(entry.contentHtml);
  const dateLabel = new Date(`${entry.createdLocalDate}T12:00:00`).toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
  });

  return (
    <div className="pp-screen">
      <TemplateBackdrop templateId={entry.templateId} palette={resolved.override} decor>
        <div className="relative z-10 mx-auto flex w-full max-w-md flex-1 flex-col px-4 pb-4">
          <ScreenHeader
            eyebrow={dateLabel}
            title={entry.title || 'Untitled page'}
            onBack={() => navigate(-1)}
            action={
              <button
                onClick={() => { audio.playSfx(entry.isFavorite ? 'star' : 'click'); void diary.toggleFavorite(entry.id); }}
                aria-label={entry.isFavorite ? 'Remove favorite' : 'Favorite'}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--pp-line)] bg-[var(--pp-surface)]/90 text-[var(--pp-ink-soft)] shadow-[var(--pp-shadow-sm)]"
              >
                <Heart width={16} height={16} color={entry.isFavorite ? 'var(--pp-petal-deep)' : 'var(--pp-ink-faint)'} fill={entry.isFavorite ? 'var(--pp-petal)' : 'none'} />
              </button>
            }
          />

          {/* entry paper */}
          <NotebookPaper templateId={entry.templateId} palette={resolved.override} paperStyle={entry.paperStyle ?? 'ruled'} texture={entry.paperTexture ?? true} surfaceClassName="flex-1 overflow-y-auto" className="flex min-h-0 flex-1 flex-col">
            <div className="px-5 py-5" style={{ fontFamily: font.cssFamily, color: palette.ink }}>
              <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: palette.accent }}>
                {template.name}{entry.status === 'draft' ? ' · draft' : ''}
              </p>
              {entry.title && <h2 className="mb-4 text-[22px] font-bold leading-snug">{entry.title}</h2>}
              <div
                ref={bodyRef}
                className="pp-entry-body whitespace-pre-wrap text-[16px] leading-[30px] [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_b]:font-bold [&_strong]:font-bold [&_i]:italic [&_em]:italic [&_u]:underline"
                style={{ fontSize: `${entry.writingFontSize}px` }}
                dangerouslySetInnerHTML={{ __html: safeHtml }}
              />
              {!safeHtml && (
                <p className="text-[14px] italic opacity-60">This page has no words yet.</p>
              )}
            </div>
          </NotebookPaper>

          {/* meta + actions */}
          <div className="mt-4 flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {entry.moodLabel && (
                <span
                  className="rounded-full px-3 py-1.5 text-[11.5px] font-bold"
                  style={{ background: palette.soft, color: palette.ink }}
                >
                  {entry.moodLabel}
                </span>
              )}
              {entry.tags.map((t) => (
                <button
                  key={t}
                  onClick={() => setTagsOpen(true)}
                  className="rounded-full border border-[var(--pp-line)] bg-[var(--pp-surface)]/90 px-2.5 py-1 text-[11px] font-bold text-[var(--pp-ink-soft)]"
                >
                  #{t}
                </button>
              ))}
              <button
                onClick={() => setTagsOpen(true)}
                aria-label="Edit tags"
                className="flex h-6 w-6 items-center justify-center rounded-full border border-dashed border-[var(--pp-line)] text-[var(--pp-ink-faint)]"
              >
                <Plus width={11} height={11} />
              </button>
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
          This page will rest in Trash for 30 days before being removed forever.
          You can restore it any time before then.
        </p>
        <div className="flex gap-2 pb-2">
          <button
            onClick={() => setConfirmDelete(false)}
            className="flex-1 rounded-[var(--pp-radius-md)] border border-[var(--pp-line)] bg-[var(--pp-surface)] px-4 py-3 text-[14px] font-bold text-[var(--pp-ink)]"
          >
            Keep it
          </button>
          <button
            onClick={() => { void diary.softDelete(entry.id); setConfirmDelete(false); navigate('/trash'); }}
            className="flex-1 rounded-[var(--pp-radius-md)] bg-[#e58aa0] px-4 py-3 text-[14px] font-bold text-white"
          >
            Move to Trash
          </button>
        </div>
      </BottomSheet>

      <BottomSheet open={tagsOpen} onClose={() => setTagsOpen(false)} title="Tags" decor={<SheetDecor variant="entry" />}>
        <div className="flex flex-wrap gap-2 pb-3">
          {entry.tags.map((t) => (
            <span key={t} className="flex items-center gap-1 rounded-full bg-[var(--pp-petal-soft)] px-3 py-1.5 text-[12px] font-bold text-[var(--pp-petal-deep)]">
              #{t}
              <button onClick={() => void diary.removeTag(entry.id, t)} aria-label={`Remove tag ${t}`}>
                <X width={11} height={11} />
              </button>
            </span>
          ))}
          {entry.tags.length === 0 && (
            <p className="text-[12.5px] text-[var(--pp-ink-faint)]">No tags yet — add one below.</p>
          )}
        </div>
        <div className="flex gap-2 pb-2">
          <input
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && tagInput.trim()) {
                void diary.addTag(entry.id, tagInput);
                setTagInput('');
              }
            }}
            placeholder="Add a tag…"
            className="min-w-0 flex-1 rounded-[var(--pp-radius-md)] border border-[var(--pp-line)] bg-[var(--pp-surface)] px-3.5 py-2.5 text-[14px] font-semibold text-[var(--pp-ink)] outline-none focus:border-[var(--pp-petal)]"
          />
          <button
            onClick={() => { if (tagInput.trim()) { void diary.addTag(entry.id, tagInput); setTagInput(''); } }}
            className="rounded-[var(--pp-radius-md)] bg-[var(--pp-petal)] px-4 text-[13px] font-bold text-[var(--pp-ink)]"
          >
            Add
          </button>
        </div>
      </BottomSheet>
    </div>
  );
}
