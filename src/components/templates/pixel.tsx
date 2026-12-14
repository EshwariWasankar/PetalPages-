import type { CSSProperties } from 'react';

/**
 * Original pixel-art sprites for template decoration.
 * Each sprite is a character grid rendered as crisp SVG rects — no remote
 * assets, consistent pixel scale across the app.
 */

type Palette = Record<string, string>;

interface SpriteProps {
  /** Screen size of one pixel cell */
  px?: number;
  className?: string;
  style?: CSSProperties;
}

function Sprite({ art, pal, px = 3, className, style }: SpriteProps & { art: string[]; pal: Palette }) {
  const h = art.length;
  const w = art[0].length;
  const rects: React.ReactNode[] = [];
  art.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      const fill = pal[ch];
      if (fill) rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={1.04} height={1.04} fill={fill} />);
    });
  });
  return (
    <svg
      width={w * px}
      height={h * px}
      viewBox={`0 0 ${w} ${h}`}
      shapeRendering="crispEdges"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {rects}
    </svg>
  );
}

/* ---------------- Sakura ---------------- */

const blossomPal: Palette = { p: '#f0a4bb', d: '#d97f9b', y: '#f6d98a' };
const BLOSSOM = [
  '..ppp..',
  '.ppppp.',
  'pppyppp',
  'pppyppp',
  '.ppppp.',
  '..ppp..',
];

const BLOSSOM_SMALL = [
  '.ppp.',
  'pyypp',
  'ppppp',
  '.ppp.',
];

export function PxBlossom({ px = 3, small = false, className, style }: SpriteProps & { small?: boolean }) {
  return <Sprite art={small ? BLOSSOM_SMALL : BLOSSOM} pal={blossomPal} px={px} className={className} style={style} />;
}

const LEAF_PAL: Palette = { g: '#8fbf7f', l: '#b5d69b' };
const LEAF = [
  '...g.',
  '..glg',
  '.glgg',
  'glgg.',
  '.gg..',
];

export function PxLeaf({ px = 3, className, style }: SpriteProps) {
  return <Sprite art={LEAF} pal={LEAF_PAL} px={px} className={className} style={style} />;
}

const BUTTERFLY_PAL: Palette = { p: '#e58aa0', w: '#ffffff', b: '#5c5560' };
const BUTTERFLY = [
  'pp.....pp',
  'ppp...ppp',
  'pppp.pppp',
  '.pppbppp.',
  '..ppbpp..',
  '...pbp...',
  'p..b..b..p',
];

export function PxButterfly({ px = 3, className, style }: SpriteProps) {
  return <Sprite art={BUTTERFLY} pal={BUTTERFLY_PAL} px={px} className={className} style={style} />;
}

/* ---------------- Cafe ---------------- */

const COFFEE_PAL: Palette = { c: '#b28e72', d: '#8a6a52', k: '#5d4634', s: '#e8d5c0' };
const COFFEE = [
  '............',
  '...kkkkkk...',
  '..kcccccck..',
  '.kcccccccchh',
  '.kcccccccchh',
  '.kccccccck..',
  '.kccccccck..',
  '..kkkkkkkk..',
  '.ssssssssss.',
];

const STEAM_PAL: Palette = { w: 'rgba(255,255,255,0.85)' };
const STEAM = [
  'w...w',
  '.w.w.',
  'w...w',
  '.w.w.',
  'w...w',
];

export function PxCoffee({ px = 3, className, style }: SpriteProps) {
  return <Sprite art={COFFEE} pal={COFFEE_PAL} px={px} className={className} style={style} />;
}

export function PxSteam({ px = 3, className, style }: SpriteProps) {
  return <Sprite art={STEAM} pal={STEAM_PAL} px={px} className={className} style={style} />;
}

const CROISSANT_PAL: Palette = { c: '#d9a066', d: '#b57f45', w: '#f2d3a7' };
const CROISSANT = [
  '.....cc.....',
  '...ccbccc...',
  '..ccbccdcc..',
  '.ccccdccccc.',
  'cccwccccccdc',
  '.ccccdccccc.',
  '..ccbccdcc..',
  '...ccbccc...',
  '.....cc.....',
];

