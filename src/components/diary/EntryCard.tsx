import { Heart } from 'pixelarticons/react';
import { Petal } from '../decorations/Decorations';
import { templateById, type TemplateId } from '../../domain/constants/templates';

/**
 * Diary entry card for Home/Archive lists.
 * Phase 1: renders from DemoEntry shape; will be rebound to the DiaryEntry
 * repository model in Phase 2 without visual changes.
 */
export interface EntryCardData {
  id: string;
  title: string;
  preview: string;
  dateLabel: string;
  moodLabel?: string;
  templateId: TemplateId;
  favorite?: boolean;
}

const MOOD_DOT: Record<string, string> = {
  content: '#e8b4c4', calm: '#b9c8dd', proud: '#d3a451', reflective: '#b7a8d0',
  tender: '#d8a7a0', happy: '#f0c987', excited: '#f2a7c3', sad: '#9fb4c8',
};

export function EntryCard({ entry, onClick }: { entry: EntryCardData; onClick?: () => void }) {
  const tpl = templateById(entry.templateId);
  const dot = MOOD_DOT[entry.moodLabel ?? ''] ?? tpl.palette.accent;

  return (
    <button
      onClick={onClick}
      className="group relative w-full overflow-hidden rounded-[var(--pp-radius-md)] border border-[var(--pp-line)] bg-[var(--pp-surface)] px-4 py-3.5 text-left shadow-[var(--pp-shadow-sm)] transition-all duration-[var(--pp-dur)] hover:-translate-y-0.5 hover:shadow-[var(--pp-shadow-md)]"
    >
      {/* template accent spine */}
      <span
        className="absolute inset-y-0 left-0 w-1"
        style={{ background: tpl.palette.accent }}
        aria-hidden="true"
      />
      <div className="flex items-start gap-3 pl-1.5">
        <span
          className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full"
          style={{ background: dot }}
          title={entry.moodLabel}
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="truncate text-[14.5px] font-bold text-[var(--pp-ink)]">
              {entry.title}
            </h3>
            <span className="shrink-0 text-[11px] font-semibold text-[var(--pp-ink-faint)]">
              {entry.dateLabel}
            </span>
          </div>
          <p className="mt-0.5 line-clamp-2 text-[13px] leading-relaxed text-[var(--pp-ink-soft)]">
            {entry.preview}
          </p>
          <div className="mt-2 flex items-center gap-2">
            <span
              className="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider"
              style={{ background: tpl.palette.soft, color: tpl.palette.ink }}
            >
              {tpl.name}
            </span>
            {entry.moodLabel && (
              <span className="text-[11px] font-semibold text-[var(--pp-ink-faint)]">
                {entry.moodLabel}
              </span>
            )}
          </div>
        </div>
        {entry.favorite && (
          <Heart width={16} height={16} className="mt-1 shrink-0" color="var(--pp-petal-deep)" fill="var(--pp-petal)" aria-label="Favorite" />
        )}
      </div>
      <Petal size={10} color={tpl.palette.accent} className="absolute bottom-2 right-3 opacity-40" />
    </button>
  );
}
