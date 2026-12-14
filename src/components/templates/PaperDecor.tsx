import type { ReactNode } from 'react';
import { LaceStrip, WashiTape } from '../decorations/Decorations';
import {
  PxBlossom, PxBlossom5, PxPetal, PxLeaf, PxButterfly,
  PxMug, PxSteam, PxCroissant, PxCookie, PxDonut, PxMacaron, PxBean,
  PxCafeSign,
  PxCloud, PxCloud2, PxSleepyCloud, PxMoon2, PxHangStar, PxStar4,
  PxStar, PxSparkle,
  PxPressedFlower, PxBotanical, PxStamp,
  PxBook, PxRibbon,
  PxPencil, PxNotebook, PxOpenBook, PxInkBottle, PxPalette, PxBrush,
  PxHeadphones, PxMusicNote, PxRadio, PxCalendar,
  PxPaperclip, PxHeart, PxFlower,
} from './pixel';
import type { WritingTemplate } from '../../domain/constants/templates';
import {
  SakuraCornerPetals, CafeCupSteam, CloudEdgeFloat, VintageLetterScene, MinimalAmbientAccents,
} from './Ambient';
import { useAmbientAnimations } from '../../app/state/DiaryContext';

type Decor = WritingTemplate['decor'];

/**
 * Decorations that live ON the diary paper itself.
 *
 * Two layers:
 *  - `PaperDecorInside` renders inside PaperSurface (clipped to the rounded
 *    card): margin sprites in the px-5 padding gutters, bottom-corner sticker
 *    compositions in the editor's bottom padding zone, and edge rules.
 *  - `PaperEdgeDecor` renders as a sibling ABOVE the paper (no clipping) so
 *    corner stickers can overlap the notebook boundary like physical
 *    scrapbook decorations.
 *
 * All layers are pointer-events-none / aria-hidden and sized for mobile;
 * `compact` trims secondary motifs for previews.
 */

/* ============================ INSIDE PAPER ============================ */

function SakuraInside({ compact }: { compact?: boolean }) {
  return (
    <>
      {/* left margin blossoms */}
      <PxBlossom5 px={2.1} className="absolute" style={{ left: 5, top: '22%' }} />
      <PxPetal px={1.6} className="absolute opacity-80" style={{ left: 9, top: '46%', transform: 'rotate(30deg)' }} />
      {!compact && <PxLeaf px={1.5} className="absolute opacity-70" style={{ left: 5, top: '68%' }} />}
      {/* right margin — occasional petals + tiny butterfly */}
      <PxButterfly px={1.8} className="absolute opacity-80" style={{ right: 9, top: '34%' }} />
      <PxPetal px={1.5} className="absolute opacity-70" style={{ right: 7, top: '58%', transform: 'rotate(-25deg)' }} />
      {!compact && <PxBlossom small px={1.5} className="absolute opacity-60" style={{ right: 10, top: '12%' }} />}
      {/* bottom-left floral sticker composition (editor bottom-padding zone) */}
      <div className="absolute flex items-end" style={{ left: 8, bottom: 14 }}>
        <PxBlossom5 px={2.6} />
        <PxBlossom small px={1.6} className="-ml-1 opacity-90" style={{ transform: 'translateY(-4px)' }} />
        <PxPetal px={1.4} className="ml-0.5 opacity-70" style={{ transform: 'rotate(40deg)' }} />
      </div>
      <div className="absolute" style={{ left: 10, bottom: 4, transform: 'rotate(-18deg)' }}>
        <WashiTape width={48} color="rgba(244,183,203,0.5)" rotate={0} />
      </div>
      {/* bottom-right: tiny petals only (mascot zone stays clear) */}
      <PxPetal px={1.4} className="absolute opacity-60" style={{ right: 18, bottom: 8, transform: 'rotate(-30deg)' }} />
    </>
  );
}

