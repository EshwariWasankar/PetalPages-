import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { DecoLabel } from './PetalButton';
import { audio } from '../../services/audio/AudioManager';

/** Standard sub-screen header: back button + eyebrow + title + optional action. */
export function ScreenHeader({
  title,
  eyebrow,
  onBack,
  action,
}: {
  title: string;
  eyebrow?: string;
  onBack?: () => void;
  action?: ReactNode;
}) {
  return (
    <header className="flex items-center gap-3 px-4 pb-3 pt-[calc(0.75rem+env(safe-area-inset-top))]">
      {onBack && (
        <button
          onClick={onBack}
          aria-label="Back"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--pp-line)] bg-[var(--pp-surface)] text-[var(--pp-ink-soft)] shadow-[var(--pp-shadow-sm)] transition-transform active:scale-95"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
      )}
      <div className="min-w-0 flex-1">
        {eyebrow && <DecoLabel>{eyebrow}</DecoLabel>}
        <h1 className="truncate text-[19px] font-bold text-[var(--pp-ink)]">{title}</h1>
      </div>
      {action}
    </header>
  );
}

/** iOS-style toggle — local UI state only until preferences persist (Phase 2+). */
export function Toggle({
  checked,
  onChange,
  label,
  disabled,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  disabled?: boolean;
}) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => { const next = !checked; if (next) audio.playSfx('toggle'); onChange(next); }}
      className={`relative h-7 w-12 shrink-0 rounded-full transition-colors duration-[var(--pp-dur)] ${
        checked ? 'bg-[var(--pp-petal-deep)]' : 'bg-[var(--pp-line-strong)]'
      } ${disabled ? 'opacity-40' : ''}`}
    >
      <span
        className="absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all duration-[var(--pp-dur)]"
        style={{ left: checked ? 22 : 2 }}
      />
    </button>
  );
}

/** Settings-style row: icon tile + label/subtitle + trailing control. */
export function SettingsRow({
  icon,
  title,
  subtitle,
  onClick,
  trailing,
}: {
  icon: ReactNode;
  title: string;
  subtitle?: string;
  onClick?: () => void;
  trailing?: ReactNode;
}) {
  const inner = (
    <>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] border border-[var(--pp-line)] bg-[var(--pp-surface-warm)] text-[var(--pp-petal-deep)]">
        {icon}
      </span>
      <span className="min-w-0 flex-1 text-left">
        <span className="block truncate text-[14px] font-bold text-[var(--pp-ink)]">{title}</span>
        {subtitle && <span className="mt-0.5 block truncate text-[12px] text-[var(--pp-ink-faint)]">{subtitle}</span>}
      </span>
      {trailing ?? (onClick ? <Chevron /> : null)}
    </>
  );
  const cls = 'flex w-full items-center gap-3 rounded-[var(--pp-radius-md)] border border-[var(--pp-line)] bg-[var(--pp-surface)] px-3.5 py-3 text-left shadow-[var(--pp-shadow-sm)] transition-all duration-[var(--pp-dur)]';
  // Rows with a trailing control (toggle etc.) are not clickable — the
  // control handles interaction; avoids nested interactive elements.
  if (trailing || !onClick) return <div className={cls}>{inner}</div>;
  return (
    <button onClick={onClick} className={`${cls} hover:-translate-y-px hover:shadow-[var(--pp-shadow-md)]`}>
      {inner}
    </button>
  );
}

function Chevron() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M6 3l5 5-5 5" stroke="var(--pp-ink-faint)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Grouped card container for settings rows. */
export function SettingsGroup({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <section className="mt-5">
      {title && <DecoLabel className="mb-2 block px-1">{title}</DecoLabel>}
      <div className="space-y-2">{children}</div>
    </section>
  );
}

/** Small filter chip used in Archive/search rails. */
export function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[12.5px] font-bold transition-all duration-[var(--pp-dur)] ${
        active
          ? 'border-[var(--pp-petal-deep)] bg-[var(--pp-petal)] text-[var(--pp-ink)] shadow-[var(--pp-shadow-sm)]'
          : 'border-[var(--pp-line)] bg-[var(--pp-surface)] text-[var(--pp-ink-soft)] hover:border-[var(--pp-petal)]'
      }`}
    >
      {label}
    </button>
  );
}

/** Friendly empty state with optional mascot slot. */
export function EmptyState({
  title,
  body,
  children,
}: {
  title: string;
  body?: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center rounded-[var(--pp-radius-lg)] border border-dashed border-[var(--pp-line-strong)] bg-[var(--pp-surface)]/70 px-6 py-12 text-center">
      {children}
      <p className="text-[15px] font-bold text-[var(--pp-ink)]">{title}</p>
      {body && <p className="mt-1.5 max-w-[26ch] text-[13px] leading-relaxed text-[var(--pp-ink-faint)]">{body}</p>}
    </div>
  );
}
