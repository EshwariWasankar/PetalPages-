import type { ReactNode } from 'react';
import beigePaperUrl from '../../assets/textures/beige-paper.png';
import type { TemplateId, WritingTemplate } from '../../domain/constants/templates';
import { templateById } from '../../domain/constants/templates';
import { DecoLayer, LaceStrip, Petal, Sparkle, WashiTape, BlossomSprig, PixelFlower } from '../decorations/Decorations';

export interface PaletteOverride {
  bg?: string;
  paper?: string;
  accent?: string;
  ink?: string;
  soft?: string;
}

interface TemplateBackdropProps {
  templateId: TemplateId;
  /** Optional palette overrides (My Color, future AI-adaptive palettes) */
  palette?: PaletteOverride;
  /** Render decorative ambient layer (default true) */
  decor?: boolean;
  /** Content rendered above decoration, below nothing else */
  children?: ReactNode;
  className?: string;
}

/** Merge a template palette with validated overrides. */
export function resolvePalette(template: WritingTemplate, override?: PaletteOverride) {
  return { ...template.palette, ...override };
}

/* ---------- decorative motifs ---------- */

function CloudShape({ size = 90, opacity = 0.8 }: { size?: number; opacity?: number }) {
  return (
    <svg width={size} height={size * 0.55} viewBox="0 0 100 55" opacity={opacity} aria-hidden="true">
      <ellipse cx="30" cy="38" rx="24" ry="14" fill="#ffffff" />
      <ellipse cx="55" cy="30" rx="26" ry="17" fill="#ffffff" />
      <ellipse cx="74" cy="39" rx="20" ry="12" fill="#ffffff" />
      <rect x="18" y="38" width="68" height="12" rx="6" fill="#ffffff" />
    </svg>
  );
}

function CoffeeCup({ size = 54 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path d="M10 18h24v14a10 10 0 0 1-10 10h-4a10 10 0 0 1-10-10Z" fill="#b28e72" />
      <path d="M34 20h4a6 6 0 0 1 0 12h-4" fill="none" stroke="#b28e72" strokeWidth="3" />
      <ellipse cx="22" cy="18" rx="12" ry="3.5" fill="#8a6a52" />
      <ellipse cx="22" cy="17" rx="9" ry="2.4" fill="#5d4634" />
      {/* steam */}
      <path className="pp-steam" style={{ transformOrigin: 'center', animation: 'pp-steam 3.2s ease-in-out infinite' }} d="M18 10c-2-3 2-5 0-8" fill="none" stroke="#b28e72" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <path className="pp-steam" style={{ transformOrigin: 'center', animation: 'pp-steam 3.8s ease-in-out 0.9s infinite' }} d="M26 11c-2-3 2-5 0-8" fill="none" stroke="#b28e72" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
    </svg>
  );
}

function CrescentMoon({ size = 26, color = '#cbb7e0' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M15 2a9 9 0 1 0 7 15A7.5 7.5 0 0 1 15 2Z" fill={color} opacity="0.85" />
    </svg>
  );
}

/* ---------- ambient decoration sets ---------- */

const PETAL_DRIFTS = [
  { left: '6%', delay: '0s', dur: '11s', size: 16, x: '30px' },
  { left: '18%', delay: '2.4s', dur: '13s', size: 11, x: '-18px' },
  { left: '34%', delay: '5s', dur: '12s', size: 14, x: '22px' },
  { left: '58%', delay: '1.2s', dur: '14s', size: 12, x: '-26px' },
  { left: '74%', delay: '3.6s', dur: '11.5s', size: 15, x: '18px' },
  { left: '88%', delay: '6.2s', dur: '12.5s', size: 10, x: '-14px' },
  { left: '45%', delay: '7.8s', dur: '15s', size: 9, x: '30px' },
  { left: '92%', delay: '9s', dur: '10s', size: 13, x: '-20px' },
];

function PetalDrift() {
  return (
    <>
      {PETAL_DRIFTS.map((p, i) => (
        <div
          key={i}
          className="absolute -top-8"
          style={{
            left: p.left,
            animation: `pp-drift-down ${p.dur} linear ${p.delay} infinite`,
            ['--pp-drift-x' as string]: p.x,
            ['--pp-petal-opacity' as string]: 0.5,
          }}
        >
          <Petal size={p.size} color="var(--tpl-sakura-accent, #dda0b8)" />
        </div>
      ))}
    </>
  );
}

function CafeDecor({ accent }: { accent: string }) {
  return (
    <>
      {/* gingham corner */}
      <div
        className="absolute -top-10 -right-10 h-40 w-40 rounded-bl-[100%] opacity-[0.16]"
        style={{
          background: `repeating-linear-gradient(0deg, ${accent} 0 8px, transparent 8px 16px), repeating-linear-gradient(90deg, ${accent} 0 8px, transparent 8px 16px)`,
        }}
      />
      <div className="absolute right-5 top-16 opacity-90">
        <CoffeeCup />
      </div>
      <WashiTape width={90} color="rgba(210,163,81,0.4)" rotate={24} className="absolute left-4 top-10" />
      <WashiTape width={70} color="rgba(178,142,114,0.35)" rotate={-12} className="absolute right-24 top-40" />
    </>
  );
}

