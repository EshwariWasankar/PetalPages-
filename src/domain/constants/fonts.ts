/** Six approved writing fonts + decorative pixel fonts. */

export type WritingFontId =
  | 'quicksand'
  | 'caveat'
  | 'patrick-hand'
  | 'lora'
  | 'nunito'
  | 'kalam';

export interface WritingFont {
  id: WritingFontId;
  label: string;
  cssFamily: string;
  sample: string;
  /** Recommended default size (px) — handwriting fonts read larger */
  defaultSize: number;
}

export const WRITING_FONTS: WritingFont[] = [
  {
    id: 'quicksand',
    label: 'Quicksand',
    cssFamily: "'Quicksand', sans-serif",
    sample: 'A clean everyday voice',
    defaultSize: 17,
  },
  {
    id: 'caveat',
    label: 'Caveat',
    cssFamily: "'Caveat', cursive",
    sample: 'A flowing handwritten note',
    defaultSize: 24,
  },
  {
    id: 'patrick-hand',
    label: 'Patrick Hand',
    cssFamily: "'Patrick Hand', cursive",
    sample: 'A casual notebook scrawl',
    defaultSize: 21,
  },
  {
    id: 'lora',
    label: 'Lora',
    cssFamily: "'Lora', serif",
    sample: 'An elegant quiet serif',
    defaultSize: 18,
  },
  {
    id: 'nunito',
    label: 'Nunito',
    cssFamily: "'Nunito', sans-serif",
    sample: 'Soft and easy to read',
    defaultSize: 17,
  },
  {
    id: 'kalam',
    label: 'Kalam',
    cssFamily: "'Kalam', cursive",
    sample: 'A natural pencil handwriting',
    defaultSize: 21,
  },
];

export const writingFontById = (id: WritingFontId): WritingFont =>
  WRITING_FONTS.find((f) => f.id === id) ?? WRITING_FONTS[0];

export const DEFAULT_WRITING_FONT: WritingFontId = 'quicksand';