export function PxCroissant({ px = 3, className, style }: SpriteProps) {
  return <Sprite art={CROISSANT} pal={CROISSANT_PAL} px={px} className={className} style={style} />;
}

const COOKIE_PAL: Palette = { c: '#c99a63', d: '#a97a45', w: '#5d4634' };
const COOKIE = [
  '..cccc..',
  '.cccccc.',
  'cwccccwc',
  'ccccwccc',
  'cwcwccwc',
  '.cccccc.',
  '..cccc..',
];

export function PxCookie({ px = 3, className, style }: SpriteProps) {
  return <Sprite art={COOKIE} pal={COOKIE_PAL} px={px} className={className} style={style} />;
}

const BEAN_PAL: Palette = { c: '#6f5138', d: '#4a3826' };
const BEAN = [
  '..cc..',
  '.cddc.',
  'cddddc',
  'cddddc',
  '.cddc.',
  '..cc..',
];

export function PxBean({ px = 2, className, style }: SpriteProps) {
  return <Sprite art={BEAN} pal={BEAN_PAL} px={px} className={className} style={style} />;
}

const POT_PAL: Palette = { m: '#9aa3ad', d: '#6f7780', k: '#4a4f55' };
const POT = [
  '....kk....',
  '...kmmk...',
  '..mmmmmm..',
  '.mmdmmmhm.',
  'mmmmmmmmmm',
  'mdmmmmmmmd',
  '.mmmmmmmm.',
  '..mmmmmm..',
  '...mmmm...',
];

export function PxPot({ px = 3, className, style }: SpriteProps) {
  return <Sprite art={POT} pal={POT_PAL} px={px} className={className} style={style} />;
}

/* ---------------- Clouds & sky ---------------- */

const CLOUD_PAL: Palette = { c: '#ffffff' };
const CLOUD = [
  '.....cccccc.....',
  '...cccccccccc...',
  '..cccccccccccc..',
  '.cccccccccccccc.',
  'cccccccccccccccc',
  'cccccccccccccccc',
];

export function PxCloud({ px = 3, className, style }: SpriteProps) {
  return <Sprite art={CLOUD} pal={CLOUD_PAL} px={px} className={className} style={style} />;
}

const MOON_PAL: Palette = { m: '#f3e3b8' };
const MOON = [
  '...mmm.',
  '..mm...',
  '.mm....',
  '.mm....',
  '.mm....',
  '..mm...',
  '...mmm.',
];

export function PxMoon({ px = 3, className, style }: SpriteProps) {
  return <Sprite art={MOON} pal={MOON_PAL} px={px} className={className} style={style} />;
}

const STAR_PAL: Palette = { s: '#f6d98a' };
const STAR = [
  '...s...',
  '..sss..',
  'sssssss',
  '..sss..',
  '...s...',
];

export function PxStar({ px = 2, className, style }: SpriteProps) {
  return <Sprite art={STAR} pal={STAR_PAL} px={px} className={className} style={style} />;
}

const SPARKLE_PAL: Palette = { s: '#ffffff' };
const SPARKLE = [
  '..s..',
  '.sss.',
  'sssss',
  '.sss.',
  '..s..',
];

export function PxSparkle({ px = 2, className, style }: SpriteProps) {
  return <Sprite art={SPARKLE} pal={SPARKLE_PAL} px={px} className={className} style={style} />;
}

/* ---------------- Vintage ---------------- */

const ENVELOPE_PAL: Palette = { p: '#f3e7d3', d: '#c9b48f', k: '#8a7a5c' };
const ENVELOPE = [
  'kkkkkkkkkkkk',
  'kddddddddddk',
  'kdppppppppdk',
  'kpdppppppdpk',
  'kppdppppdppk',
  'kpppdppdpppk',
  'kppppddppppk',
  'kppppppppppk',
  'kkkkkkkkkkkk',
];

export function PxEnvelope({ px = 3, className, style }: SpriteProps) {
  return <Sprite art={ENVELOPE} pal={ENVELOPE_PAL} px={px} className={className} style={style} />;
}

const SEAL_PAL: Palette = { r: '#b0493e', d: '#8a352c', y: '#e8b64c' };
const SEAL = [
  '..rrrr..',
  '.rrrrrr.',
  'rrryyrrr',
  'rrryyrrr',
  '.rrrrrr.',
  '..rrrr..',
];

