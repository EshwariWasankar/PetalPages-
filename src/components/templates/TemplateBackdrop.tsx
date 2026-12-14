import type { ReactNode } from 'react';
import beigePaperUrl from '../../assets/textures/beige-paper.png';
import type { TemplateId, WritingTemplate } from '../../domain/constants/templates';
import { templateById } from '../../domain/constants/templates';
import { DecoLayer, LaceStrip, Petal, WashiTape, BlossomSprig, PixelFlower } from '../decorations/Decorations';
import {
  PxBlossom, PxButterfly, PxLeaf, PxCoffee, PxSteam, PxCroissant, PxCookie,
  PxBean, PxPot, PxCloud, PxMoon, PxStar, PxSparkle, PxEnvelope, PxSeal,
  PxPressedFlower, PxBow,
} from './pixel';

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

/* ---------- ambient decoration sets ---------- */

/* ---------- composed pixel-art decoration sets ---------- */

/** Cherry-blossom branch with blossoms — anchors a corner composition. */
function BranchCluster({ flip = false, className = '' }: { flip?: boolean; className?: string }) {
  return (
    <div className={`pointer-events-none absolute ${className}`} style={{ width: 150, height: 120 }}>
      <svg
        width="150" height="120" viewBox="0 0 150 120" aria-hidden="true"
        style={flip ? { transform: 'scaleX(-1)' } : undefined}
      >
        <path d="M8 112 C 42 92, 66 82, 96 62 S 132 34, 140 10" fill="none" stroke="#9a7660" strokeWidth="4" strokeLinecap="round" opacity="0.5" />
        <path d="M64 88 C 84 82, 102 72, 116 60" fill="none" stroke="#9a7660" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
        <path d="M30 100 C 44 94, 54 90, 66 84" fill="none" stroke="#9a7660" strokeWidth="3" strokeLinecap="round" opacity="0.4" />
      </svg>
      <PxBlossom className="absolute" style={{ left: 126, top: 0 }} />
      <PxBlossom small className="absolute" style={{ left: 100, top: 30 }} />
      <PxBlossom className="absolute" style={{ left: 78, top: 54 }} />
      <PxLeaf className="absolute" style={{ left: 118, top: 62 }} />
      <PxLeaf className="absolute" style={{ left: 52, top: 84 }} />
      <PxLeaf className="absolute" style={{ left: 34, top: 98 }} />
    </div>
  );
}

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

const PIXEL_PETAL_DRIFTS = [
  { left: '12%', delay: '1.1s', dur: '12s' },
  { left: '27%', delay: '4.2s', dur: '14s' },
  { left: '49%', delay: '0.6s', dur: '11s' },
  { left: '67%', delay: '6.8s', dur: '13s' },
  { left: '83%', delay: '3.1s', dur: '12.5s' },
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
      {PIXEL_PETAL_DRIFTS.map((p, i) => (
        <div
          key={`px-${i}`}
          className="absolute -top-6"
          style={{
            left: p.left,
            animation: `pp-drift-down ${p.dur} linear ${p.delay} infinite`,
            ['--pp-drift-x' as string]: i % 2 ? '-20px' : '26px',
            ['--pp-petal-opacity' as string]: 0.65,
          }}
        >
          <PxBlossom small px={2} />
        </div>
      ))}
    </>
  );
}

function SakuraDecor() {
  return (
    <>
      <PetalDrift />
      <BranchCluster className="-left-5 top-4" />
      <BranchCluster flip className="-right-5 top-8" />
      {/* scattered blossoms near corners */}
      <PxBlossom small className="absolute left-[22%] top-[16%] opacity-80" style={{ animation: 'pp-float-soft 5s ease-in-out infinite' }} />
      <PxBlossom small className="absolute right-[26%] top-[12%] opacity-70" style={{ animation: 'pp-float-soft 6s ease-in-out 1.2s infinite' }} />
      <PxBlossom small className="absolute bottom-[14%] left-[8%] opacity-60" />
      <PxLeaf className="absolute bottom-[20%] right-[10%] opacity-70" />
      {/* butterfly */}
      <div
        className="absolute left-[36%] top-[34%]"
        style={{ animation: 'pp-flutter 9s ease-in-out infinite' }}
      >
        <PxButterfly px={3} />
      </div>
      {/* washi tapes */}
      <WashiTape width={86} color="rgba(244,183,203,0.55)" rotate={-8} className="absolute left-[30%] top-[10%]" />
      <WashiTape width={64} color="rgba(221,160,184,0.45)" rotate={10} className="absolute right-[30%] top-[24%]" />
      <WashiTape width={72} color="rgba(183,223,198,0.4)" rotate={-14} className="absolute bottom-[10%] right-[6%]" />
    </>
  );
}

