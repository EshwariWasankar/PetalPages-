import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router';
import {
  ArrowLeft, Bold, Check, Italic, List, ListOrdered, Underline,
  Redo2, Undo2, Type, Music, Palette,
} from 'lucide-react';
import { Mascot } from '../../components/mascot/Mascot';
import { TemplateBackdrop, NotebookPaper, resolvePalette, type PaletteOverride } from '../../components/templates/TemplateBackdrop';
import { TemplatePreview } from '../../components/templates/TemplatePreview';
import { BottomSheet, SheetOption } from '../../components/ui/BottomSheet';
import { SheetDecor } from '../../components/templates/PaperDecor';

import { DecoLabel, PetalButton } from '../../components/ui/PetalButton';
import { WRITING_FONTS, writingFontById, type WritingFontId } from '../../domain/constants/fonts';
import { SOUNDSCAPES, soundscapeById } from '../../domain/constants/soundscapes';
import { MY_COLOR_SWATCHES, TEMPLATE_LIST, templateById, type TemplateId } from '../../domain/constants/templates';
import type { MascotExpression } from '../../domain/constants/emotions';

/** State passed from the /new preparation screen. */
export interface WritingInitState {
  templateId?: TemplateId;
  fontId?: WritingFontId;
  soundscapeId?: string;
  customColor?: string | null;
  adaptiveEnabled?: boolean;
}

type SheetKind = 'template' | 'font' | 'sound' | 'color' | null;

/** Basic rich-text commands available in Phase 1 (Tiptap replaces in Phase 2). */
function exec(command: string, value?: string) {
  document.execCommand(command, false, value);
}

