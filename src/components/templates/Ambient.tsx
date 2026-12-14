import type { CSSProperties, ReactNode } from 'react';
import { useAmbientAnimations } from '../../app/state/DiaryContext';
import {
  PxBlossom, PxCloud2, PxCoffeeCup, PxCookie, PxEnvelope, PxHeart,
  PxLetter, PxPetal, PxSeal, PxSparkle, PxStar4, PxSteam,
} from './pixel';

/**
 * Phase 4.1 — ambient animated decorative layers.
 *
 * Every scene is transform/opacity-only CSS animation, pointer-events-none,
 * aria-hidden, confined to paper-edge corners. Stationary artwork (cup,
 * envelope, cloud) renders even when animations are disabled — only the
 * moving layer is gated by the ambient setting / reduced-motion.
 */

function Anim({ children, className = '', style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  const ambient = useAmbientAnimations();
  if (!ambient) return null;
  return (
    <div className={`pointer-events-none absolute ${className}`} style={style} aria-hidden="true">
      {children}
    </div>
  );
}

/* ── Sakura: 2–3 petals detach near the upper-right paper corner ── */
const SAKURA_PETALS = [
  { left: '30%', top: '8%', dur: '7s', delay: '0s', size: 1.7 },
  { left: '62%', top: '0%', dur: '8s', delay: '2.6s', size: 1.4 },
  { left: '82%', top: '14%', dur: '9s', delay: '5.1s', size: 1.5 },
];

export function SakuraCornerPetals() {
  return (
    <Anim className="right-0 top-0 h-[130px] w-[110px]">
      {SAKURA_PETALS.map((p, i) => (
        <div
          key={i}
          className="absolute"
          style={{ left: p.left, top: p.top, animation: `pp-petal-fall ${p.dur} linear ${p.delay} infinite` }}
        >
          {i === 1 ? <PxBlossom small px={p.size} /> : <PxPetal px={p.size} />}
        </div>
      ))}
    </Anim>
  );
}

/* ── Cozy Café: steaming cup + saucer on the bottom-left paper corner ── */
const STEAM_TRAILS = [
  { delay: '0s', dur: '3.4s' },
  { delay: '1.2s', dur: '4.1s' },
  { delay: '2.3s', dur: '3.7s' },
];

export function CafeCupSteam() {
  const ambient = useAmbientAnimations();
  return (
    <div className="pointer-events-none absolute bottom-0 left-0 h-[96px] w-[120px]" aria-hidden="true">
      {/* stationary cup + saucer + cookie — always visible */}
      <div className="absolute bottom-0 left-0">
        <PxCoffeeCup px={3.2} />
      </div>
      <div className="absolute bottom-1 right-0 opacity-80">
        <PxCookie px={1.6} />
      </div>
      {/* animated steam trails — only while ambient motion is on */}
      {ambient && (
        <div className="absolute bottom-[54px] left-[18px] flex gap-1.5">
          {STEAM_TRAILS.map((s, i) => (
            <PxSteam
              key={i}
              px={1.5}
              className="pp-steam-rise"
              style={{ animation: `pp-steam-rise ${s.dur} ease-out ${s.delay} infinite`, opacity: 0 }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Cloud Journal: small cloud floats near the border, stars twinkle ── */
export function CloudEdgeFloat() {
  const ambient = useAmbientAnimations();
  return (
    <div className="pointer-events-none absolute left-0 top-0 h-[90px] w-[130px]" aria-hidden="true">
      <div
        className="absolute left-0 top-0"
        style={ambient ? { animation: 'pp-cloud-float 10s ease-in-out infinite' } : undefined}
      >
        <PxCloud2 px={2.4} />
      </div>
      {ambient && (
        <>
          <div className="absolute right-1 top-2" style={{ animation: 'pp-twinkle-soft 3.4s ease-in-out infinite' }}>
            <PxStar4 px={1.6} />
          </div>
          <div className="absolute right-6 top-7" style={{ animation: 'pp-twinkle-soft 4.6s ease-in-out 1.1s infinite' }}>
            <PxSparkle px={1.4} />
          </div>
        </>
      )}
    </div>
  );
}

/* ── Vintage Bloom: envelope opens, letter emerges, closes — ~9s cycle ── */
export function VintageLetterScene() {
  const ambient = useAmbientAnimations();
  return (
    <div className="pointer-events-none absolute bottom-0 left-0 h-[120px] w-[130px]" aria-hidden="true">
      {/* letter rises from behind the envelope — animated layer only */}
      {ambient && (
        <div
          className="absolute bottom-[30px] left-[16px]"
          style={{ animation: 'pp-letter-rise 9s ease-in-out infinite', zIndex: 0 }}
        >
          <PxLetter px={2.4} />
        </div>
      )}
      {/* stationary envelope + wax seal — always visible */}
      <div className="absolute bottom-0 left-0" style={{ zIndex: 1 }}>
        <PxEnvelope px={3} />
      </div>
      <div className="absolute bottom-[10px] left-[42px]" style={{ zIndex: 2 }}>
        <PxSeal px={1.7} />
      </div>
    </div>
  );
}

/* ── Adaptive Diary / My Color: one or two subtle animated accents ── */
export function MinimalAmbientAccents({ accent }: { accent: string }) {
  return (
    <>
      <Anim className="right-0 top-0 h-[70px] w-[70px]">
        <div className="absolute right-1 top-1" style={{ animation: 'pp-twinkle 3.6s ease-in-out infinite' }}>
          <PxSparkle px={2} />
        </div>
      </Anim>
      <Anim className="bottom-0 left-0 h-[70px] w-[70px]">
        <div className="absolute bottom-2 left-2" style={{ animation: 'pp-heart-float 6.5s ease-in-out infinite' }}>
          <PxHeart px={1.8} />
        </div>
        {/* accent-tinted diamond — harmonizes with My Color / palette accent */}
        <div
          className="absolute bottom-6 left-9 h-1.5 w-1.5 rotate-45"
          style={{ background: accent, opacity: 0.8, animation: 'pp-twinkle-soft 4.2s ease-in-out 0.8s infinite' }}
        />
      </Anim>
    </>
  );
}