const GINGHAM = (c: string) =>
  `repeating-linear-gradient(0deg, ${c} 0 7px, transparent 7px 14px), repeating-linear-gradient(90deg, ${c} 0 7px, transparent 7px 14px)`;

function CafeDecor({ accent }: { accent: string }) {
  return (
    <>
      {/* gingham washi strip across the top */}
      <div
        className="absolute left-1/2 top-3 -translate-x-1/2"
        style={{
          width: 118, height: 24, borderRadius: 3, opacity: 0.5,
          background: GINGHAM(accent),
          transform: 'translateX(-50%) rotate(-4deg)',
          boxShadow: '0 1px 3px rgba(40,37,43,0.08)',
        }}
      />
      {/* plaid corner patch, bottom-left */}
      <div
        className="absolute -bottom-9 -left-9 h-36 w-36 rounded-tr-[110px]"
        style={{ background: GINGHAM(accent), opacity: 0.13 }}
      />
      {/* coffee station — bottom right */}
      <div className="absolute bottom-5 right-3 flex flex-col items-end">
        <div className="relative mb-1 mr-3 flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <PxSteam
              key={i} px={2}
              className="pp-steam-rise"
              style={{ animation: `pp-steam-rise 2.6s ease-out ${i * 0.7}s infinite` }}
            />
          ))}
        </div>
        <PxCoffee px={4} />
      </div>
      {/* beans scattered */}
      <PxBean className="absolute left-[24%] top-[18%] opacity-60" style={{ transform: 'rotate(-20deg)' }} />
      <PxBean className="absolute right-[20%] top-[30%] opacity-50" style={{ transform: 'rotate(30deg)' }} />
      <PxBean className="absolute left-[12%] top-[46%] opacity-45" style={{ transform: 'rotate(10deg)' }} />
      {/* pastry cluster — bottom left */}
      <div className="absolute bottom-6 left-3 flex items-end gap-1.5">
        <PxCroissant px={3} />
        <div className="flex flex-col gap-1">
          <PxCookie px={2} />
          <PxCookie px={2} className="opacity-80" />
        </div>
      </div>
      {/* coffee pot accent — upper left */}
      <PxPot px={2} className="absolute left-4 top-14 opacity-70" />
      {/* washi tapes */}
      <WashiTape width={80} color="rgba(210,163,81,0.45)" rotate={18} className="absolute left-6 top-9" />
      <WashiTape width={66} color="rgba(178,142,114,0.4)" rotate={-10} className="absolute right-8 top-[22%]" />
    </>
  );
}

function CloudBorder({ position }: { position: 'top' | 'bottom' }) {
  return (
    <div
      className={`absolute inset-x-0 ${position === 'top' ? 'top-0' : 'bottom-0'} flex justify-between px-2 opacity-45`}
    >
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <PxCloud key={i} px={1.6} style={{ marginTop: position === 'top' ? -6 : 0, marginBottom: position === 'bottom' ? -6 : 0 }} />
      ))}
    </div>
  );
}

function CloudDecor() {
  return (
    <>
      <CloudBorder position="top" />
      <CloudBorder position="bottom" />
      <div className="absolute left-[5%] top-[12%]" style={{ animation: 'pp-cloud-drift 26s ease-in-out infinite alternate' }}>
        <PxCloud px={5} />
      </div>
      <div className="absolute right-[3%] top-[36%]" style={{ animation: 'pp-cloud-drift 32s ease-in-out infinite alternate-reverse' }}>
        <PxCloud px={3.4} />
      </div>
      <div className="absolute left-[34%] top-[62%]" style={{ animation: 'pp-cloud-drift 38s ease-in-out infinite alternate' }}>
        <PxCloud px={2.6} />
      </div>
      <div className="absolute right-[16%] top-[7%]">
        <PxMoon px={4} />
      </div>
      {[
        { top: '16%', left: '24%' }, { top: '26%', left: '70%' }, { top: '50%', left: '14%' },
        { top: '66%', left: '82%' }, { top: '40%', left: '48%' }, { top: '8%', left: '55%' },
      ].map((s, i) => (
        <div key={i} className="absolute" style={{ top: s.top, left: s.left, animation: `pp-twinkle-soft ${2.4 + i * 0.6}s ease-in-out ${i * 0.5}s infinite` }}>
          {i % 2 === 0 ? <PxStar px={2} /> : <PxSparkle px={2} />}
        </div>
      ))}
      <WashiTape width={70} color="rgba(153,169,202,0.4)" rotate={12} className="absolute left-[8%] top-[30%]" />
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
      {/* pressed-flower clusters in the upper corners */}
      <div className="absolute left-4 top-12 flex items-end gap-1 opacity-80">
        <PxPressedFlower px={3} />
        <PxPressedFlower px={2} className="opacity-80" />
        <PxLeaf px={2} className="-ml-1 opacity-70" />
      </div>
      <div className="absolute right-4 top-16 flex items-end gap-1 opacity-80" style={{ transform: 'scaleX(-1)' }}>
        <PxPressedFlower px={3} />
        <PxPressedFlower px={2} className="opacity-80" />
        <PxLeaf px={2} className="-ml-1 opacity-70" />
      </div>
      {/* letter & wax seal — bottom right */}
      <div className="absolute bottom-8 right-5 flex items-end gap-2 opacity-85">
        <PxEnvelope px={3} />
        <PxSeal px={2} className="-ml-4 mb-1" />
      </div>
      {/* ribbon bow washi — top center-left */}
      <div className="absolute left-[38%] top-5 opacity-75">
        <PxBow px={2} />
      </div>
      <WashiTape width={78} color="rgba(179,154,105,0.5)" rotate={-6} className="absolute right-6 top-24" />
      <WashiTape width={64} color="rgba(196,160,120,0.4)" rotate={9} className="absolute bottom-[12%] left-[6%]" />
      <div className="absolute bottom-16 left-6 opacity-50">
        <BlossomSprig size={36} color={accent} />
      </div>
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
      <div className="absolute left-8 top-[38%] opacity-60" style={{ animation: 'pp-float-soft 6.5s ease-in-out 1s infinite' }}>
        <PxBlossom small px={2} />
      </div>
      <div className="absolute left-8 bottom-10 opacity-50" style={{ animation: 'pp-float-soft 6s ease-in-out 0.6s infinite' }}>
        <Petal size={12} color={accent} />
      </div>
      <div className="absolute right-10 bottom-[24%] opacity-60" style={{ animation: 'pp-twinkle-soft 4s ease-in-out infinite' }}>
        <PxSparkle px={2} />
      </div>
    </>
  );
}

