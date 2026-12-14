import type { ReactNode } from 'react';
import { TemplateBackdrop, resolvePalette, type PaletteOverride } from './TemplateBackdrop';
import { templateById, type TemplateId, type WritingTemplate } from '../../domain/constants/templates';
import { LaceStrip, WashiTape } from '../decorations/Decorations';
import {
  PxBlossom, PxBlossom5, PxPetal, PxLeaf, PxButterfly,
  PxMug, PxSteam, PxCroissant, PxCookie, PxBean, PxCafeSign,
  PxCloud2, PxSleepyCloud, PxMoon2, PxHangStar, PxStar4, PxStar, PxSparkle,
  PxEnvelope, PxSeal, PxPressedFlower, PxStamp, PxRibbon,
  PxFlower, PxHeart, PxPaperclip, PxPencil, PxNotebook,
} from './pixel';

/**
 * Illustrated miniature diary scene for template selection cards.
 * Each template gets a dedicated composition — recognizable theme sprites
 * around a mini paper — so cards differ even without their names.
 */

function MiniPaper({ palette }: { palette: WritingTemplate['palette'] }) {
  return (
    <div
      className="absolute left-1/2 top-1/2 h-[68%] w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-[4px] shadow-sm"
      style={{ background: palette.paper, border: `1px solid ${palette.accent}66` }}
    >
      {/* fake writing lines */}
      <div className="mx-auto mt-[18%] h-[3px] w-[70%] rounded-full" style={{ background: `${palette.ink}33` }} />
      <div className="mx-auto mt-[3px] h-[3px] w-[82%] rounded-full" style={{ background: `${palette.ink}26` }} />
      <div className="mx-auto mt-[3px] h-[3px] w-[55%] rounded-full" style={{ background: `${palette.ink}1f` }} />
    </div>
  );
}

function SakuraScene() {
  return (
    <>
      {/* blossom branch across the top-left of the paper */}
      <svg className="absolute left-[4%] top-[6%]" width="86" height="52" viewBox="0 0 86 52" aria-hidden="true">
        <path d="M4 48 C 26 38, 44 32, 62 20 S 80 8, 84 2" fill="none" stroke="#9a7660" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
        <path d="M40 30 C 50 26, 58 22, 66 16" fill="none" stroke="#9a7660" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
      </svg>
      <PxBlossom5 className="absolute" style={{ left: '58%', top: '4%' }} px={2.6} />
      <PxBlossom className="absolute" style={{ left: '70%', top: '16%' }} px={2} />
      <PxBlossom5 className="absolute" style={{ left: '46%', top: '20%' }} px={1.8} />
      <PxLeaf className="absolute" style={{ left: '64%', top: '26%' }} px={1.6} />
      {/* ribbon bow top-right */}
      <PxButterfly className="absolute" style={{ right: '10%', top: '12%' }} px={2.2} />
      {/* falling petals */}
      <PxPetal className="absolute opacity-80" style={{ left: '14%', top: '58%', transform: 'rotate(30deg)' }} px={1.6} />
      <PxPetal className="absolute opacity-70" style={{ right: '16%', top: '48%', transform: 'rotate(-35deg)' }} px={1.4} />
      <PxBlossom small className="absolute opacity-70" style={{ left: '24%', top: '30%' }} px={1.6} />
      {/* washi on paper corner */}
      <div className="absolute" style={{ left: '30%', bottom: '8%', transform: 'rotate(-14deg)' }}>
        <WashiTape width={40} color="rgba(244,183,203,0.55)" rotate={0} />
      </div>
    </>
  );
}

function CafeScene() {
  return (
    <>
      {/* steaming mug + croissant, top-left */}
      <div className="absolute left-[5%] top-[8%] flex items-end">
        <div className="relative mr-1">
          <PxSteam className="pp-steam-rise absolute -top-3 left-1/2 -translate-x-1/2" style={{ animation: 'pp-steam-rise 2.6s ease-out infinite' }} px={1.6} />
          <PxMug px={2.8} />
        </div>
        <PxCroissant px={2} className="mb-0.5" />
      </div>
      {/* café sign top-right */}
      <PxCafeSign className="absolute" style={{ right: '8%', top: '6%' }} px={2.2} />
      {/* beans + cookie accents */}
      <PxBean className="absolute opacity-70" style={{ left: '16%', top: '52%', transform: 'rotate(-20deg)' }} px={1.6} />
      <PxCookie className="absolute opacity-75" style={{ right: '14%', top: '56%' }} px={1.8} />
      <PxBean className="absolute opacity-60" style={{ right: '26%', top: '40%', transform: 'rotate(30deg)' }} px={1.4} />
      {/* gingham strip along bottom */}
      <div
        className="absolute bottom-[6%] left-[8%] h-[12px] w-[34%] opacity-45"
        style={{
          transform: 'rotate(-3deg)',
          background: `repeating-linear-gradient(0deg, #b28e72 0 4px, transparent 4px 8px), repeating-linear-gradient(90deg, #b28e72 0 4px, transparent 4px 8px)`,
          borderRadius: 2,
        }}
      />
      {/* washi on paper */}
      <div className="absolute" style={{ right: '30%', top: '10%', transform: 'rotate(12deg)' }}>
        <WashiTape width={34} color="rgba(210,163,81,0.5)" rotate={0} />
      </div>
    </>
  );
}