function CafeInside({ compact }: { compact?: boolean }) {
  return (
    <>
      {/* gingham accent strip down the left margin */}
      <div
        className="absolute left-0 top-0 h-full w-[9px] opacity-30"
        style={{
          background: `repeating-linear-gradient(0deg, var(--tpl-cafe-accent, #b28e72) 0 5px, transparent 5px 10px), repeating-linear-gradient(90deg, var(--tpl-cafe-accent, #b28e72) 0 5px, transparent 5px 10px)`,
        }}
      />
      <PxBean px={1.5} className="absolute opacity-60" style={{ left: 14, top: '30%', transform: 'rotate(-20deg)' }} />
      {!compact && <PxBean px={1.4} className="absolute opacity-50" style={{ left: 14, top: '55%', transform: 'rotate(25deg)' }} />}
      {/* right margin pastries */}
      <PxCookie px={1.8} className="absolute opacity-70" style={{ right: 12, top: '26%' }} />
      {!compact && <PxMacaron px={1.5} className="absolute opacity-60" style={{ right: 10, top: '52%' }} />}
      {/* bottom-left margin: small bean motif (the animated cup scene owns the corner) */}
      <PxBean px={1.8} className="absolute opacity-70" style={{ left: 12, bottom: 20, transform: 'rotate(-15deg)' }} />
      <div className="absolute" style={{ left: 12, bottom: 4, transform: 'rotate(16deg)' }}>
        <WashiTape width={44} color="rgba(210,163,81,0.45)" rotate={0} />
      </div>
      {/* bottom-right: tiny bean accent only (mascot zone) */}
      <PxBean px={1.4} className="absolute opacity-55" style={{ right: 18, bottom: 8, transform: 'rotate(25deg)' }} />
    </>
  );
}

function CloudInside({ compact }: { compact?: boolean }) {
  return (
    <>
      {/* margin sparkles & stars */}
      <PxStar4 px={1.5} className="absolute opacity-70" style={{ left: 12, top: '24%' }} />
      <PxSparkle px={1.4} className="absolute opacity-60" style={{ left: 8, top: '50%' }} />
      <PxStar px={1.6} className="absolute opacity-70" style={{ right: 10, top: '22%' }} />
      {!compact && <PxStar4 px={1.4} className="absolute opacity-60" style={{ right: 8, top: '58%' }} />}
      {/* bottom-left sleepy cloud corner */}
      <div className="absolute flex items-end" style={{ left: 8, bottom: 18 }}>
        <PxSleepyCloud px={2.5} />
        <PxMoon2 px={1.7} className="-ml-2 opacity-90" style={{ transform: 'translateY(-3px)' }} />
      </div>
      <PxSparkle px={1.6} className="absolute opacity-70" style={{ right: 14, bottom: 22 }} />
    </>
  );
}

function VintageInside({ compact }: { compact?: boolean }) {
  return (
    <>
      {/* lace strip along left margin (rotated) */}
      <div className="absolute left-[6px] top-0 h-[110px] w-[10px] origin-top-left opacity-60" style={{ transform: 'rotate(90deg)' }}>
        <LaceStrip width={110} color="rgba(179,154,105,0.5)" />
      </div>
      <PxBotanical px={1.9} className="absolute opacity-70" style={{ left: 12, top: '34%' }} />
      {!compact && <PxPressedFlower px={1.5} className="absolute opacity-60" style={{ left: 10, top: '60%' }} />}
      <PxRibbon px={1.6} className="absolute opacity-70" style={{ right: 12, top: '30%' }} />
      {!compact && <PxStamp px={1.5} className="absolute opacity-60" style={{ right: 10, top: '56%' }} />}
      {/* bottom-left margin: pressed flower (the animated envelope scene owns the corner) */}
      <PxPressedFlower px={1.7} className="absolute opacity-80" style={{ left: 12, bottom: 20 }} />
      <PxRibbon px={1.5} className="absolute opacity-60" style={{ right: 12, bottom: 20 }} />
    </>
  );
}

