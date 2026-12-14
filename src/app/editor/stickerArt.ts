/**
 * User-insertable sticker sprites — original pixel art defined as character
 * grids + palettes, serialized to inline SVG strings so the same artwork can
 * render in the Tiptap editor node view, the sticker picker, and saved-entry
 * hydration (EntryView). No remote assets; consistent pastel pixel style.
 */

type Pal = Record<string, string>;

export interface StickerDef {
  id: string;
  label: string;
  category: StickerCategory;
  art: string[];
  pal: Pal;
}

export type StickerCategory =
  | 'botanical' | 'cafe' | 'celestial' | 'vintage' | 'journal';

export const STICKER_CATEGORIES: Array<{ id: StickerCategory; label: string }> = [
  { id: 'botanical', label: 'Flowers & nature' },
  { id: 'cafe', label: 'Café & food' },
  { id: 'celestial', label: 'Clouds & sky' },
  { id: 'vintage', label: 'Vintage stationery' },
  { id: 'journal', label: 'Hearts & journal' },
];

/** Serialize a character-grid sprite to an SVG markup string. */
export function spriteToSvg(art: string[], pal: Pal, px = 3): string {
  const h = art.length;
  const w = art[0]?.length ?? 0;
  const rects: string[] = [];
  art.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      const fill = pal[ch];
      if (fill) rects.push(`<rect x="${x}" y="${y}" width="1.04" height="1.04" fill="${fill}"/>`);
    });
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w * px}" height="${h * px}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${rects.join('')}</svg>`;
}

const P = {
  pink: '#f0a4bb', pinkD: '#d97f9b', pinkL: '#f7c9d8',
  yellow: '#f6d98a', yellowD: '#d3a451',
  green: '#9dbb8a', greenD: '#6f9463', leaf: '#b7cfa0',
  white: '#fffdf7', cream: '#f3e6cf', brown: '#8a5a44', brownD: '#5f3d2e',
  blue: '#a9c6e2', blueD: '#7d9cc0', lavender: '#c3b3de', lavenderD: '#9a86bd',
  peach: '#f2c39b', peachD: '#dd9e6f', red: '#d97f7f', redD: '#b25a5a',
  gold: '#e8c26a', goldD: '#c9a24b', grey: '#b8b2ad', greyD: '#8f8883',
  ink: '#5a5560', night: '#4a4460',
};

const S = (id: string, label: string, category: StickerCategory, art: string[], pal: Pal): StickerDef => ({ id, label, category, art, pal });

/* ---------------- botanical ---------------- */

const ST_BLOSSOM = S('st-blossom', 'Cherry blossom', 'botanical', [
  '..ppp..',
  '.ppppp.',
  'pppyppp',
  'pppyppp',
  '.ppppp.',
  '..ppp..',
], { p: P.pink, y: P.yellow });

const ST_DAISY = S('st-daisy', 'Daisy', 'botanical', [
  '..www..',
  '.wwyww.',
  'wwyyyww',
  '.wwyww.',
  '..www..',
  '...g...',
  '..ggg..',
], { w: '#ffffff', y: P.yellow, g: P.greenD });

const ST_TULIP = S('st-tulip', 'Tulip', 'botanical', [
  '.rr.rr.',
  'rrrrrrr',
  'ryrrrrr',
  'rrrrrrr',
  '.rrrrr.',
  '..ggg..',
  '.gg.gg.',
  '..ggg..',
], { r: '#e58aa5', y: P.yellow, g: P.green });

const ST_LEAF = S('st-leaf', 'Leaf', 'botanical', [
  '....gg.',
  '...ggg.',
  '..gggg.',
  '.ggggg.',
  'gggggg.',
  '.gggg..',
  '..gg...',
  '...g...',
], { g: P.leaf });

const ST_BOUQUET = S('st-bouquet', 'Flower bouquet', 'botanical', [
  '.p...p.',
  'ppp.ppp',
  'pypypyp',
  '.pp.pp.',
  '..ppp..',
  '...g...',
  '..ggg..',
  '.gg.gg.',
  'gg...gg',
], { p: P.pink, y: P.yellow, g: P.greenD });

const ST_BUTTERFLY = S('st-butterfly', 'Butterfly', 'botanical', [
  'bb....bb',
  'bwb..bwb',
  'bwbbbbwb',
  'bbbybbb.',
  '..b.bb..',
  '..b.b...',
], { b: P.lavender, w: '#ffffff', y: P.yellow });

const ST_PETAL = S('st-petal', 'Petal', 'botanical', [
  '..pp..',
  '.pppp.',
  'pppppp',
  '.pppp.',
  '..pp..',
], { p: P.pinkL });

/* ---------------- café & food ---------------- */

const ST_MUG = S('st-mug', 'Coffee mug', 'cafe', [
  '.wwwwww.',
  'wccccccw',
  'wccccccwh',
  'wccccccwh',
  'wccccccw.',
  '.wwwwww..',
  '..ssss...',
  '...ss....',
], { w: '#fffdf7', c: P.brown, h: P.cream, s: '#c9b6a3' });

const ST_TEA = S('st-tea', 'Tea cup', 'cafe', [
  '.llllll.',
  'lttttttl',
  'ltttttth',
  'ltttttth',
  'lttttttl',
  '.llllll.',
  '..pppp..',
], { l: '#f7ead9', t: P.peach, h: P.cream, p: '#d8cfc0' });

const ST_CROISSANT = S('st-croissant', 'Croissant', 'cafe', [
  '...aa...',
  '..abba..',
  '.abbaab.',
  'abbbbaab',
  'abbaabba',
  '.abbaab.',
  '..abba..',
  '...aa...',
], { a: '#e8b96a', b: '#d19a4e' });

const ST_COOKIE = S('st-cookie', 'Cookie', 'cafe', [
  '..cccc..',
  '.cchhcc.',
  'chccccchc',
  'cccccccc',
  'chccccchc',
  '.cchhcc.',
  '..cccc..',
], { c: '#d9a86c', h: '#8a5a44' });

const ST_CAKE = S('st-cake', 'Cake slice', 'cafe', [
  '...pp...',
  '..pwp...',
  '.ppppp..',
  'ccccccc.',
  'cwcwcwc.',
  'ccccccc.',
  'wwwwwww.',
], { p: P.pink, w: '#fffdf7', c: P.cream });

const ST_BEAN = S('st-bean', 'Coffee bean', 'cafe', [
  '..bbbb..',
  '.bbssbb.',
  'bbsbbsbb',
  'bbbsbbb.',
  'bbsbpsb.',
  'bbpssbb.',
  '.bppbb..',
  '..bb....',
], { b: P.brownD, s: '#a5765a', p: '#6f4530' });

const ST_KETTLE = S('st-kettle', 'Kettle', 'cafe', [
  '..kkkk..',
  '.kwwwwk.',
  'kwbbbbwk',
  'kwbbbbwk',
  'kbbbbbbk',
  '.kbbbbk.',
  '..kkkk..',
], { k: P.greyD, w: '#fffdf7', b: P.grey });

/* ---------------- celestial ---------------- */

const ST_CLOUD = S('st-cloud', 'Cloud', 'celestial', [
  '...ww....',
  '..wwwww..',
  '.wwwwwww.',
  'wwwwwwwww',
  '.wwwwwww.',
], { w: '#ffffff' });

const ST_MOON = S('st-moon', 'Crescent moon', 'celestial', [
  '...mm...',
  '..mmm...',
  '.mmm....',
  'mmm.....',
  'mmm.....',
  '.mmm....',
  '..mmm...',
  '...mm...',
], { m: P.gold });

const ST_STAR = S('st-star', 'Star', 'celestial', [
  '...y...',
  '...y...',
  'yyyyyyy',
  '.yyyyy.',
  '..yyy..',
  '.yy.yy.',
  'y.....y',
], { y: P.gold });

const ST_SPARKLE4 = S('st-sparkle', 'Gold sparkle', 'celestial', [
  '...g...',
  '...g...',
  'ggggggg',
  '.ggggg.',
  '..ggg..',
  '.gg.gg.',
  'g.....g',
], { g: P.gold });

const ST_RAIN = S('st-rain', 'Raindrop', 'celestial', [
  '...bb...',
  '...bb...',
  '..bbbb..',
  '..bbbb..',
  '.bbbbbb.',
  '..bbbb..',
  '...bb...',
], { b: P.blue });

const ST_CONSTELLATION = S('st-constellation', 'Constellation', 'celestial', [
  'y.....y..',
  '...y.....',
  'y....y...',
  '....y....',
  '..y......',
  '......y..',
], { y: P.gold });

/* ---------------- vintage stationery ---------------- */

const ST_ENVELOPE = S('st-envelope', 'Envelope', 'vintage', [
  'eeeeeeee',
  'eweeeewe',
  'eeweewee',
  'eeewee e'.replace(' ', ''),
  'eeeeeeee',
  '.eeeeee.',
], { e: P.cream, w: P.brown });

const ST_SEAL = S('st-wax-seal', 'Wax seal', 'vintage', [
  '..rrrr..',
  '.rwwwwr.',
  'rwrrrrwr',
  'rwrrrrwr',
  '.rwwwwr.',
  '..rrrr..',
], { r: P.redD, w: '#e8a0a0' });

const ST_STAMP = S('st-stamp', 'Postage stamp', 'vintage', [
  'ssssssss',
  'spppppps',
  'spwppwps',
  'spppppps',
  'spssssps',
  'ssssssss',
], { s: P.lavenderD, p: P.pinkL, w: '#ffffff' });

const ST_PRESSED = S('st-pressed-flower', 'Pressed flower', 'vintage', [
  '..ggg...',
  '.gpppg..',
  'gpypypg.',
  '.gpppg..',
  '..ggg...',
  '...g....',
  '..ggg...',
], { g: P.greenD, p: '#c98a9b', y: P.yellow });

const ST_BOOK2 = S('st-book', 'Tiny book', 'vintage', [
  '.bbbbbb.',
  'bwwwwwwb',
  'bwbbbbwb',
  'bwbwbbwb',
  'bwbwbbwb',
  'bwbbbbwb',
  'bwwwwwwb',
  '.bbbbbb.',
], { b: P.brown, w: '#f3e6cf' });

const ST_WASHI = S('st-washi', 'Washi tape', 'vintage', [
  'tttttttt',
  'tpppptpt',
  'tptpptpt',
  'tpppptpt',
  'tttttttt',
], { t: '#e8b4c4', p: '#fff0f4' });

/* ---------------- hearts & journal ---------------- */

const ST_HEART = S('st-heart', 'Heart', 'journal', [
  '.rr..rr.',
  'rrrrrrrr',
  'ryrrrrrr',
  'rrrrrrrr',
  '.rrrrrr.',
  '..rrrr..',
  '...rr...',
], { r: P.red, y: '#f2a7c3' });

const ST_RIBBON = S('st-ribbon', 'Ribbon', 'journal', [
  'rr....rr',
  'rrrr..rr',
  '.rrrrrrr',
  '..rrrrr.',
  '...rrr..',
  '....r...',
], { r: P.pink });

const ST_BOW2 = S('st-bow', 'Bow', 'journal', [
  'rrr..rrr',
  'rrrrrrrr',
  'ryyrrryy',
  'rrrrrrrr',
  'rrr..rrr',
  '...rr...',
  '..rrrr..',
], { r: P.pink, y: P.yellow });

const ST_PENCIL2 = S('st-pencil', 'Pencil', 'journal', [
  '...yy...',
  '..yyyy..',
  '.ppyyyy.',
  'ppppyyyy',
  '.pp.ooo.',
  '....ooo.',
], { y: P.yellow, p: P.pink, o: P.brown });

const ST_NOTEBOOK2 = S('st-notebook', 'Notebook', 'journal', [
  '.nnnnnn.',
  'nlllllln',
  'nlwllwln',
  'nlwllwln',
  'nlllllln',
  '.nnnnnn.',
], { n: P.blueD, l: '#fffdf7', w: P.pink });

const ST_PAPERCLIP = S('st-paperclip', 'Paper clip', 'journal', [
  '..gg.gg.',
  '.gg..gg.',
  'gg....gg',
  'gg.g..gg',
  '.ggg.gg.',
  '..gggg..',
], { g: P.grey });

const ST_STICKY = S('st-sticky-note', 'Sticky note', 'journal', [
  'yyyyyyyy',
  'ywwwwwwy',
  'ywyywwyy',
  'ywwwwwwy',
  'yyyyyyyy',
], { y: P.yellow, w: '#fffbe8' });

const ST_SPARKLE2 = S('st-sparkle2', 'Sparkle', 'journal', [
  '...w...',
  '...w...',
  'wwwwwww',
  '.wwwww.',
  '..www..',
  '.ww.ww.',
  'w.....w',
], { w: '#ffffff' });

export const STICKERS: StickerDef[] = [
  ST_BLOSSOM, ST_DAISY, ST_TULIP, ST_LEAF, ST_BOUQUET, ST_BUTTERFLY, ST_PETAL,
  ST_MUG, ST_TEA, ST_CROISSANT, ST_COOKIE, ST_CAKE, ST_BEAN, ST_KETTLE,
  ST_CLOUD, ST_MOON, ST_STAR, ST_SPARKLE4, ST_RAIN, ST_CONSTELLATION,
  ST_ENVELOPE, ST_SEAL, ST_STAMP, ST_PRESSED, ST_BOOK2, ST_WASHI,
  ST_HEART, ST_RIBBON, ST_BOW2, ST_PENCIL2, ST_NOTEBOOK2, ST_PAPERCLIP, ST_STICKY, ST_SPARKLE2,
];

const BY_ID = new Map(STICKERS.map((s) => [s.id, s]));

export function stickerById(id: string): StickerDef | undefined {
  return BY_ID.get(id);
}

export function isStickerId(id: string): boolean {
  return BY_ID.has(id);
}

/** SVG markup for a sticker id (empty string if unknown). */
export function stickerSvg(id: string, px = 3): string {
  const s = BY_ID.get(id);
  return s ? spriteToSvg(s.art, s.pal, px) : '';
}