export function PxSeal({ px = 3, className, style }: SpriteProps) {
  return <Sprite art={SEAL} pal={SEAL_PAL} px={px} className={className} style={style} />;
}

const PRESSED_PAL: Palette = { p: '#d8a7b8', d: '#b57f95', g: '#7d9b6a', l: '#a9c48c' };
const PRESSED = [
  '..ppp..',
  '.ppppp.',
  'ppdppdp',
  '...g...',
  '..gl...',
  '.glg...',
  'g.g....',
];

export function PxPressedFlower({ px = 3, className, style }: SpriteProps) {
  return <Sprite art={PRESSED} pal={PRESSED_PAL} px={px} className={className} style={style} />;
}

const BOW_PAL: Palette = { r: '#c98d7a', d: '#a96f5e', w: '#f2e3cf' };
const BOW = [
  '.rr....rr.',
  'rrr....rrr',
  'rrrrwwrrrr',
  'rrrrwwrrrr',
  '...r..r...',
  '..rr..rr..',
];

export function PxBow({ px = 3, className, style }: SpriteProps) {
  return <Sprite art={BOW} pal={BOW_PAL} px={px} className={className} style={style} />;
}

/* ================= Expanded library — Phase 1 final enhancement ================= */

/* ---------------- Sakura (detailed) ---------------- */

const BLOSSOM5_PAL: Palette = { p: '#f4a9c0', d: '#dd7f9f', l: '#fbd3df', y: '#f6d98a', w: '#fff6f8' };
const BLOSSOM5 = [
  '....p.p....',
  '...ppppp...',
  '..plppdpp..',
  '.pppddpppp.',
  'ppppyyyyppp',
  'plppyyyyppp',
  '.pppddpppp.',
  '..plppdpp..',
  '...ppppp...',
  '....p.p....',
];

/** Detailed five-petal cherry blossom (~11 cells). */
export function PxBlossom5({ px = 3, className, style }: SpriteProps) {
  return <Sprite art={BLOSSOM5} pal={BLOSSOM5_PAL} px={px} className={className} style={style} />;
}

const PETAL_PAL: Palette = { p: '#f0a4bb', d: '#dda0b8', w: '#fbdce6' };
const PETAL = [
  '..pp..',
  '.pddp.',
  'pdddp',
  'pdddp',
  '.pdp.',
  '..p..',
];

export function PxPetal({ px = 2, className, style }: SpriteProps) {
  return <Sprite art={PETAL} pal={PETAL_PAL} px={px} className={className} style={style} />;
}

const SPROUT_PAL: Palette = { g: '#7fae6d', l: '#a9cf8e', t: '#9a7660' };
const SPROUT = [
  '...tt....',
  '..t.tt...',
  '.t...t...',
  't.....t..',
  '.g...g...',
  '.gl.gl...',
  '..glg....',
  '...g.....',
];

export function PxSprout({ px = 2, className, style }: SpriteProps) {
  return <Sprite art={SPROUT} pal={SPROUT_PAL} px={px} className={className} style={style} />;
}

/* ---------------- Cozy Cafe (detailed) ---------------- */

const MUG_PAL: Palette = { c: '#d98d6f', d: '#b96f52', k: '#6f4634', s: '#f6e3d0', w: '#ffffff' };
const MUG = [
  '.....kkkkk.....',
  '....kccccc.....',
  '...kcccccck....',
  '..kcsccccc.....',
  '.kccscccccchh..',
  '.kcccccccchhh..',
  '.kccccccck.....',
  '.kccccccck.....',
  '..kkkkkkkk.....',
  '.ssssssssss....',
  '.s.s..s.s......',
];

/** Coffee mug with saucer line; pair with PxSteam above. */
export function PxMug({ px = 3, className, style }: SpriteProps) {
  return <Sprite art={MUG} pal={MUG_PAL} px={px} className={className} style={style} />;
}

const DONUT_PAL: Palette = { d: '#e8a96f', p: '#f3b8c8', w: '#ffffff', b: '#7a5c42', s: '#f6d3a0' };
const DONUT = [
  '....dddddd....',
  '..ddppppppdd..',
  '.dpwwppppwwpd.',
  'dpwpwppppwpwpd',
  'dpwpppbbpppppd',
  '.dpwwppppwwpd.',
  '..ddppppppdd..',
  '....dddddd....',
];