function MinimalInside({ compact }: { compact?: boolean }) {
  return (
    <>
      <PxFlower px={1.8} className="absolute opacity-55" style={{ left: 10, top: '26%' }} />
      <PxStar4 px={1.4} className="absolute opacity-55" style={{ left: 12, top: '52%' }} />
      <PxHeart px={1.4} className="absolute opacity-50" style={{ right: 12, top: '30%' }} />
      {!compact && <PxSparkle px={1.5} className="absolute opacity-50" style={{ right: 10, top: '56%' }} />}
      {/* bottom-left neutral sticker cluster */}
      <div className="absolute flex items-end" style={{ left: 10, bottom: 18 }}>
        <PxFlower px={2.2} />
        <PxStar4 px={1.6} className="ml-0.5 opacity-80" />
      </div>
      <PxPaperclip px={1.5} className="absolute opacity-45" style={{ right: 12, bottom: 20, transform: 'rotate(30deg)' }} />
    </>
  );
}

const INSIDE_SETS: Record<Decor, (p: { compact?: boolean }) => ReactNode> = {
  petals: SakuraInside,
  cafe: CafeInside,
  clouds: CloudInside,
  vintage: VintageInside,
  minimal: MinimalInside,
};

/** Margin + corner motifs rendered inside the paper surface. */
export function PaperDecorInside({ decor, compact }: { decor: Decor; compact?: boolean }) {
  const Set = INSIDE_SETS[decor];
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <Set compact={compact} />
    </div>
  );
}

/* ============================ EDGE / OVERLAP ============================ */

/** Branch + blossoms corner cluster that overlaps the paper boundary. */
function BranchCorner({ flip, className = '' }: { flip?: boolean; className?: string }) {
  return (
    <div className={`absolute ${className}`} style={{ width: 130, height: 104 }}>
      <svg
        width="130" height="104" viewBox="0 0 130 104" aria-hidden="true"
        style={flip ? { transform: 'scaleX(-1)' } : undefined}
      >
        <path d="M6 98 C 36 80, 58 70, 86 52 S 118 28, 124 6" fill="none" stroke="#9a7660" strokeWidth="4" strokeLinecap="round" opacity="0.55" />
        <path d="M54 74 C 70 68, 84 60, 96 50" fill="none" stroke="#9a7660" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
        <path d="M24 88 C 36 82, 46 78, 56 72" fill="none" stroke="#9a7660" strokeWidth="3" strokeLinecap="round" opacity="0.4" />
      </svg>
      <PxBlossom5 className="absolute" style={{ left: 108, top: -2 }} px={2.4} />
      <PxBlossom className="absolute" style={{ left: 84, top: 26 }} px={1.8} />
      <PxBlossom5 className="absolute" style={{ left: 60, top: 48 }} px={1.6} />
      <PxLeaf className="absolute" style={{ left: 102, top: 52 }} px={1.6} />
      <PxLeaf className="absolute" style={{ left: 42, top: 74 }} px={1.5} />
      <PxLeaf className="absolute" style={{ left: 26, top: 86 }} px={1.4} />
      <PxPetal className="absolute opacity-80" style={{ left: 74, top: 66, transform: 'rotate(35deg)' }} px={1.4} />
    </div>
  );
}

function SakuraEdge() {
  return (
    <>
      <BranchCorner className="-left-3 -top-3" />
      {/* top-right: blossom cluster + ribbon */}
      <div className="absolute -top-2 right-2 flex items-start gap-1">
        <PxBlossom5 px={2} className="opacity-95" />
        <PxBlossom small px={1.6} className="mt-3 opacity-90" />
      </div>
      {/* bottom-left: floral sticker composition overlapping corner */}
      <div className="absolute -bottom-3 -left-2 flex items-end">
        <PxBlossom5 px={2.6} />
        <PxBlossom px={1.8} className="-ml-1.5 opacity-95" style={{ transform: 'translateY(-5px)' }} />
        <PxPetal px={1.5} className="ml-0.5 opacity-80" style={{ transform: 'rotate(45deg)' }} />
      </div>
      <div className="absolute" style={{ left: -6, bottom: -8, transform: 'rotate(-30deg)' }}>
        <WashiTape width={40} color="rgba(244,183,203,0.55)" rotate={0} />
      </div>
      {/* bottom-right: keep clear for mascot — only tiny petals */}
      <PxPetal px={1.4} className="absolute opacity-60" style={{ right: 22, bottom: 6, transform: 'rotate(-30deg)' }} />
      <PxPetal px={1.2} className="absolute opacity-50" style={{ right: 34, bottom: 2, transform: 'rotate(60deg)' }} />
      {/* washi along top edge */}
      <div className="absolute left-[22%] -top-1" style={{ transform: 'rotate(-5deg)' }}>
        <WashiTape width={72} color="rgba(244,183,203,0.45)" rotate={0} />
      </div>
      {/* Phase 4.1: petals drifting near the upper-right corner */}
      <SakuraCornerPetals />
    </>
  );
}

