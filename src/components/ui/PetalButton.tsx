import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { audio } from '../../services/audio/AudioManager';

type Variant = 'primary' | 'soft' | 'ghost' | 'paper';
type Size = 'sm' | 'md' | 'lg';

interface PetalButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
}

const VARIANTS: Record<Variant, string> = {
  primary:
    'bg-[var(--pp-petal)] text-[var(--pp-ink)] shadow-[var(--pp-shadow-petal)] hover:bg-[var(--pp-petal-soft)] active:scale-[0.98]',
  soft:
    'bg-[var(--pp-surface)] text-[var(--pp-ink)] border border-[var(--pp-line)] shadow-[var(--pp-shadow-sm)] hover:border-[var(--pp-petal)] active:scale-[0.98]',
  ghost:
    'bg-transparent text-[var(--pp-ink-soft)] hover:bg-[var(--pp-petal-soft)] hover:text-[var(--pp-ink)] active:scale-[0.98]',
  paper:
    'bg-[var(--pp-surface-warm)] text-[var(--pp-ink)] border border-[var(--pp-line-strong)] shadow-[var(--pp-shadow-sm)] hover:shadow-[var(--pp-shadow-md)] active:scale-[0.98]',
};

const SIZES: Record<Size, string> = {
  sm: 'px-3.5 py-2 text-[13px] gap-1.5 rounded-full',
  md: 'px-5 py-3 text-[15px] gap-2 rounded-full',
  lg: 'px-6 py-4 text-[16px] gap-2.5 rounded-[var(--pp-radius-md)]',
};

/** Rounded, soft stationery button — the PetalPages primary control. */
export function PetalButton({
  variant = 'primary',
  size = 'md',
  icon,
  className = '',
  children,
  onClick,
  ...rest
}: PetalButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center font-bold tracking-wide transition-all duration-[var(--pp-dur)] ease-[var(--pp-ease)] disabled:pointer-events-none disabled:opacity-50 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      onClick={(e) => { audio.playSfx('click'); onClick?.(e); }}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
}

/** Small rounded chip used for tags, filters, and picker triggers. */
export function PetalChip({
  active = false,
  className = '',
  children,
  onClick,
}: {
  active?: boolean;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={() => { audio.playSfx('click'); onClick?.(); }}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-all duration-[var(--pp-dur)] ${
        active
          ? 'border-transparent bg-[var(--pp-petal)] text-[var(--pp-ink)] shadow-[var(--pp-shadow-sm)]'
          : 'border-[var(--pp-line-strong)] bg-[var(--pp-surface)] text-[var(--pp-ink-soft)] hover:border-[var(--pp-petal)]'
      } ${className}`}
    >
      {children}
    </button>
  );
}

/** Tiny uppercase decorative label — Pixelify Sans accent. */
export function DecoLabel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`font-[family-name:var(--font-pixel)] text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--pp-ink-faint)] ${className}`}
    >
      {children}
    </span>
  );
}
