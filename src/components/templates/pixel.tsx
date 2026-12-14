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
