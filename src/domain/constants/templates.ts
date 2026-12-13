/** Writing environment templates and modes (PRODUCT_SPEC §30–35). */

export type TemplateId =
  | 'adaptive-diary'
  | 'my-color'
  | 'sakura-notes'
  | 'cozy-cafe'
  | 'cloud-journal'
  | 'vintage-bloom';

export type StyleMode = 'adaptive' | 'custom-color' | 'static' | 'adaptive-template';

export interface TemplatePalette {
  /** Page background (CSS color or gradient) */
  bg: string;
  /** Paper surface color */
  paper: string;
  /** Accent used for rules, chips, decorations */
  accent: string;
  /** Diary ink color */
  ink: string;
  /** Soft secondary surface (chips, bubbles) */
  soft: string;
}

export interface WritingTemplate {
  id: TemplateId;
  name: string;
  tagline: string;
  palette: TemplatePalette;
  defaultFont: string;
  recommendedSoundscapes: string[];
  /** Which decorative layer set to render */
  decor: 'petals' | 'cafe' | 'clouds' | 'vintage' | 'minimal';
  /** Whether AI palette adaptation is allowed to subtly shift colors */
  allowsAdaptivePalette: boolean;
}

export const TEMPLATES: Record<TemplateId, WritingTemplate> = {
  'adaptive-diary': {
    id: 'adaptive-diary',
    name: 'Adaptive Diary',
    tagline: 'Colors drift gently with your words',
    palette: {
      bg: 'var(--tpl-adaptive-bg)',
      paper: 'var(--tpl-adaptive-paper)',
      accent: 'var(--tpl-adaptive-accent)',
      ink: 'var(--tpl-adaptive-ink)',
      soft: '#f6e8ef',
    },
    defaultFont: 'quicksand',
    recommendedSoundscapes: [],
    decor: 'minimal',
    allowsAdaptivePalette: true,
  },
  'my-color': {
    id: 'my-color',
    name: 'My Color',
    tagline: 'Your chosen color, always yours',
    palette: {
      bg: 'var(--tpl-mycolor-bg)',
      paper: 'var(--tpl-mycolor-paper)',
      accent: 'var(--tpl-mycolor-accent)',
      ink: 'var(--tpl-mycolor-ink)',
      soft: '#f3e6d2',
    },
    defaultFont: 'nunito',
    recommendedSoundscapes: [],
    decor: 'minimal',
    allowsAdaptivePalette: false,
  },
  'sakura-notes': {
    id: 'sakura-notes',
    name: 'Sakura Notes',
    tagline: 'Petals, pink paper, soft rain',
    palette: {
      bg: 'var(--tpl-sakura-bg)',
      paper: 'var(--tpl-sakura-paper)',
      accent: 'var(--tpl-sakura-accent)',
      ink: 'var(--tpl-sakura-ink)',
      soft: '#fbe3ec',
    },
    defaultFont: 'caveat',
    recommendedSoundscapes: ['sakura', 'soft-piano', 'rainy-window'],
    decor: 'petals',
    allowsAdaptivePalette: true,
  },
  'cozy-cafe': {
    id: 'cozy-cafe',
    name: 'Cozy Cafe',
    tagline: 'Warm cream, coffee steam, jazz',
    palette: {
      bg: 'var(--tpl-cafe-bg)',
      paper: 'var(--tpl-cafe-paper)',
      accent: 'var(--tpl-cafe-accent)',
      ink: 'var(--tpl-cafe-ink)',
      soft: '#f3e7d3',
    },
    defaultFont: 'patrick-hand',
    recommendedSoundscapes: ['cafe-jazz', 'fireplace', 'rainy-window'],
    decor: 'cafe',
    allowsAdaptivePalette: true,
  },
  'cloud-journal': {
    id: 'cloud-journal',
    name: 'Cloud Journal',
    tagline: 'Lavender dreams and drifting clouds',
    palette: {
      bg: 'var(--tpl-cloud-bg)',
      paper: 'var(--tpl-cloud-paper)',
      accent: 'var(--tpl-cloud-accent)',
      ink: 'var(--tpl-cloud-ink)',
      soft: '#e6e9f4',
    },
    defaultFont: 'quicksand',
    recommendedSoundscapes: ['cloud-lullaby', 'midnight-ocean', 'soft-piano'],
    decor: 'clouds',
    allowsAdaptivePalette: true,
  },
  'vintage-bloom': {
    id: 'vintage-bloom',
    name: 'Vintage Bloom',
    tagline: 'Pressed flowers, lace, old paper',
    palette: {
      bg: 'var(--tpl-vintage-bg)',
      paper: 'var(--tpl-vintage-paper)',
      accent: 'var(--tpl-vintage-accent)',
      ink: 'var(--tpl-vintage-ink)',
      soft: '#efe4cd',
    },
    defaultFont: 'lora',
    recommendedSoundscapes: ['soft-piano', 'fireplace', 'rainy-window'],
    decor: 'vintage',
    allowsAdaptivePalette: true,
  },
};

export const TEMPLATE_LIST = Object.values(TEMPLATES);

export const templateById = (id: TemplateId): WritingTemplate =>
  TEMPLATES[id] ?? TEMPLATES['adaptive-diary'];

/** Curated pastel swatches for My Color mode (plus native picker). */
export const MY_COLOR_SWATCHES = [
  '#fdf0f3', '#ffe4ec', '#ffd9e2', '#f7d9c4', '#f9ecd9',
  '#eef3f8', '#e2ecf5', '#e6e9f4', '#f3ecf8', '#efe9dc',
];