export function PxDonut({ px = 3, className, style }: SpriteProps) {
  return <Sprite art={DONUT} pal={DONUT_PAL} px={px} className={className} style={style} />;
}

const MACARON_PAL: Palette = { p: '#f2b8c9', d: '#e09bb0', c: '#fff3e2', s: '#d98d7f' };
const MACARON = [
  '...pppppp...',
  '..pppppppp..',
  '.pddddddddp.',
  'pddddddddddp',
  '.cccccccccc.',
  'pssssssssssp',
  '.cccccccccc.',
  'pddddddddddp',
  '.pddddddddp.',
  '..pppppppp..',
  '...pppppp...',
];

export function PxMacaron({ px = 2, className, style }: SpriteProps) {
  return <Sprite art={MACARON} pal={MACARON_PAL} px={px} className={className} style={style} />;
}

const KETTLE_PAL: Palette = { m: '#a8b2bd', d: '#7d8894', k: '#545c66', w: '#dfe6ee' };
const KETTLE = [
  '.....kk......',
  '....kmmk.....',
  '...kmmmmk....',
  '..kmmmmmmmk...',
  '.kmmmkmmmmk...',
  '.kmmmmmmmmk...',
  '.kmmmmmmmmk.k.',
  '.kmmmmmmmk.kk.',
  '..kkkkkkkk.k..',
  '...k..k..k....',
];

export function PxKettle({ px = 2, className, style }: SpriteProps) {
  return <Sprite art={KETTLE} pal={KETTLE_PAL} px={px} className={className} style={style} />;
}

const SIGN_PAL: Palette = { w: '#f3e7d3', d: '#c9b48f', k: '#8a6a52', c: '#b28e72' };
const SIGN = [
  '.....kk.....',
  '....kddk....',
  '....kddk....',
  '..kkkkkkkk..',
  '.kwwwwwwwwk.',
  'kwccccccccwk',
  'kwcwwcccwckw',
  'kwccccccccwk',
  '.kwwwwwwwwk.',
  '..kkkkkkkk..',
];

export function PxCafeSign({ px = 2, className, style }: SpriteProps) {
  return <Sprite art={SIGN} pal={SIGN_PAL} px={px} className={className} style={style} />;
}

/* ---------------- Cloud Journal (detailed) ---------------- */

const CLOUD2_PAL: Palette = { c: '#ffffff', s: '#dfe6f5', b: '#c9d2ea' };
const CLOUD2 = [
  '......cccccc......',
  '....cccccccccc....',
  '..cccssscccccc....',
  '.cccsssssscccccc..',
  'cccssssssssccccccc',
  'cccccccccccccccccc',
  '.bbbbbbbbbbbbbbbb.',
];

/** Fluffy cloud with soft underside shading. */
export function PxCloud2({ px = 3, className, style }: SpriteProps) {
  return <Sprite art={CLOUD2} pal={CLOUD2_PAL} px={px} className={className} style={style} />;
}

const SLEEPY_PAL: Palette = { c: '#ffffff', s: '#dfe6f5', e: '#8a90b8', z: '#aab0d4' };
const SLEEPY = [
  '......cccccc......',
  '....cccccccccc....',
  '..cccccccccccc....',
  '.cccecccecccccc...',
  'cccccccccccccccccc',
  '.zzzzcccczzzzzz...',
  '..bbbbbbbbbbbb....',
];

/** Sleepy cloud with closed eyes and a tiny "z". */
export function PxSleepyCloud({ px = 3, className, style }: SpriteProps) {
  return <Sprite art={SLEEPY} pal={SLEEPY_PAL} px={px} className={className} style={style} />;
}

const MOON2_PAL: Palette = { m: '#f3e3b8', d: '#e0c98f', s: '#fff3d6' };
const MOON2 = [
  '....mmmm...',
  '..mmmmdmm..',
  '.mmmmdmmm..',
  '.mmmdmmmm..',
  '.mmmdmmmm..',
  '.mmmmdmmm..',
  '..mmmmdmm..',
  '....mmmm...',
];