function CloudScene() {
  return (
    <>
      {/* cloud cluster top-left */}
      <div className="absolute left-[4%] top-[6%] flex items-end">
        <PxCloud2 px={2.8} />
        <PxCloud2 px={1.6} className="-ml-2 opacity-90" style={{ transform: 'translateY(5px)' }} />
      </div>
      {/* moon + hanging stars top-right */}
      <div className="absolute right-[8%] top-[4%] flex flex-col items-center">
        <PxHangStar px={1.6} />
        <PxMoon2 px={2.4} className="-mt-0.5" />
      </div>
      <PxStar4 className="absolute opacity-85" style={{ right: '22%', top: '16%' }} px={1.8} />
      <PxStar className="absolute opacity-70" style={{ left: '20%', top: '14%' }} px={1.6} />
      {/* sleepy cloud bottom-left */}
      <div className="absolute bottom-[8%] left-[6%] flex items-end">
        <PxSleepyCloud px={2.4} />
        <PxStar px={1.5} className="ml-0.5 opacity-90" style={{ transform: 'translateY(-3px)' }} />
      </div>
      {/* sparkles */}
      <PxSparkle className="absolute opacity-70" style={{ right: '18%', bottom: '14%' }} px={1.6} />
      <PxStar4 className="absolute opacity-60" style={{ left: '34%', top: '8%' }} px={1.4} />
    </>
  );
}

function VintageScene() {
  return (
    <>
      {/* lace along the top */}
      <LaceStrip width={120} color="rgba(179,154,105,0.55)" className="absolute left-[16%] top-[5%]" />
      {/* botanical top-left */}
      <PxPressedFlower className="absolute" style={{ left: '8%', top: '18%' }} px={2.2} />
      <PxPressedFlower className="absolute opacity-80" style={{ left: '16%', top: '26%' }} px={1.6} />
      {/* stamp + ribbon top-right */}
      <PxStamp className="absolute rotate-6" style={{ right: '10%', top: '10%' }} px={2.4} />
      <PxRibbon className="absolute opacity-90" style={{ right: '22%', top: '16%' }} px={1.8} />
      {/* envelope + seal bottom-left */}
      <div className="absolute bottom-[8%] left-[6%] flex items-end">
        <PxEnvelope px={2.6} />
        <PxSeal px={1.7} className="-ml-2" style={{ transform: 'translateY(2px)' }} />
      </div>
      {/* ink bottle accent */}
      <PxSparkle className="absolute opacity-50" style={{ right: '16%', bottom: '12%' }} px={1.5} />
    </>
  );
}

function MinimalScene({ accent }: { accent: string }) {
  return (
    <>
      <PxNotebook className="absolute" style={{ left: '7%', top: '12%' }} px={2} />
      <PxPencil className="absolute" style={{ right: '10%', top: '10%', transform: 'rotate(20deg)' }} px={1.8} />
      <PxFlower className="absolute opacity-75" style={{ left: '14%', bottom: '10%' }} px={2} />
      <PxStar4 className="absolute opacity-70" style={{ right: '18%', bottom: '14%' }} px={1.7} />
      <PxHeart className="absolute opacity-60" style={{ right: '8%', top: '34%' }} px={1.6} />
      <PxPaperclip className="absolute opacity-55" style={{ left: '30%', top: '8%', transform: 'rotate(-30deg)' }} px={1.5} />
      <div className="absolute" style={{ left: '38%', bottom: '7%', transform: 'rotate(-8deg)' }}>
        <WashiTape width={36} color={`${accent}66`} rotate={0} />
      </div>
    </>
  );
}

const SCENES: Record<WritingTemplate['decor'], (p: { accent: string }) => ReactNode> = {
  petals: () => <SakuraScene />,
  cafe: () => <CafeScene />,
  clouds: () => <CloudScene />,
  vintage: () => <VintageScene />,
  minimal: ({ accent }) => <MinimalScene accent={accent} />,
};

export function TemplatePreview({
  templateId,
  palette: paletteOverride,
  className = '',
}: {
  templateId: TemplateId;
  palette?: PaletteOverride;
  className?: string;
}) {
  const template = templateById(templateId);
  const palette = resolvePalette(template, paletteOverride);
  const Scene = SCENES[template.decor];

  return (
    <div
      className={`pointer-events-none relative overflow-hidden rounded-[var(--pp-radius-sm)] border border-[var(--pp-line)] ${className}`}
      style={{ height: 92 }}
      aria-hidden="true"
    >
      <TemplateBackdrop templateId={templateId} palette={paletteOverride} decor={false} className="absolute inset-0" />
      <MiniPaper palette={palette} />
      <Scene accent={palette.accent} />
    </div>
  );
}