function CafeEdge() {
  const ambient = useAmbientAnimations();
  return (
    <>
      {/* top-left: steaming mug + croissant café scene */}
      <div className="absolute -left-2 -top-4 flex items-end">
        <div className="relative mr-1">
          {ambient && (
            <PxSteam px={1.5} className="pp-steam-rise absolute -top-4 left-1/2 -translate-x-1/2" style={{ animation: 'pp-steam-rise 2.8s ease-out infinite' }} />
          )}
          <PxMug px={3.1} />
        </div>
        <PxCroissant px={2} className="mb-1" />
      </div>
      {/* top-right: hanging café sign */}
      <PxCafeSign px={2.4} className="absolute -top-1 right-3" />
      {/* bottom-left: cookie + donut + washi */}
      <div className="absolute -bottom-4 -left-2 flex items-end">
        <PxCookie px={2.6} />
        <PxDonut px={2.1} className="-ml-1.5 opacity-95" />
      </div>
      <div className="absolute" style={{ left: -8, bottom: -6, transform: 'rotate(24deg)' }}>
        <WashiTape width={44} color="rgba(210,163,81,0.5)" rotate={0} />
      </div>
      {/* bottom-right: tiny bean accent only (mascot zone) */}
      <PxBean px={1.6} className="absolute opacity-60" style={{ right: 24, bottom: 8, transform: 'rotate(-25deg)' }} />
      {/* gingham tape across top edge */}
      <div
        className="absolute left-[30%] -top-1.5 h-[14px] w-20 opacity-50"
        style={{
          transform: 'rotate(-4deg)',
          background: `repeating-linear-gradient(0deg, var(--tpl-cafe-accent, #b28e72) 0 4px, transparent 4px 8px), repeating-linear-gradient(90deg, var(--tpl-cafe-accent, #b28e72) 0 4px, transparent 4px 8px)`,
          borderRadius: 2,
        }}
      />
      {/* Phase 4.1: steaming cup + saucer on the bottom-left corner */}
      <CafeCupSteam />
    </>
  );
}

function CloudEdge() {
  return (
    <>
      {/* top-left: cloud cluster */}
      <div className="absolute -left-4 -top-3 flex items-end">
        <PxCloud2 px={2.9} />
        <PxCloud px={1.6} className="-ml-2 opacity-90" style={{ transform: 'translateY(4px)' }} />
      </div>
      {/* top-right: hanging star + crescent moon */}
      <div className="absolute -top-2 right-3 flex flex-col items-center">
        <PxHangStar px={1.6} />
        <PxMoon2 px={2.2} className="-mt-1" />
        <PxStar4 px={1.4} className="absolute -right-3 top-2 opacity-80" />
      </div>
      {/* bottom-left: sleepy cloud + star */}
      <div className="absolute -bottom-4 -left-2 flex items-end">
        <PxSleepyCloud px={3.1} />
        <PxStar px={1.4} className="ml-0.5 opacity-90" style={{ transform: 'translateY(-4px)' }} />
      </div>
      {/* bottom-right: sparkles only (mascot zone) */}
      <PxSparkle px={1.5} className="absolute opacity-60" style={{ right: 26, bottom: 8 }} />
      <PxStar4 px={1.6} className="absolute opacity-50" style={{ right: 12, bottom: 14 }} />
      {/* drifting cloud accent on the edge */}
      <div className="absolute -top-2 left-[38%] opacity-70" style={{ animation: 'pp-cloud-drift 30s ease-in-out infinite alternate' }}>
        <PxCloud px={1.8} />
      </div>
      {/* Phase 4.1: small floating cloud + twinkling stars, top-left */}
      <CloudEdgeFloat />
    </>
  );
}