export function PxMoon2({ px = 3, className, style }: SpriteProps) {
  return <Sprite art={MOON2} pal={MOON2_PAL} px={px} className={className} style={style} />;
}

const HANGSTAR_PAL: Palette = { s: '#f6d98a', d: '#e8b64c', t: '#c9a05a' };
const HANGSTAR = [
  '......t......',
  '......t......',
  '......t......',
  '.....sss.....',
  '....sssss....',
  '...ssdssds...',
  '....sssss....',
  '.....sss.....',
  '....s.s.s....',
];

/** Hanging star with string — designed to dangle from an edge. */
export function PxHangStar({ px = 3, className, style }: SpriteProps) {
  return <Sprite art={HANGSTAR} pal={HANGSTAR_PAL} px={px} className={className} style={style} />;
}

const PLANET_PAL: Palette = { p: '#c9b8e8', d: '#a68fd0', r: '#e8d5f2', s: '#ffffff' };
const PLANET = [
  '.....pppp.....',
  '...pppppppp...',
  '..ppdppppdpp..',
  '.pppppppppppp.',
  '.pppprrrrrppp.',
  '.pppprrrrrppp.',
  '.pppppppppppp.',
  '..ppdppppdpp..',
  '...pppppppp...',
  '.....pppp.....',
  '....rrrrrr....',
];

export function PxPlanet({ px = 2, className, style }: SpriteProps) {
  return <Sprite art={PLANET} pal={PLANET_PAL} px={px} className={className} style={style} />;
}

const STAR4_PAL: Palette = { s: '#ffe9a8', w: '#fffbe8' };
const STAR4 = [
  '...s...',
  '...s...',
  'sssssss',
  '...s...',
  '...s...',
];

/** Slim four-point sparkle star. */
export function PxStar4({ px = 2, className, style }: SpriteProps) {
  return <Sprite art={STAR4} pal={STAR4_PAL} px={px} className={className} style={style} />;
}

/* ---------------- Vintage Bloom (detailed) ---------------- */

const STAMP_PAL: Palette = { p: '#f3e7d3', d: '#c9b48f', k: '#8a7a5c', r: '#b57f95', g: '#7d9b6a' };
const STAMP = [
  'kkkkkkkkkkkk',
  'kddddddddddk',
  'kdppppppppdk',
  'kdpprrrrrpdk',
  'kdppprrrppdk',
  'kdpppggpppdk',
  'kdpppggpppdk',
  'kdppprrrppdk',
  'kdpprrrrrpdk',
  'kdppppppppdk',
  'kddddddddddk',
  'kkkkkkkkkkkk',
];

/** Vintage postage stamp with perforated edge and tiny pressed bloom. */
export function PxStamp({ px = 2, className, style }: SpriteProps) {
  return <Sprite art={STAMP} pal={STAMP_PAL} px={px} className={className} style={style} />;
}

const INK_PAL: Palette = { g: '#8a97a8', d: '#5d6a7d', k: '#3a4354', c: '#2e3a4d' };
const INK = [
  '....kk....',
  '...kggk...',
  '..kggggk..',
  '.kggkkggk.',
  '.kgkkkkgk.',
  '.kggkkggk.',
  '..kggggk..',
  '...kggk...',
  '....kk....',
  '...kkkk...',
  '..kcccck..',
  '..kcccck..',
  '...kkkk...',
];

/** Glass ink bottle with dark ink. */
export function PxInkBottle({ px = 2, className, style }: SpriteProps) {
  return <Sprite art={INK} pal={INK_PAL} px={px} className={className} style={style} />;
}

const PEN_PAL: Palette = { g: '#c9b48f', d: '#a68a63', k: '#4a3826', m: '#b8c4d4' };
const PEN = [
  '..........kk',
  '.........kmmk',
  '........kmmmk',
  '.......kmmmmk',
  '......kmmmmmk',
  '.....kmmmmmmk',
  '....kmmmmmmmk',
  '...kmmmmmmmmk',
  '..kmmmmmmmmmk',
  '.kmmmmmmmmmmk',
  'kdddddddddddk',
  'kkkkkkkkkkkkk',
];

