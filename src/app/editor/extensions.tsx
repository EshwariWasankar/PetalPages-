import { useEffect, useRef, useState } from 'react';
import { Node, mergeAttributes, type Editor } from '@tiptap/core';
import { ReactNodeViewRenderer, NodeViewWrapper, type NodeViewProps } from '@tiptap/react';
import { getAttachment, saveAttachment } from '../../database/entryRepository';
import { stickerSvg, isStickerId } from './stickerArt';

/**
 * Custom editor nodes + the shared attachment pipeline.
 *
 * Persisted HTML contract (sanitized on save):
 *   <img data-attachment="att-…" alt="…">   photo attachments
 *   <span data-sticker="st-…"></span>       user stickers
 * Blob/object URLs are NEVER stored — only stable ids.
 */

/* ---------------- attachment image node ---------------- */

function AttachmentImageView({ node, deleteNode }: NodeViewProps) {
  const attachmentId = node.attrs.attachmentId as string;
  const alt = (node.attrs.alt as string) || 'photo';
  const [src, setSrc] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const urlRef = useRef<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setFailed(false);
    void getAttachment(attachmentId).then((att) => {
      if (cancelled) return;
      if (!att) { setFailed(true); return; }
      const url = URL.createObjectURL(att.blob);
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      urlRef.current = url;
      setSrc(url);
    });
    return () => {
      cancelled = true;
      if (urlRef.current) { URL.revokeObjectURL(urlRef.current); urlRef.current = null; }
    };
  }, [attachmentId]);

  return (
    <NodeViewWrapper className="pp-attachment-node">
      {failed ? (
        <span className="rounded-lg bg-[var(--pp-cream-deep)] px-3 py-2 text-[12px] font-semibold text-[var(--pp-ink-faint)]">
          Photo unavailable
        </span>
      ) : src ? (
        <>
          <img src={src} alt={alt} draggable={false} />
          <button
            type="button"
            className="pp-attachment-remove"
            aria-label="Remove photo"
            onClick={() => deleteNode?.()}
          >
            ×
          </button>
        </>
      ) : (
        <span className="inline-block h-16 w-24 animate-pulse rounded-lg bg-[var(--pp-cream-deep)]" />
      )}
    </NodeViewWrapper>
  );
}

export const AttachmentImage = Node.create({
  name: 'attachmentImage',
  group: 'block',
  atom: true,
  draggable: true,
  addAttributes() {
    return {
      attachmentId: {
        default: null,
        parseHTML: (el) => el.getAttribute('data-attachment'),
        renderHTML: (attrs) => ({ 'data-attachment': attrs.attachmentId }),
      },
      alt: {
        default: 'photo',
        parseHTML: (el) => el.getAttribute('alt') ?? 'photo',
        renderHTML: (attrs) => ({ alt: attrs.alt }),
      },
    };
  },
  parseHTML() {
    return [{ tag: 'img[data-attachment]' }];
  },
  renderHTML({ HTMLAttributes }) {
    return ['img', mergeAttributes(HTMLAttributes)];
  },
  addNodeView() {
    return ReactNodeViewRenderer(AttachmentImageView);
  },
});

/* ---------------- sticker node ---------------- */

function StickerView({ node }: NodeViewProps) {
  const id = node.attrs.stickerId as string;
  const svg = isStickerId(id) ? stickerSvg(id, 3) : '';
  if (!svg) return null;
  return (
    <NodeViewWrapper as="span" className="pp-sticker-node">
      {/* sticker art is generated locally from our own registry — safe markup */}
      <span dangerouslySetInnerHTML={{ __html: svg }} />
    </NodeViewWrapper>
  );
}

export const Sticker = Node.create({
  name: 'sticker',
  group: 'inline',
  inline: true,
  atom: true,
  selectable: true,
  addAttributes() {
    return {
      stickerId: {
        default: null,
        parseHTML: (el) => el.getAttribute('data-sticker'),
        renderHTML: (attrs) => ({ 'data-sticker': attrs.stickerId }),
      },
    };
  },
  parseHTML() {
    return [{ tag: 'span[data-sticker]' }];
  },
  renderHTML({ HTMLAttributes }) {
    return ['span', mergeAttributes(HTMLAttributes, { class: 'pp-sticker' })];
  },
  addNodeView() {
    return ReactNodeViewRenderer(StickerView);
  },
});

/* ---------------- shared image insertion ---------------- */

export interface InsertContext {
  /** Returns the id of the entry images should attach to (creates draft if needed). */
  ensureEntryId: () => Promise<string>;
  /** Called after content changed so the screen can schedule a save. */
  onInserted?: () => void;
}

/**
 * Persist an image file as an attachment, then insert a stable
 * attachment node at the current editor selection.
 * Returns false on failure so callers can surface an error.
 */
export async function insertImageFile(
  editor: Editor,
  file: File,
  ctx: InsertContext,
  at?: { from: number; to: number },
): Promise<boolean> {
  if (!file || !file.type.startsWith('image/')) return false;
  try {
    const entryId = await ctx.ensureEntryId();
    const att = await saveAttachment(entryId, file, file.name || 'image');
    const range = at ?? { from: editor.state.selection.from, to: editor.state.selection.to };
    editor.chain().focus().insertContentAt(range, {
      type: 'attachmentImage',
      attrs: { attachmentId: att.id, alt: file.name || 'photo' },
    }).run();
    ctx.onInserted?.();
    return true;
  } catch {
    return false;
  }
}

/** Extract image files from a clipboard/drop event, or null. */
export function imageFilesFrom(data: DataTransfer | null): File[] {
  if (!data) return [];
  const files: File[] = [];
  if (data.files?.length) {
    for (const f of Array.from(data.files)) {
      if (f.type.startsWith('image/')) files.push(f);
    }
  }
  if (!files.length && data.items) {
    for (const item of Array.from(data.items)) {
      if (item.kind === 'file' && item.type.startsWith('image/')) {
        const f = item.getAsFile();
        if (f) files.push(f);
      }
    }
  }
  return files;
}

/** Insert a sticker node at the current selection. */
export function insertSticker(editor: Editor, stickerId: string, onInserted?: () => void): boolean {
  if (!isStickerId(stickerId)) return false;
  editor.chain().focus().insertContent({ type: 'sticker', attrs: { stickerId } }).run();
  onInserted?.();
  return true;
}
