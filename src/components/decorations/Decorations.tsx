import type { CSSProperties, ReactNode } from 'react';

/**
 * Hand-built stationery decorations — delicate, lightweight SVG/CSS only.
 * All decorative layers must remain pointer-events: none (set by parents).
 */

export function Petal({
  size = 14,
  color = 'var(--pp-petal)',
  className = '',
  style,
}: {
  size?: number;
  color?: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path
        d="M12 2c2.6 2.4 4 5.4 4 8.6 0 3.4-1.8 6-4 6s-4-2.6-4-6c0-3.2 1.4-6.2 4-8.6Z"
        fill={color}
        opacity="0.9"
      />
      <path
        d="M12 6.5c1.2 1.1 1.9 2.5 1.9 4 0 1.6-.9 2.8-1.9 2.8s-1.9-1.2-1.9-2.8c0-1.5.7-2.9 1.9-4Z"
        fill="#fff"
        opacity="0.35"
      />
    </svg>
  );
}

export function Sparkle({
  size = 12,
  color = 'var(--pp-gold)',
  className = '',
  style,
}: {
  size?: number;
  color?: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" className={className} style={style} aria-hidden="true">
      <path d="M10 0l1.8 7.2L19 9l-7.2 1.8L10 18l-1.8-7.2L1 9l7.2-1.8Z" fill={color} />
    </svg>
  );
}

/** Delicate four-petal flower sprig used in corners. */
export function BlossomSprig({
  size = 64,
  color = 'var(--pp-petal-deep)',
  className = '',
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      {[0, 90, 180, 270].map((r) => (
        <ellipse
          key={r}
          cx="32"
          cy="20"
          rx="7"
          ry="11"
          fill={color}
          opacity="0.55"
          transform={`rotate(${r} 32 32)`}
        />
      ))}
      <circle cx="32" cy="32" r="4.5" fill="var(--pp-gold)" opacity="0.8" />
    </svg>
  );
}

/** Washi-tape strip — translucent, slightly rotated, tape texture via gradient. */
export function WashiTape({
  width = 84,
  color = 'rgba(255, 181, 197, 0.5)',
  rotate = -4,
  className = '',
}: {
  width?: number;
  color?: string;
  rotate?: number;
  className?: string;
}) {
  return (
    <div
      className={className}
      aria-hidden="true"
      style={{
        width,
        height: 22,
        transform: `rotate(${rotate}deg)`,
        background: `repeating-linear-gradient(45deg, ${color} 0 6px, transparent 6px 12px), linear-gradient(180deg, rgba(255,255,255,0.35), rgba(255,255,255,0.08))`,
        borderLeft: '1px dashed rgba(40,37,43,0.15)',
        borderRight: '1px dashed rgba(40,37,43,0.15)',
        borderRadius: 3,
        boxShadow: '0 1px 2px rgba(40,37,43,0.08)',
      }}
    />
  );
}

/** Lace border strip — scalloped edge rendered in SVG. */
export function LaceStrip({
  width = 120,
  color = 'rgba(179, 154, 105, 0.55)',
  className = '',
}: {
  width?: number;
  color?: string;
  className?: string;
}) {
  const scallops = 8;
  const w = 12;
  const path = Array.from({ length: scallops }, (_, i) => {
    const x = (i / scallops) * w * scallops;
    return `M${x} 0 q${w / 4} 7 ${w / 2} 0 q${w / 4} -7 ${w / 2} 0`;
  }).join(' ');
  return (
    <svg width={width} height={10} viewBox={`0 0 ${w * scallops} 10`} preserveAspectRatio="none" className={className} aria-hidden="true">
      <path d={path} fill="none" stroke={color} strokeWidth="1.4" />
      <line x1="0" y1="0" x2={w * scallops} y2="0" stroke={color} strokeWidth="1.4" />
    </svg>
  );
}

/** Ribbon bow accent for cards and headers. */
export function RibbonBow({
  size = 40,
  color = 'var(--pp-petal)',
  className = '',
}: {
  size?: number;
  color?: string;
  className?: string;
})
{
  return (
    <svg width={size} height={size * 0.7} viewBox="0 0 48 34" className={className} aria-hidden="true">
      <path d="M24 17 L4 4 q-3 13 20 13 Z" fill={color} />
      <path d="M24 17 L44 4 q3 13 -20 13 Z" fill={color} />
      <path d="M22 18 L14 30 l6 -2 Z" fill={color} opacity="0.85" />
      <path d="M26 18 L34 30 l-6 -2 Z" fill={color} opacity="0.85" />
      <circle cx="24" cy="17" r="4" fill="var(--pp-petal-deep)" />
    </svg>
  );
}

/** Small pixel flower — subtle retro accent (Pixelify Sans pairs with this). */
export function PixelFlower({ size = 16, className = '' }: { size?: number; className?: string }) {
  const cells: Array<[number, number, string]> = [
    [3, 0, 'var(--pp-petal)'], [4, 0, 'var(--pp-petal)'],
    [2, 1, 'var(--pp-petal-soft)'], [5, 1, 'var(--pp-petal-soft)'],
    [1, 2, 'var(--pp-petal)'], [6, 2, 'var(--pp-petal)'],
    [1, 3, 'var(--pp-petal-soft)'], [6, 3, 'var(--pp-petal-soft)'],
    [2, 4, 'var(--pp-petal)'], [5, 4, 'var(--pp-petal)'],
    [3, 5, 'var(--pp-gold)'], [4, 5, 'var(--pp-gold)'],
    [3, 6, 'var(--pp-gold-soft)'], [4, 6, 'var(--pp-gold-soft)'],
    [3, 7, '#7fae7a'], [4, 7, '#7fae7a'],
  ];
  return (
    <svg width={size} height={size} viewBox={`0 0 8 8`} className={className} shapeRendering="crispEdges" aria-hidden="true">
      {cells.map(([x, y, fill], i) => (
        <rect key={i} x={x} y={y} width={1.05} height={1.05} fill={fill} />
      ))}
      {/* stem */}
      <rect x="3.4" y="7" width="1.2" height="1" fill="#7fae7a" />
    </svg>
  );
}

/** Wrapper that guarantees decorative layers never intercept input. */
export function DecoLayer({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {children}
    </div>
  );
}
