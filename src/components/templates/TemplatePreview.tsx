import { TemplateBackdrop, type PaletteOverride } from './TemplateBackdrop';
import { templateById, type TemplateId } from '../../domain/constants/templates';

/**
 * Representative preview of a writing environment: renders the real
 * TemplateBackdrop (palette + decorations) at card scale so selection
 * cards show the actual themed page, not a flat color swatch.
 */
export function TemplatePreview({
  templateId,
  palette,
  className = '',
}: {
  templateId: TemplateId;
  palette?: PaletteOverride;
  className?: string;
}) {
  const template = templateById(templateId);
  return (
    <div
      className={`pointer-events-none relative overflow-hidden rounded-[var(--pp-radius-sm)] border border-[var(--pp-line)] ${className}`}
      style={{ height: 64 }}
      aria-hidden="true"
    >
      <TemplateBackdrop templateId={templateId} palette={palette} decor className="absolute inset-0" />
      {/* mini paper strip to suggest the writing page */}
      <div
        className="absolute left-1/2 top-1/2 h-8 w-3/5 -translate-x-1/2 -translate-y-1/2 rounded-[3px] shadow-sm"
        style={{ background: template.palette.paper, border: `1px solid ${template.palette.accent}55` }}
      />
    </div>
  );
}
