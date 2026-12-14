/**
 * Rich-text sanitization for diary content (spec §23):
 * stored editor documents are validated HTML with an allowlisted tag set.
 * No scripts, no event handlers, no remote URLs, no arbitrary attributes.
 */

const ALLOWED_TAGS = new Set([
  'P', 'BR', 'B', 'STRONG', 'I', 'EM', 'U', 'S', 'STRIKE',
  'UL', 'OL', 'LI', 'BLOCKQUOTE', 'H1', 'H2', 'H3', 'SPAN', 'DIV',
  'IMG', // only with data-attachment (local blob refs)
]);

const ALLOWED_ATTRS: Record<string, Set<string>> = {
  IMG: new Set(['data-attachment', 'alt', 'class']),
  SPAN: new Set(['data-sticker', 'class']),
  '*': new Set(['class', 'style']),
};

const ALLOWED_CLASSES = /^(pp-)?(attach|text-|sticker)/;
const ALLOWED_STYLE = /^text-align:\s*(left|center|right|justify)\s*;?$/;
const STICKER_ID = /^[a-z0-9-]{2,40}$/;

export function sanitizeEditorHtml(html: string): string {
  if (!html || typeof html !== 'string') return '';
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const walk = (node: Node) => {
    for (const child of Array.from(node.childNodes)) {
      if (child.nodeType === Node.ELEMENT_NODE) {
        const el = child as Element;
        const tag = el.tagName;
        if (!ALLOWED_TAGS.has(tag)) {
          // unwrap disallowed tags (keep their text children)
          while (el.firstChild) node.insertBefore(el.firstChild, el);
          node.removeChild(el);
          continue;
        }
        // attributes
        for (const attr of Array.from(el.attributes)) {
          const allowed =
            ALLOWED_ATTRS[tag]?.has(attr.name) || ALLOWED_ATTRS['*'].has(attr.name);
          const classOk = attr.name === 'class' && ALLOWED_CLASSES.test(attr.value);
          const styleOk = attr.name === 'style' && ALLOWED_STYLE.test(attr.value.trim());
          const attachOk = tag === 'IMG' && attr.name === 'data-attachment' && /^att-/.test(attr.value);
          const stickerOk = tag === 'SPAN' && attr.name === 'data-sticker' && STICKER_ID.test(attr.value);
          const drop =
            !allowed ||
            (attr.name === 'class' && !classOk) ||
            (attr.name === 'style' && !styleOk) ||
            (attr.name === 'data-attachment' && !attachOk) ||
            (attr.name === 'data-sticker' && !stickerOk);
          if (drop) el.removeAttribute(attr.name);
        }
        // strip any src/href on IMG unless it's our attachment marker
        if (tag === 'IMG' && !el.hasAttribute('data-attachment')) {
          while (el.firstChild) node.insertBefore(el.firstChild, el);
          node.removeChild(el);
          continue;
        }
        walk(el);
      } else if (child.nodeType !== Node.TEXT_NODE) {
        node.removeChild(child);
      }
    }
  };
  walk(doc.body);
  return doc.body.innerHTML;
}

/** Derive searchable plain text from sanitized HTML. */
export function htmlToPlainText(html: string): string {
  if (!html) return '';
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.querySelectorAll('img').forEach((img) => {
    img.replaceWith(img.getAttribute('alt') || '[photo]');
  });
  return (doc.body.textContent ?? '').replace(/\s+/g, ' ').trim();
}

/** Extract attachment ids referenced in sanitized HTML. */
export function attachmentIdsIn(html: string): string[] {
  const ids = new Set<string>();
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.querySelectorAll('img[data-attachment]').forEach((img) => {
    const id = img.getAttribute('data-attachment');
    if (id) ids.add(id);
  });
  return [...ids];
}