/** Vintage fountain pen, nib at bottom-left. */
export function PxFountainPen({ px = 2, className, style }: SpriteProps) {
  return <Sprite art={PEN} pal={PEN_PAL} px={px} className={className} style={style} />;
}

const BOOK_PAL: Palette = { c: '#b0493e', d: '#8a352c', p: '#f3e7d3', k: '#6f5a44' };
const BOOK = [
  '.cccccccccc.',
  'ckkkkkkkkkkc',
  'ckppppppppkc',
  'ckpkpkpkpkc.',
  'ckppppppppkc',
  'ckpkpkpkpkc.',
  'ckppppppppkc',
  'ckpkpkpkpkc.',
  'ckppppppppkc',
  'ckpkpkpkpkc.',
  'ckppppppppkc',
  '.cccccccccc.',
];

/** Small antique book with gilt spine detail. */
export function PxBook({ px = 2, className, style }: SpriteProps) {
  return <Sprite art={BOOK} pal={BOOK_PAL} px={px} className={className} style={style} />;
}

const RIBBON_PAL: Palette = { r: '#b57f95', d: '#96596f', w: '#f3e7d3' };
const RIBBON = [
  '..rr......rr..',
  '.rrrr....rrrr.',
  'rrrrrrrrrrrrrr',
  'rrwrrrrrrwrrrr',
  '.rrrrrrrrrrrr.',
  '..rrrrrrrrrr..',
  '...rrrrrrrr...',
  '....rrrrrr....',
];

/** Ribbon bookmark strip. */
export function PxRibbon({ px = 2, className, style }: SpriteProps) {
  return <Sprite art={RIBBON} pal={RIBBON_PAL} px={px} className={className} style={style} />;
}

const BOTANICAL_PAL: Palette = { g: '#7d9b6a', l: '#a9c48c', p: '#c98ba0', d: '#a86a80' };
const BOTANICAL = [
  '.....gg.....',
  '....glg.....',
  '...glglg....',
  '..glglglg...',
  '.gppglgpg...',
  'gppplglpppg..',
  '.gppglgpg...',
  '..glglglg...',
  '...glglg....',
  '....glg.....',
  '.....gg.....',
];

/** Pressed botanical sprig with tiny blooms. */
export function PxBotanical({ px = 2, className, style }: SpriteProps) {
  return <Sprite art={BOTANICAL} pal={BOTANICAL_PAL} px={px} className={className} style={style} />;
}

const PENCIL_PAL: Palette = { y: '#f2d16b', d: '#d9a94f', w: '#f6ead2', k: '#4a3826', p: '#e8a0b4' };
const PENCIL = [
  '..........ppp',
  '.........pkkk',
  '........pkkkk',
  '.......wwwwww',
  '......yyyyyy.',
  '.....yyyyyyy.',
  '....yyyyyyd..',
  '...yyyyyyyd..',
  '..yyyyyyyd...',
  '.dddddddd....',
];

export function PxPencil({ px = 2, className, style }: SpriteProps) {
  return <Sprite art={PENCIL} pal={PENCIL_PAL} px={px} className={className} style={style} />;
}

const NOTEBOOK_PAL: Palette = { c: '#8fb7d9', d: '#6d94b8', w: '#ffffff', k: '#4a5568' };
const NOTEBOOK = [
  '.cccccccccc.',
  'ckkkkkkkkkkc',
  'ckwwwwwwwwkc',
  'ckwkwwkwwkwc',
  'ckwwwwwwwwkc',
  'ckwkwwkwwkwc',
  'ckwwwwwwwwkc',
  'ckwkwwkwwkwc',
  '.cccccccccc.',
];

/** Little notebook with ruled pages. */
export function PxNotebook({ px = 2, className, style }: SpriteProps) {
  return <Sprite art={NOTEBOOK} pal={NOTEBOOK_PAL} px={px} className={className} style={style} />;
}

const OPENBOOK_PAL: Palette = { p: '#f6ead2', d: '#dcc9a8', k: '#8a7a5c', l: '#e8b64c' };
const OPENBOOK = [
  '..kkkkkkkkkk..',
  '.kllllllllllk.',
  'kppppppppppppk',
  'kpkpkpkpkpkpkp',
  'kppppppppppppk',
  'kpkpkpkpkpkpkp',
  'kppppppppppppk',
  '.kddddddddddk.',
  '..kkkkkkkkkk..',
];

