import { useEffect, useState } from 'react';
import type { MascotExpression } from '../../domain/constants/emotions';

import angry from '../../assets/mascot/angry.webp';
import anxious from '../../assets/mascot/anxious.webp';
import concerned from '../../assets/mascot/concerned.webp';
import curious from '../../assets/mascot/curious.webp';
import excited from '../../assets/mascot/excited.webp';
import frustrated from '../../assets/mascot/frustrated.webp';
import happy from '../../assets/mascot/happy.webp';
import laughing from '../../assets/mascot/laughing.webp';
import neutralListening from '../../assets/mascot/neutral-listening.webp';
import pissed from '../../assets/mascot/pissed.webp';
import proud from '../../assets/mascot/proud.webp';
import shock from '../../assets/mascot/shock.webp';
import sidePeeking from '../../assets/mascot/side-peeking.webp';
import sleepy from '../../assets/mascot/sleepy.webp';
import welcomePeeking from '../../assets/mascot/welcome-peeking.webp';
import wink from '../../assets/mascot/wink.webp';

const EXPRESSION_IMAGES: Record<MascotExpression, string> = {
  angry,
  anxious,
  concerned,
  curious,
  excited,
  frustrated,
  happy,
  laughing,
  'neutral-listening': neutralListening,
  pissed,
  proud,
  shock,
  'side-peeking': sidePeeking,
  sleepy,
  'welcome-peeking': welcomePeeking,
  wink,
};

/** Expressions frequently shown — preloaded so transitions never flash. */
const PRELOAD_EXPRESSIONS: MascotExpression[] = [
  'neutral-listening', 'happy', 'concerned', 'welcome-peeking', 'curious', 'sleepy',
];

const preloadCache = new Set<string>();
function preload(expression: MascotExpression) {
  const src = EXPRESSION_IMAGES[expression];
  if (preloadCache.has(src)) return;
  preloadCache.add(src);
  const img = new Image();
  img.src = src;
}
PRELOAD_EXPRESSIONS.forEach(preload);

export interface MascotProps {
  expression?: MascotExpression;
  /** Optional short companion message shown in a soft speech bubble */
  message?: string | null;
  /** Visual size preset */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** peek = character composition meant to overlap a card edge */
  variant?: 'default' | 'peek';
  className?: string;
  /** Hide the speech bubble (message still reserved optionally) */
  hideBubble?: boolean;
}

const SIZE_PX: Record<NonNullable<MascotProps['size']>, number> = {
  xs: 44,
  sm: 64,
  md: 88,
  lg: 120,
  xl: 160,
};

/**
 * Quiet companion mascot. Crossfades between expressions; decorative only —
 * pointer-events disabled so it never blocks writing.
 */
export function Mascot({
  expression = 'neutral-listening',
  message = null,
  size = 'md',
  variant = 'default',
  className = '',
  hideBubble = false,
}: MascotProps) {
  // Keep previous image mounted briefly so CSS crossfade works.
  const [current, setCurrent] = useState(expression);
  const [previous, setPrevious] = useState<MascotExpression | null>(null);

  useEffect(() => {
    if (expression === current) return;
    setPrevious(current);
    setCurrent(expression);
    const t = window.setTimeout(() => setPrevious(null), 600);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expression]);

  const px = SIZE_PX[size];
  const isPeek = variant === 'peek';
  const showBubble = !hideBubble && !!message;

  return (
    <div
      className={`relative inline-flex flex-col items-center select-none ${className}`}
      style={{ width: px, pointerEvents: 'none' }}
      aria-hidden="true"
    >
      {showBubble && (
        <div
          className="pp-mascot-bubble absolute z-10"
          style={{
            bottom: '100%',
            left: '50%',
            transform: 'translateX(-50%) translateY(-5px)',
            maxWidth: 210,
            marginBottom: 2,
          }}
        >
          <div className="rounded-2xl border border-[var(--pp-line)] bg-[var(--pp-surface)] px-3 py-2 shadow-[var(--pp-shadow-md)]">
            <p className="text-center text-[13px] font-semibold leading-snug text-[var(--pp-ink-soft)]">
              {message}
            </p>
          </div>
          <div className="mx-auto -mt-px h-2.5 w-2.5 rotate-45 border-b border-r border-[var(--pp-line)] bg-[var(--pp-surface)]" />
        </div>
      )}

      <div
        className="relative"
        style={{
          width: isPeek ? px * 1.15 : px,
          height: px,
        }}
      >
        {previous && (
          <img
            key={`prev-${previous}`}
            src={EXPRESSION_IMAGES[previous]}
            alt=""
            className="pp-mascot-fade-out absolute inset-0 h-full w-full object-contain"
            style={{ objectPosition: isPeek ? 'bottom center' : 'center bottom' }}
            draggable={false}
          />
        )}
        <img
          key={current}
          src={EXPRESSION_IMAGES[current]}
          alt=""
          className={`pp-mascot-fade-in absolute inset-0 h-full w-full object-contain ${
            isPeek ? 'object-bottom' : 'object-bottom'
          }`}
          style={{ objectPosition: 'bottom center' }}
          draggable={false}
        />
      </div>
    </div>
  );
}