function VintageEdge() {
  return (
    <>
      {/* top-left: botanical pressed-flower composition */}
      <div className="absolute -left-3 -top-3 flex items-end">
        <PxBotanical px={3.1} />
        <PxPressedFlower px={1.8} className="-ml-1.5 opacity-95" style={{ transform: 'translateY(-4px)' }} />
      </div>
      {/* top-right: stamp + ribbon bookmark */}
      <div className="absolute -top-1 right-3 flex items-start gap-1">
        <PxStamp px={2.2} className="rotate-6" />
        <PxRibbon px={1.6} className="mt-2 opacity-90" />
      </div>
      {/* bottom-left: pressed flowers (the animated envelope scene owns the corner) */}
      <div className="absolute -bottom-4 left-16 flex items-end">
        <PxPressedFlower px={1.8} className="opacity-85" />
        <PxLeaf px={1.5} className="-ml-1 opacity-75" />
      </div>
      {/* bottom-right: small book + ribbon (mascot-adjacent, kept low) */}
      <PxBook px={2.1} className="absolute opacity-80" style={{ right: 30, bottom: 10 }} />
      <PxRibbon px={1.4} className="absolute opacity-60" style={{ right: 14, bottom: 16 }} />
      {/* lace along top edge */}
      <LaceStrip width={140} color="rgba(179,154,105,0.5)" className="absolute left-[30%] -top-0.5" />
      {/* Phase 4.1: envelope opens, letter emerges — bottom-left */}
      <VintageLetterScene />
    </>
  );
}

function MinimalEdge({ accent }: { accent: string }) {
  return (
    <>
      <PxFlower px={2.4} className="absolute -left-2 -top-2 opacity-80" />
      <PxStar4 px={1.6} className="absolute -top-1 right-4 opacity-75" />
      <PxHeart px={2.1} className="absolute -bottom-2 -left-1 opacity-75" />
      <PxSparkle px={1.6} className="absolute -bottom-1 right-5 opacity-70" />
      <div className="absolute left-[34%] -top-1.5" style={{ transform: 'rotate(-6deg)' }}>
        <WashiTape width={56} color={`${accent}66`} rotate={0} />
      </div>
      {/* Phase 4.1: subtle animated accents (sparkle + heart, accent-tinted) */}
      <MinimalAmbientAccents accent={accent} />
    </>
  );
}

const EDGE_SETS: Record<Decor, (p: { accent: string }) => ReactNode> = {
  petals: () => <SakuraEdge />,
  cafe: () => <CafeEdge />,
  clouds: () => <CloudEdge />,
  vintage: () => <VintageEdge />,
  minimal: ({ accent }) => <MinimalEdge accent={accent} />,
};

/** Corner/edge stickers rendered ABOVE the paper so they can overlap its boundary. */
export function PaperEdgeDecor({ decor, accent, compact }: { decor: Decor; accent: string; compact?: boolean }) {
  if (compact) return null;
  const Set = EDGE_SETS[decor];
  return (
    <div className="pointer-events-none absolute -inset-4 z-20" aria-hidden="true">
      <Set accent={accent} />
    </div>
  );
}

/* ============================ SHEET / DIALOG ============================ */

/**
 * Small stationery vignettes pinned inside BottomSheet panels.
 * Positions assume the standard sheet header (~64px); sprites stay in the
 * side gutters so they never cover titles, options or the close button.
 */
export type SheetDecorVariant =
  | 'template' | 'font' | 'sound' | 'color' | 'stationery' | 'archive'
  | 'calendar' | 'space' | 'settings' | 'reflections' | 'trash' | 'entry'
  | 'sticker' | 'tags' | 'presets';

function SheetVignette({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`absolute ${className}`}>{children}</div>;
}

