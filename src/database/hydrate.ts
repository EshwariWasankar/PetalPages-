import { getAttachment } from './entryRepository';
import { stickerSvg } from '../app/editor/stickerArt';

/**
 * Replace <img data-attachment="att-…"> markers with blob URLs so stored
 * photos render. Safe to call repeatedly — hydrated images are skipped.
 */
export async function hydrateAttachments(root: HTMLElement): Promise<void> {
  const imgs = root.querySelectorAll<HTMLImageElement>('img[data-attachment]');
  for (const img of Array.from(imgs)) {
    const id = img.getAttribute('data-attachment');
    if (!id || img.dataset.hydrated === '1') continue;
    const att = await getAttachment(id);
    if (att) {
      img.src = URL.createObjectURL(att.blob);
      img.dataset.hydrated = '1';
      img.style.maxWidth = '100%';
      img.style.borderRadius = '10px';
      img.style.margin = '6px 0';
      img.style.display = 'block';
    }
  }
}

/**
 * Fill saved sticker markers (<span data-sticker="st-…">) with their pixel-art
 * SVG so stickers render in read-only entry views.
 */
export function hydrateStickers(root: HTMLElement): void {
  root.querySelectorAll<HTMLElement>('span[data-sticker]').forEach((el) => {
    if (el.dataset.stickerHydrated === '1') return;
    const id = el.getAttribute('data-sticker');
    const svg = id ? stickerSvg(id, 3) : '';
    if (svg) {
      el.innerHTML = svg;
      el.dataset.stickerHydrated = '1';
    }
  });
}