/** Open book with bookmark ribbon. */
export function PxOpenBook({ px = 2, className, style }: SpriteProps) {
  return <Sprite art={OPENBOOK} pal={OPENBOOK_PAL} px={px} className={className} style={style} />;
}

const PAPERCLIP_PAL: Palette = { m: '#9aa3ad' };
const PAPERCLIP = [
  '...mm...',
  '..m..m..',
  '.m....m.',
  '.m....m.',
  'm......m',
  'm......m',
  'm......m',
  '.m....m.',
  '.m....m.',
  '..m..m..',
  '...mm...',
];

export function PxPaperclip({ px = 2, className, style }: SpriteProps) {
  return <Sprite art={PAPERCLIP} pal={PAPERCLIP_PAL} px={px} className={className} style={style} />;
}

const PALETTE_PAL: Palette = { w: '#f6ead2', d: '#dcc9a8', r: '#e88a9b', b: '#8fb7d9', g: '#9ecb8f', y: '#f2d16b' };
const PALETTE = [
  '....wwww....',
  '..wwwwwwww..',
  '.wwrwwbwwgww',
  'wwwwwwwwwwww',
  'wwwwkwwwwwww',
  'wwwwwwwwwwww',
  '.wwwwwwwwww.',
  '..wddddddw..',
  '...dd..dd...',
];

/** Artist paint palette with dabs of color. */
export function PxPalette({ px = 2, className, style }: SpriteProps) {
  return <Sprite art={PALETTE} pal={PALETTE_PAL} px={px} className={className} style={style} />;
}

const BRUSH_PAL: Palette = { w: '#c9a06a', m: '#8a97a8', p: '#e88a9b', d: '#b56a80' };
const BRUSH = [
  '....pp....',
  '...pppp...',
  '..pppppp..',
  '..pppppp..',
  '...pppp...',
  '....pp....',
  '....mm....',
  '....mm....',
  '....mm....',
  '...wwww...',
  '..wwwwww..',
  '...wwww...',
];

export function PxBrush({ px = 2, className, style }: SpriteProps) {
  return <Sprite art={BRUSH} pal={BRUSH_PAL} px={px} className={className} style={style} />;
}

const HEADPHONES_PAL: Palette = { p: '#b8a7d9', d: '#8a76b8', k: '#5d4a80' };
const HEADPHONES = [
  '..pp....pp..',
  '.p..p..p..p.',
  '.p........p.',
  'p..........p',
  'p..........p',
  'p..kkkkkk..p',
  'p.kddddddk.p',
  'p.kddddddk.p',
  'p..kkkkkk..p',
  'p..........p',
  '.p........p.',
  '..pp....pp..',
];

export function PxHeadphones({ px = 2, className, style }: SpriteProps) {
  return <Sprite art={HEADPHONES} pal={HEADPHONES_PAL} px={px} className={className} style={style} />;
}

const MUSIC_PAL: Palette = { n: '#a68fd0', d: '#7d63a8' };
const MUSIC = [
  '.....nn....',
  '.....nn....',
  '.....nn....',
  '.....nn....',
  '.....nnn...',
  '.....nnnnn.',
  'nn...nnnnnn',
  'nnn.nnnnnnn',
  '.nnnnnnnnn.',
];

export function PxMusicNote({ px = 2, className, style }: SpriteProps) {
  return <Sprite art={MUSIC} pal={MUSIC_PAL} px={px} className={className} style={style} />;
}

const RADIO_PAL: Palette = { d: '#b98d6f', k: '#7a5c42', s: '#e8d5c0' };
const RADIO = [
  '.dddddddddd.',
  'dkssssssssk.',
  'dksksskskssk',
  'dksksskskssk',
  'dksksskskssk',
  'dkssssssssk.',
  '.dddddddddd.',
  '..k......k..',
];

export function PxRadio({ px = 2, className, style }: SpriteProps) {
  return <Sprite art={RADIO} pal={RADIO_PAL} px={px} className={className} style={style} />;
}