const SHEET_DECORS: Record<SheetDecorVariant, () => ReactNode> = {
  template: () => (
    <>
      <SheetVignette className="left-4 top-[70px] opacity-80"><PxNotebook px={2.2} /></SheetVignette>
      <SheetVignette className="right-4 top-[120px] opacity-70"><PxBlossom5 px={1.8} /></SheetVignette>
      <SheetVignette className="right-5 bottom-4 opacity-60"><PxPaperclip px={1.8} style={{ transform: 'rotate(35deg)' }} /></SheetVignette>
      <SheetVignette className="left-5 bottom-3 opacity-60"><PxStar4 px={1.6} /></SheetVignette>
    </>
  ),
  font: () => (
    <>
      <SheetVignette className="left-4 top-[70px] opacity-80"><PxPencil px={2.2} /></SheetVignette>
      <SheetVignette className="right-4 top-[110px] opacity-70"><PxOpenBook px={1.8} /></SheetVignette>
      <SheetVignette className="right-5 bottom-4 opacity-60"><PxInkBottle px={1.8} /></SheetVignette>
      <SheetVignette className="left-5 bottom-3 opacity-60"><PxPaperclip px={1.6} style={{ transform: 'rotate(-30deg)' }} /></SheetVignette>
    </>
  ),
  sound: () => (
    <>
      <SheetVignette className="left-4 top-[70px] opacity-80"><PxHeadphones px={2.2} /></SheetVignette>
      <SheetVignette className="right-4 top-[112px] opacity-70"><PxMusicNote px={1.9} /></SheetVignette>
      <SheetVignette className="right-5 bottom-4 opacity-60"><PxRadio px={1.7} /></SheetVignette>
      <SheetVignette className="left-5 bottom-3 opacity-60"><PxCloud2 px={1.7} /></SheetVignette>
    </>
  ),
  color: () => (
    <>
      <SheetVignette className="left-4 top-[70px] opacity-80"><PxPalette px={2.2} /></SheetVignette>
      <SheetVignette className="right-4 top-[112px] opacity-70"><PxBrush px={1.9} /></SheetVignette>
      <SheetVignette className="right-5 bottom-4 opacity-60"><PxStar4 px={1.7} /></SheetVignette>
      <SheetVignette className="left-5 bottom-3 opacity-60"><PxFlower px={1.7} /></SheetVignette>
    </>
  ),
  stationery: () => (
    <>
      <SheetVignette className="left-4 top-[70px] opacity-80"><PxOpenBook px={2.2} /></SheetVignette>
      <SheetVignette className="right-4 top-[112px] opacity-70"><PxPencil px={1.9} /></SheetVignette>
      <SheetVignette className="right-5 bottom-4 opacity-60"><PxHeart px={1.7} /></SheetVignette>
      <SheetVignette className="left-5 bottom-3 opacity-60"><PxStar4 px={1.6} /></SheetVignette>
    </>
  ),
  archive: () => (
    <>
      <SheetVignette className="left-4 top-[70px] opacity-80"><PxBook px={2.2} /></SheetVignette>
      <SheetVignette className="right-4 top-[110px] opacity-70"><PxRibbon px={1.9} /></SheetVignette>
      <SheetVignette className="right-5 bottom-4 opacity-60"><PxNotebook px={1.7} /></SheetVignette>
      <SheetVignette className="left-5 bottom-3 opacity-60"><PxPaperclip px={1.6} style={{ transform: 'rotate(30deg)' }} /></SheetVignette>
    </>
  ),
  calendar: () => (
    <>
      <SheetVignette className="left-4 top-[70px] opacity-80"><PxCalendar px={2.2} /></SheetVignette>
      <SheetVignette className="right-4 top-[110px] opacity-70"><PxFlower px={1.9} /></SheetVignette>
      <SheetVignette className="right-5 bottom-4 opacity-60"><PxStar4 px={1.6} /></SheetVignette>
      <SheetVignette className="left-5 bottom-3 opacity-60"><PxBlossom small px={1.6} /></SheetVignette>
    </>
  ),
  space: () => (
    <>
      <SheetVignette className="left-4 top-[70px] opacity-80"><PxHeart px={2.2} /></SheetVignette>
      <SheetVignette className="right-4 top-[112px] opacity-70"><PxRibbon px={1.9} /></SheetVignette>
      <SheetVignette className="right-5 bottom-4 opacity-60"><PxFlower px={1.7} /></SheetVignette>
      <SheetVignette className="left-5 bottom-3 opacity-60"><PxStar4 px={1.6} /></SheetVignette>
    </>
  ),
  settings: () => (
    <>
      <SheetVignette className="left-4 top-[70px] opacity-70"><PxPencil px={2} /></SheetVignette>
      <SheetVignette className="right-4 top-[112px] opacity-60"><PxSparkle px={1.7} /></SheetVignette>
    </>
  ),
  reflections: () => (
    <>
      <SheetVignette className="left-4 top-[70px] opacity-80"><PxSleepyCloud px={2.5} /></SheetVignette>
      <SheetVignette className="right-4 top-[112px] opacity-70"><PxStar px={1.8} /></SheetVignette>
      <SheetVignette className="right-5 bottom-4 opacity-60"><PxFlower px={1.7} /></SheetVignette>
      <SheetVignette className="left-5 bottom-3 opacity-60"><PxSparkle px={1.6} /></SheetVignette>
    </>
  ),
  trash: () => (
    <>
      <SheetVignette className="left-4 top-[70px] opacity-80"><PxPaperclip px={2} style={{ transform: 'rotate(-35deg)' }} /></SheetVignette>
      <SheetVignette className="right-4 top-[110px] opacity-70"><PxPencil px={1.8} /></SheetVignette>
      <SheetVignette className="right-5 bottom-4 opacity-60"><PxOpenBook px={1.7} /></SheetVignette>
      <SheetVignette className="left-5 bottom-3 opacity-60"><PxPencil px={1.6} /></SheetVignette>
    </>
  ),
  entry: () => (
    <>
      <SheetVignette className="left-4 top-[70px] opacity-80"><PxOpenBook px={2.2} /></SheetVignette>
      <SheetVignette className="right-4 top-[112px] opacity-70"><PxHeart px={1.9} /></SheetVignette>
      <SheetVignette className="right-5 bottom-4 opacity-60"><PxStar4 px={1.7} /></SheetVignette>
      <SheetVignette className="left-5 bottom-3 opacity-60"><PxFlower px={1.6} /></SheetVignette>
    </>
  ),
  sticker: () => (
    <>
      <SheetVignette className="left-4 top-[70px] opacity-80"><PxFlower px={2.2} /></SheetVignette>
      <SheetVignette className="right-4 top-[110px] opacity-70"><PxBlossom5 px={1.9} /></SheetVignette>
      <SheetVignette className="right-5 bottom-4 opacity-60"><PxStar px={1.8} /></SheetVignette>
      <SheetVignette className="left-5 bottom-3 opacity-60"><PxSparkle px={1.6} /></SheetVignette>
    </>
  ),
  tags: () => (
    <>
      <SheetVignette className="left-4 top-[70px] opacity-80"><PxRibbon px={2.2} /></SheetVignette>
      <SheetVignette className="right-4 top-[112px] opacity-70"><PxHeart px={1.9} /></SheetVignette>
      <SheetVignette className="right-5 bottom-4 opacity-60"><PxFlower px={1.7} /></SheetVignette>
      <SheetVignette className="left-5 bottom-3 opacity-60"><PxStar4 px={1.6} /></SheetVignette>
    </>
  ),
  presets: () => (
    <>
      <SheetVignette className="left-4 top-[70px] opacity-80"><PxNotebook px={2.2} /></SheetVignette>
      <SheetVignette className="right-4 top-[112px] opacity-70"><PxPalette px={1.9} /></SheetVignette>
      <SheetVignette className="right-5 bottom-4 opacity-60"><PxStar4 px={1.7} /></SheetVignette>
      <SheetVignette className="left-5 bottom-3 opacity-60"><PxPaperclip px={1.6} style={{ transform: 'rotate(35deg)' }} /></SheetVignette>
    </>
  ),
};

/** Render a themed vignette inside a BottomSheet via its `decor` prop. */
export function SheetDecor({ variant }: { variant: SheetDecorVariant }) {
  const Vignette = SHEET_DECORS[variant];
  return <Vignette />;
}
