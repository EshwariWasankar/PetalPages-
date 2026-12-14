import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown } from 'lucide-react';
import { audio } from '../../services/audio/AudioManager';

/**
 * Bottom sheet used for all writing-environment selectors
 * (template, font, soundscape, appearance). Soft rounded stationery sheet.
 */
export function BottomSheet({
  open,
  onClose,
  title,
  decor,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  /** Optional decorative layer rendered on the sheet surface itself */
  decor?: ReactNode;
  children: ReactNode;
}) {
  const [mounted, setMounted] = useState(open);
  // Track the *visual* viewport so the sheet stays above the on-screen
  // keyboard even where `interactive-widget` is unsupported (iOS Safari).
  const [viewport, setViewport] = useState({ height: 0, offsetTop: 0 });

  useEffect(() => {
    const vp = window.visualViewport;
    if (!vp) return;
    const onResize = () => setViewport({ height: vp.height, offsetTop: vp.offsetTop });
    vp.addEventListener('resize', onResize);
    vp.addEventListener('scroll', onResize);
    onResize();
    return () => {
      vp.removeEventListener('resize', onResize);
      vp.removeEventListener('scroll', onResize);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setMounted(true);
      audio.playSfx('popup');
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      const t = window.setTimeout(() => setMounted(false), 280);
      return () => {
        window.clearTimeout(t);
        document.body.style.overflow = '';
      };
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!mounted) return null;

  // Cap the sheet to the *visual* viewport (keyboard / dynamic toolbars
  // shrink it) with a small margin so nothing is ever clipped.
  const maxSheetHeight = viewport.height
    ? `${Math.max(240, Math.min(viewport.height - 24, 760))}px`
    : 'min(85dvh, 760px)';

  return createPortal(
    <div
      className="fixed inset-x-0 bottom-0 z-[90] flex items-end justify-center sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      style={viewport.height ? { height: viewport.height, transform: `translateY(${viewport.offsetTop}px)` } : undefined}
    >
      <button
        aria-label="Close"
        className={`absolute inset-0 bg-[var(--pp-overlay)] transition-opacity duration-200 ${open ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />
      <div
        className={`relative w-full max-w-lg rounded-t-[var(--pp-radius-xl)] border-t border-[var(--pp-line)] bg-[var(--pp-cream)] px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-3 shadow-[var(--pp-shadow-lg)] transition-transform duration-300 ease-[var(--pp-ease)] sm:rounded-[var(--pp-radius-xl)] sm:border ${
          open ? 'translate-y-0' : 'translate-y-full sm:translate-y-4 sm:opacity-0'
        }`}
        style={{ maxHeight: maxSheetHeight, display: 'flex', flexDirection: 'column' }}
      >
        {decor && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-t-[var(--pp-radius-xl)]" aria-hidden="true">
            {decor}
          </div>
        )}
        <div className="relative mx-auto mb-3 h-1.5 w-10 rounded-full bg-[var(--pp-line-strong)]" />
        <div className="relative mb-3 flex items-center justify-between">
          <h3 className="text-[15px] font-bold text-[var(--pp-ink)]">{title}</h3>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-[var(--pp-ink-faint)] transition-colors hover:bg-[var(--pp-petal-soft)] hover:text-[var(--pp-ink)]"
            aria-label="Close panel"
          >
            <ChevronDown className="h-5 w-5" />
          </button>
        </div>
        <div className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
      </div>
    </div>,
    document.body,
  );
}

/** One selectable row inside a BottomSheet. */
export function SheetOption({
  selected,
  onClick,
  title,
  subtitle,
  preview,
  disabled,
}: {
  selected?: boolean;
  onClick: () => void;
  title: string;
  subtitle?: string;
  preview?: ReactNode;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={() => { audio.playSfx('click'); onClick(); }}
      disabled={disabled}
      className={`flex w-full items-center gap-3 rounded-[var(--pp-radius-md)] border px-3.5 py-3 text-left transition-all duration-[var(--pp-dur)] ${
        selected
          ? 'border-[var(--pp-petal-deep)] bg-[var(--pp-petal-soft)] shadow-[var(--pp-shadow-sm)]'
          : 'border-transparent bg-[var(--pp-surface)] hover:border-[var(--pp-line)] hover:shadow-[var(--pp-shadow-sm)]'
      } disabled:opacity-50`}
    >
      {preview && <div className="shrink-0">{preview}</div>}
      <div className="min-w-0 flex-1">
        <p className="truncate text-[14px] font-bold text-[var(--pp-ink)]">{title}</p>
        {subtitle && <p className="truncate text-[12px] text-[var(--pp-ink-faint)]">{subtitle}</p>}
      </div>
      {selected && (
        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--pp-petal-deep)] text-[10px] font-bold text-white">
          ✓
        </span>
      )}
    </button>
  );
}