const CALENDAR_PAL: Palette = { w: '#ffffff', d: '#c9d2ea', r: '#e88a9b', k: '#8a90b8' };
const CALENDAR = [
  '..rrrrrrrr..',
  '..rkkkkkkr..',
  '.wwwwwwwwww.',
  '.wkwkwwkwkww',
  '.wwwwwwwwww.',
  '.wkwwwkwkwww',
  '.wwwwrwwwww.',
  '.wwwwwwwwww.',
  '.wwwwwwwwww.',
  '.dddddddddd.',
];

export function PxCalendar({ px = 2, className, style }: SpriteProps) {
  return <Sprite art={CALENDAR} pal={CALENDAR_PAL} px={px} className={className} style={style} />;
}

const WASTEBASKET_PAL: Palette = { b: '#b8a7d9', d: '#8a76b8', p: '#f6ead2', k: '#5d4a80' };
const WASTEBASKET = [
  '...kkkkkk...',
  '...kppppk...',
  '..kppkkppk..',
  '..kpkppkpk..',
  '.kpppkppppk.',
  'kbbbbbbbbbbk',
  'kbkbkbkbkbkk',
  'kbbbbbbbbbbk',
  '.kbbbbbbbbk.',
  '..kbbbbbbk..',
  '...kkkkkk...',
];

/** Wastebasket with crumpled papers — Trash empty state. */
export function PxWastebasket({ px = 3, className, style }: SpriteProps) {
  return <Sprite art={WASTEBASKET} pal={WASTEBASKET_PAL} px={px} className={className} style={style} />;
}

const HEART_PAL: Palette = { h: '#f08ba0', d: '#d96a80', w: '#ffd9e2' };
const HEART = [
  '..hh..hh..',
  '.hhhhhhhh.',
  'hhwhhhhhhh',
  'hhhhhhhhhh',
  '.hhhhhhhh.',
  '..hhhhhh..',
  '...hhhh...',
  '....hh....',
];

export function PxHeart({ px = 2, className, style }: SpriteProps) {
  return <Sprite art={HEART} pal={HEART_PAL} px={px} className={className} style={style} />;
}

const FLOWER_PAL: Palette = { p: '#f4a9c0', d: '#dd7f9f', y: '#f6d98a', g: '#7fae6d' };
const FLOWER = [
  '..p..p..',
  '.ppp.ppp',
  'pppyyppp',
  'pppyyppp',
  '.ppp.ppp',
  '..p..p..',
  '....g...',
  '...gg...',
  '..ggg...',
  '...gg...',
  '....g...',
];

/** Generic five-petal flower with stem — neutral stationery motif. */
export function PxFlower({ px = 2, className, style }: SpriteProps) {
  return <Sprite art={FLOWER} pal={FLOWER_PAL} px={px} className={className} style={style} />;
}

/* ---------------- Phase 4.1 ambient scenes ---------------- */

const CUP_PAL: Palette = { c: '#f3e7d3', d: '#d9c4a8', k: '#6f4634', s: '#e8d5c0', w: '#8a5a44' };
const CUPSAUCER = [
  '..............',
  '....cccccc....',
  '...cccccccc...',
  '..ccwwcccccc..',
  '..cwwwwccccc..',
  '..cccccccccc..',
  '..cccccccccc..',
  '...cccccccc...',
  '....cccccc....',
  '.....cccc.....',
  '...ssssssss...',
  '..ssssssssss..',
];

/** Coffee cup on a saucer — cozy café corner piece (Phase 4.1). */
export function PxCoffeeCup({ px = 3, className, style }: SpriteProps) {
  return <Sprite art={CUPSAUCER} pal={CUP_PAL} px={px} className={className} style={style} />;
}

const LETTER_PAL: Palette = { p: '#f7efdd', d: '#d9c4a8', k: '#8a7a5c' };
const LETTER = [
  'ppppppppp',
  'pddpppppp',
  'ppppppppp',
  'plkppkppp',
  'ppppppppp',
  'plkpkplkp',
  'ppppppppp',
  'pddpppppp',
  'ppppppppp',
];

/** Small handwritten letter sheet — vintage envelope scene (Phase 4.1). */
export function PxLetter({ px = 3, className, style }: SpriteProps) {
  return <Sprite art={LETTER} pal={LETTER_PAL} px={px} className={className} style={style} />;
}