function CloudDecor({ accent }: { accent: string }) {
  return (
    <>
      <div className="absolute left-[4%] top-[8%]" style={{ animation: 'pp-cloud-drift 26s ease-in-out infinite alternate' }}>
        <CloudShape size={110} opacity={0.7} />
      </div>
      <div className="absolute right-[2%] top-[30%]" style={{ animation: 'pp-cloud-drift 32s ease-in-out infinite alternate-reverse' }}>
        <CloudShape size={80} opacity={0.55} />
      </div>
      <div className="absolute left-[30%] top-[55%]" style={{ animation: 'pp-cloud-drift 38s ease-in-out infinite alternate' }}>
        <CloudShape size={64} opacity={0.4} />
      </div>
      <div className="absolute right-[14%] top-[6%]">
        <CrescentMoon />
      </div>
      {[
        { top: '12%', left: '22%' }, { top: '22%', left: '68%' }, { top: '46%', left: '12%' },
        { top: '60%', left: '80%' }, { top: '34%', left: '46%' },
      ].map((s, i) => (
        <div key={i} className="absolute" style={{ top: s.top, left: s.left, animation: `pp-twinkle ${2.6 + i * 0.7}s ease-in-out ${i * 0.5}s infinite` }}>
          <Sparkle size={10 + (i % 3) * 3} color={accent} />
        </div>
      ))}
    </>
  );
}

function VintageDecor({ accent }: { accent: string }) {
  return (
    <>
      {/* lace borders top & bottom */}
      <div className="absolute inset-x-0 top-0 flex justify-center opacity-70">
        <LaceStrip width={220} color={accent} />
      </div>
      <div className="absolute inset-x-0 bottom-0 flex justify-center opacity-70">
        <LaceStrip width={220} color={accent} />
      </div>
      <div className="absolute left-3 top-14 opacity-60">
        <BlossomSprig size={54} color={accent} />
      </div>
      <div className="absolute right-3 top-24 -scale-x-100 opacity-60">
        <BlossomSprig size={44} color={accent} />
      </div>
      <div className="absolute bottom-16 left-6 opacity-50">
        <BlossomSprig size={36} color={accent} />
      </div>
      <WashiTape width={76} color="rgba(179,154,105,0.45)" rotate={-6} className="absolute right-6 top-12" />
    </>
  );
}

function MinimalDecor({ accent }: { accent: string }) {
  return (
    <>
      <div
        className="absolute -top-16 -left-16 h-56 w-56 rounded-full opacity-40 blur-2xl"
        style={{ background: accent }}
      />
      <div
        className="absolute -bottom-20 -right-14 h-64 w-64 rounded-full opacity-30 blur-2xl"
        style={{ background: 'var(--pp-petal-soft)' }}
      />
      <div className="absolute right-6 top-8 opacity-60" style={{ animation: 'pp-float-soft 5s ease-in-out infinite' }}>
        <PixelFlower size={18} />
      </div>
      <div className="absolute left-8 bottom-10 opacity-50" style={{ animation: 'pp-float-soft 6s ease-in-out 1s infinite' }}>
        <Petal size={12} color={accent} />
      </div>
    </>
  );
}

function DecorSet({ decor, accent }: { decor: WritingTemplate['decor']; accent: string }) {
  switch (decor) {
    case 'petals': return <PetalDrift />;
    case 'cafe': return <CafeDecor accent={accent} />;
    case 'clouds': return <CloudDecor accent={accent} />;
    case 'vintage': return <VintageDecor accent={accent} />;
    default: return <MinimalDecor accent={accent} />;
  }
}

/* ---------- component ---------- */

/**
 * Layered writing-environment renderer (spec §31):
 * base background → texture → ambient decorations → content.
 * Decoration never intercepts pointer/keyboard events.
 */
export function TemplateBackdrop({
  templateId,
  palette: paletteOverride,
  decor = true,
  children,
  className = '',
}: TemplateBackdropProps) {
  const template = templateById(templateId);
  const palette = resolvePalette(template, paletteOverride);

  return (
    <div
      className={`relative flex-1 overflow-hidden transition-[background] duration-700 ${className}`}
      style={{
        background: palette.bg,
        color: palette.ink,
        transitionDuration: 'var(--pp-palette-dur)',
      }}
    >
      {decor && <DecoLayer><DecorSet decor={template.decor} accent={palette.accent} /></DecoLayer>}
      <div className="relative z-[1] flex h-full flex-col">{children}</div>
    </div>
  );
}

/** Paper surface used for the editor card and entry previews. */
export function PaperSurface({
  palette,
  className = '',
  children,
  lined = false,
  texture = false,
}: {
  palette: ReturnType<typeof resolvePalette>;
  className?: string;
  children?: ReactNode;
  lined?: boolean;
  texture?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[var(--pp-radius-lg)] shadow-[var(--pp-shadow-md)] ${className}`}
      style={{
        background: palette.paper,
        color: palette.ink,
      }}
    >
      {texture && (
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-multiply"
          style={{
            backgroundImage: `url(${beigePaperUrl})`,
            backgroundRepeat: 'repeat',
            backgroundSize: '180px 180px',
          }}
        />
      )}
      {lined && <div className="pp-lines pointer-events-none absolute inset-0 opacity-60" />}
      <div className="relative">{children}</div>
    </div>
  );
}