export function WritingScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { entryId } = useParams();
  const init = (location.state as WritingInitState | null) ?? {};
  const isEditing = !!entryId && entryId !== 'new';

  const [templateId, setTemplateId] = useState<TemplateId>(init.templateId ?? 'adaptive-diary');
  const [fontId, setFontId] = useState<WritingFontId>(init.fontId ?? 'quicksand');
  const [fontSize, setFontSize] = useState(17);
  const [soundscapeId, setSoundscapeId] = useState<string>(init.soundscapeId ?? 'silence');
  const [customColor, setCustomColor] = useState<string | null>(init.customColor ?? null);
  const [adaptiveEnabled, setAdaptiveEnabled] = useState(init.adaptiveEnabled ?? true);
  const [title, setTitle] = useState('');
  const [sheet, setSheet] = useState<SheetKind>(null);
  const [mascotExpr, setMascotExpr] = useState<MascotExpression>('neutral-listening');
  const [hasTyped, setHasTyped] = useState(false);

  const editorRef = useRef<HTMLDivElement>(null);
  const font = writingFontById(fontId);
  const template = templateById(templateId);

  // Palette: My Color uses the user's chosen background; otherwise template palette.
  const paletteOverride = useMemo<PaletteOverride | undefined>(() => {
    if (templateId === 'my-color' && customColor) {
      return { bg: customColor };
    }
    return undefined;
  }, [templateId, customColor]);
  const palette = resolvePalette(template, paletteOverride);

  // Gentle, local-only "mood" flavor for the mascot while AI is offline/absent.
  // This is a placeholder visual state, NOT emotional analysis (Phase 5 replaces it).
  useEffect(() => {
    if (!hasTyped) return;
    const text = editorRef.current?.innerText.toLowerCase() ?? '';
    const pick: MascotExpression =
      /!{2,}|haha|lol|funny/.test(text) ? 'laughing'
      : /miss|remember|used to|back then/.test(text) ? 'curious'
      : /sad|cry|hurt|lonely|miss you/.test(text) ? 'concerned'
      : /thankful|grateful|happy|love|good day/.test(text) ? 'happy'
      : 'neutral-listening';
    setMascotExpr(pick);
  }, [hasTyped]);

  const applyFont = useCallback((id: WritingFontId) => {
    setFontId(id);
    setFontSize(writingFontById(id).defaultSize);
  }, []);

  const onEditorInput = () => {
    if (!hasTyped && (editorRef.current?.innerText.trim().length ?? 0) > 0) setHasTyped(true);
  };

  const formatButtons = [
    { icon: <Bold className="h-4 w-4" />, cmd: 'bold', label: 'Bold' },
    { icon: <Italic className="h-4 w-4" />, cmd: 'italic', label: 'Italic' },
    { icon: <Underline className="h-4 w-4" />, cmd: 'underline', label: 'Underline' },
    { icon: <List className="h-4 w-4" />, cmd: 'insertUnorderedList', label: 'Bullets' },
    { icon: <ListOrdered className="h-4 w-4" />, cmd: 'insertOrderedList', label: 'Numbers' },
    { icon: <Undo2 className="h-4 w-4" />, cmd: 'undo', label: 'Undo' },
    { icon: <Redo2 className="h-4 w-4" />, cmd: 'redo', label: 'Redo' },
  ];

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const soundscape = soundscapeById(soundscapeId);
  const recommended = template.recommendedSoundscapes;

  return (
    <div className="pp-screen fixed inset-0 z-40 flex flex-col overflow-hidden">
      <TemplateBackdrop templateId={templateId} palette={paletteOverride} decor>
        {/* ── Minimal top bar ─────────────────────────────── */}
        <header className="relative z-20 flex items-center justify-between px-4 pb-2 pt-[calc(0.5rem+env(safe-area-inset-top))]">
          <button
            onClick={() => navigate(-1)}
            aria-label="Back"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--pp-line)] bg-[var(--pp-surface)]/90 text-[var(--pp-ink-soft)] shadow-[var(--pp-shadow-sm)] transition-transform active:scale-95"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
          </button>
          <div className="text-center">
            <DecoLabel>{isEditing ? 'Editing' : 'New page'}</DecoLabel>
            <p className="text-[12px] font-bold text-[var(--pp-ink-soft)]">{today}</p>
          </div>
          <div className="flex items-center gap-2">
            {/* Honest status: no fake "Saved" — persistence lands in Phase 2 */}
            <span className="rounded-full border border-[var(--pp-line)] bg-[var(--pp-surface)]/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[var(--pp-ink-faint)]">
              Draft
            </span>
            <button
              onClick={() => navigate(-1)}
              className="flex h-9 items-center gap-1 rounded-full bg-[var(--pp-petal)] px-3.5 text-[13px] font-bold text-[var(--pp-ink)] shadow-[var(--pp-shadow-petal)] transition-transform active:scale-95"
            >
              <Check className="h-4 w-4" /> Done
            </button>
          </div>
        </header>

        {/* ── Editor ──────────────────────────────────────── */}
        <div className="relative z-10 mx-auto flex min-h-0 w-full max-w-2xl flex-1 flex-col px-4 pb-2">
          <NotebookPaper templateId={templateId} palette={paletteOverride} lined texture surfaceClassName="flex min-h-0 flex-1 flex-col" className="flex min-h-0 flex-1 flex-col">
            {/* title */}
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Title (optional)"
              className="w-full bg-transparent px-5 pb-1 pt-4 text-[19px] font-bold text-[var(--pp-ink)] placeholder:font-medium placeholder:text-[var(--pp-ink-faint)] focus:outline-none"
              style={{ fontFamily: font.cssFamily }}
            />
            {/* body */}
            <div
              ref={editorRef}
              contentEditable
              suppressContentEditableWarning
              onInput={onEditorInput}
              data-placeholder="How are you feeling today? Start anywhere..."
              className="pp-editor min-h-[38dvh] flex-1 overflow-y-auto px-5 pb-40 pt-1 text-[var(--pp-text-base)] leading-[32px] outline-none"
              style={{
                fontFamily: font.cssFamily,
                fontSize: `${fontSize}px`,
              }}
            />
          </NotebookPaper>

          {/* formatting toolbar */}
          <div className="mt-2 flex items-center gap-1 overflow-x-auto rounded-full border border-[var(--pp-line)] bg-[var(--pp-surface)]/90 px-2 py-1.5 shadow-[var(--pp-shadow-sm)] pp-no-scrollbar">
            {formatButtons.map((b) => (
              <button
                key={b.label}
                type="button"
                title={b.label}
                aria-label={b.label}
                onMouseDown={(e) => { e.preventDefault(); exec(b.cmd); }}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--pp-ink-soft)] transition-colors hover:bg-[var(--pp-petal-soft)] hover:text-[var(--pp-ink)]"
              >
                {b.icon}
              </button>
            ))}
            <span className="mx-1 h-5 w-px bg-[var(--pp-line)]" />
            <button
              type="button"
              title="Smaller text"
              aria-label="Decrease font size"
              onClick={() => setFontSize((s) => Math.max(14, s - 1))}
              className="flex h-8 w-8 items-center justify-center rounded-full text-[13px] font-bold text-[var(--pp-ink-soft)] hover:bg-[var(--pp-petal-soft)]"
            >
              A−
            </button>
            <button
              type="button"
              title="Larger text"
              aria-label="Increase font size"
              onClick={() => setFontSize((s) => Math.min(30, s + 1))}
              className="flex h-8 w-8 items-center justify-center rounded-full text-[15px] font-bold text-[var(--pp-ink-soft)] hover:bg-[var(--pp-petal-soft)]"
            >
              A+
            </button>
          </div>
        </div>

        {/* ── Companion (~90px artwork, bubble only as a gentle idle hint) ── */}
        <div className="pointer-events-none absolute inset-x-0 bottom-28 z-30 mx-auto w-full max-w-2xl px-4">
          <div className="relative">
            <div className="absolute bottom-0 right-0">
              <Mascot
                expression={mascotExpr}
                size="lg"
                message={hasTyped ? null : 'however today goes, it counts.'}
              />
            </div>
          </div>
        </div>

        {/* ── Control dock (stays above keyboard) ─────────── */}
        <div className="relative z-20 mx-auto w-full max-w-2xl px-3 pb-[calc(0.5rem+env(safe-area-inset-bottom))] pt-1">
          <div className="mx-auto flex max-w-md items-center gap-2 overflow-x-auto rounded-[22px] border border-[var(--pp-line)] bg-[var(--pp-surface)]/95 px-2.5 py-2 shadow-[var(--pp-shadow-md)] backdrop-blur-md pp-no-scrollbar">
            <DockButton
              icon={<Palette className="h-4 w-4" />}
              label={template.name}
              active={sheet === 'template'}
              onClick={() => setSheet(sheet === 'template' ? null : 'template')}
            />
            <DockButton
              icon={<Type className="h-4 w-4" />}
              label={font.label}
              active={sheet === 'font'}
              onClick={() => setSheet(sheet === 'font' ? null : 'font')}
            />
            <DockButton
              icon={<Music className="h-4 w-4" />}
              label={soundscape.name}
              active={sheet === 'sound'}
              onClick={() => setSheet(sheet === 'sound' ? null : 'sound')}
            />
            {templateId === 'my-color' && (
              <DockButton
                icon={<span className="block h-4 w-4 rounded-full border border-white/60" style={{ background: customColor ?? palette.bg }} />}
                label="Color"
                active={sheet === 'color'}
                onClick={() => setSheet(sheet === 'color' ? null : 'color')}
              />
            )}
          </div>
        </div>
      </TemplateBackdrop>

      {/* ── Sheets ───────────────────────────────────────── */}
      <BottomSheet open={sheet === 'template'} onClose={() => setSheet(null)} title="Writing environment" decor={<SheetDecor variant="template" />}>
        <div className="grid grid-cols-2 gap-2.5 pb-2">
          {TEMPLATE_LIST.map((t) => {
            const active = templateId === t.id;
            return (
              <button
                key={t.id}
                onClick={() => {
                  setTemplateId(t.id);
                  // Adopt the template's recommended font unless user overrides later
                  if (init.fontId == null) setFontId(t.defaultFont as WritingFontId);
                  setSheet(null);
                }}
                className={`relative overflow-hidden rounded-[var(--pp-radius-md)] border-2 p-2.5 text-left transition-all ${
                  active ? 'border-[var(--pp-petal-deep)] shadow-[var(--pp-shadow-md)]' : 'border-[var(--pp-line)] hover:border-[var(--pp-petal)]'
                }`}
                style={{ background: t.palette.bg }}
              >
                <TemplatePreview templateId={t.id} className="mb-2 w-full" />
                <p className="px-0.5 text-[13px] font-bold" style={{ color: t.palette.ink }}>{t.name}</p>
                <p className="mt-0.5 px-0.5 text-[10.5px] leading-tight" style={{ color: t.palette.ink, opacity: 0.65 }}>{t.tagline}</p>
                {active && (
                  <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--pp-petal-deep)] text-[10px] font-bold text-white">✓</span>
                )}
              </button>
            );
          })}
        </div>
        {templateId === 'my-color' && (
          <p className="pb-2 text-[12px] text-[var(--pp-ink-faint)]">
            Pick any background — text color adjusts automatically for readability.
          </p>
        )}
        <label className="mb-4 flex cursor-pointer items-center justify-between rounded-[var(--pp-radius-md)] bg-[var(--pp-surface)] px-3.5 py-3">
          <span className="text-[13px] font-bold text-[var(--pp-ink)]">Adaptive colors</span>
          <input
            type="checkbox"
            checked={adaptiveEnabled && template.allowsAdaptivePalette}
            disabled={!template.allowsAdaptivePalette}
            onChange={(e) => setAdaptiveEnabled(e.target.checked)}
            className="h-5 w-5 accent-[var(--pp-petal-deep)]"
          />
        </label>
      </BottomSheet>

      <BottomSheet open={sheet === 'font'} onClose={() => setSheet(null)} title="Writing font" decor={<SheetDecor variant="font" />}>
        <div className="space-y-2 pb-2">
          {WRITING_FONTS.map((f) => (
            <SheetOption
              key={f.id}
              selected={fontId === f.id}
              onClick={() => { applyFont(f.id); setSheet(null); }}
              title={f.label}
              subtitle={f.sample}
              preview={
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--pp-line)] bg-[var(--pp-surface)] text-[18px]"
                  style={{ fontFamily: f.cssFamily, color: template.palette.ink }}
                >
                  Aa
                </span>
              }
            />
          ))}
        </div>
      </BottomSheet>

      <BottomSheet open={sheet === 'sound'} onClose={() => setSheet(null)} title="Journal soundscape" decor={<SheetDecor variant="sound" />}>
        <div className="space-y-2 pb-2">
          {recommended.length > 0 && (
            <DecoLabel className="px-1">Suggested for {template.name}</DecoLabel>
          )}
          {SOUNDSCAPES.map((s) => (
            <SheetOption
              key={s.id}
              selected={soundscapeId === s.id}
              onClick={() => { setSoundscapeId(s.id); setSheet(null); }}
              title={s.name}
              subtitle={s.id === 'silence' ? 'Write in quiet' : recommended.includes(s.id) ? 'Recommended' : undefined}
              preview={
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--pp-petal-soft)]">
                  <Music className="h-4 w-4 text-[var(--pp-petal-deep)]" />
                </span>
              }
            />
          ))}
        </div>
      </BottomSheet>

      <BottomSheet open={sheet === 'color'} onClose={() => setSheet(null)} title="My color" decor={<SheetDecor variant="color" />}>
        <div className="grid grid-cols-5 gap-2.5 pb-3">
          {MY_COLOR_SWATCHES.map((c) => (
            <button
              key={c}
              onClick={() => setCustomColor(c)}
              className={`aspect-square rounded-full border-2 transition-transform hover:scale-105 ${
                customColor === c ? 'border-[var(--pp-ink)]' : 'border-transparent'
              }`}
              style={{ background: c }}
              aria-label={`Color ${c}`}
            />
          ))}
        </div>
        <label className="flex items-center gap-3 rounded-[var(--pp-radius-md)] bg-[var(--pp-surface)] px-3.5 py-3">
          <input
            type="color"
            value={customColor ?? '#f7ead9'}
            onChange={(e) => setCustomColor(e.target.value)}
            className="h-9 w-12 cursor-pointer rounded-lg border border-[var(--pp-line)] bg-transparent p-1"
            aria-label="Custom color picker"
          />
          <span className="text-[13px] font-bold text-[var(--pp-ink)]">Pick any color</span>
        </label>
        <p className="mt-3 text-[12px] leading-relaxed text-[var(--pp-ink-faint)]">
          Your color stays fixed while you write. Companion expressions may still react;
          colors will not change on their own in this mode.
        </p>
        <PetalButton size="md" className="mt-3 w-full" onClick={() => setSheet(null)}>
          Done
        </PetalButton>
      </BottomSheet>
    </div>
  );
}

function DockButton({
  icon, label, active, onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-[12px] font-bold transition-colors ${
        active
          ? 'bg-[var(--pp-petal-soft)] text-[var(--pp-petal-deep)]'
          : 'text-[var(--pp-ink-soft)] hover:bg-[var(--pp-petal-soft)]/60'
      }`}
    >
      {icon}
      <span className="max-w-[7rem] truncate">{label}</span>
    </button>
  );
}