function DecorSet({ decor, accent }: { decor: WritingTemplate['decor']; accent: string }) {
  switch (decor) {
    case 'petals': return <SakuraDecor />;
    case 'cafe': return <CafeDecor accent={accent} />;
    case 'clouds': return <CloudDecor />;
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

/** Small motif accents pinned to the paper's corners — keeps each template's
 *  identity visible even where the writing surface covers the backdrop. */
function PaperMotif({ motif }: { motif: WritingTemplate['decor'] }) {
  const base = 'pointer-events-none absolute opacity-60';
  switch (motif) {
    case 'petals':
      return (
        <>
          <PxBlossom small px={1.6} className={`${base} left-1 top-1`} />
          <PxBlossom small px={1.6} className={`${base} right-1 top-1`} style={{ transform: 'scaleX(-1)' }} />
          <PxLeaf px={1.4} className={`${base} bottom-1 left-1 opacity-50`} />
        </>
      );
    case 'cafe':
      return (
        <>
          <PxBean px={1.8} className={`${base} left-1 top-2`} style={{ transform: 'rotate(-20deg)' }} />
          <PxCookie px={1.4} className={`${base} right-1 bottom-2`} />
          <div
            className={`${base} top-0.5 left-1/2 h-2.5 w-16 -translate-x-1/2 rounded-sm`}
            style={{
              opacity: 0.4,
              background: `repeating-linear-gradient(0deg, var(--tpl-cafe-accent) 0 3px, transparent 3px 6px), repeating-linear-gradient(90deg, var(--tpl-cafe-accent) 0 3px, transparent 3px 6px)`,
            }}
          />
        </>
      );
    case 'clouds':
      return (
        <>
          <PxCloud px={1.4} className={`${base} left-1 top-1.5`} />
          <PxStar px={1.6} className={`${base} right-1 top-0.5`} />
          <PxSparkle px={1.6} className={`${base} bottom-1 right-3 opacity-70`} />
        </>
      );
    case 'vintage':
      return (
        <>
          <PxPressedFlower px={1.6} className={`${base} left-1 top-1`} />
          <PxPressedFlower px={1.4} className={`${base} right-1 top-0.5`} style={{ transform: 'scaleX(-1)' }} />
          <PxBow px={1.4} className={`${base} bottom-1 left-0.5 opacity-50`} />
        </>
      );
    default:
      return (
        <>
          <PxSparkle px={1.8} className={`${base} right-1 top-2`} />
          <PxBlossom small px={1.4} className={`${base} left-1 bottom-2 opacity-50`} />
        </>
      );
  }
}

/** Paper surface used for the editor card and entry previews. */
export function PaperSurface({
  palette,
  className = '',
  children,
  lined = false,
  texture = false,
  motif,
}: {
  palette: ReturnType<typeof resolvePalette>;
  className?: string;
  children?: ReactNode;
  lined?: boolean;
  texture?: boolean;
  motif?: WritingTemplate['decor'];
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
      {motif && <PaperMotif motif={motif} />}
      <div className="relative">{children}</div>
    </div>
  );
}
