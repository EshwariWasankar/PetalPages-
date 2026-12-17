import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router';
import { useEditor, EditorContent } from '@tiptap/react';
import type { Editor } from '@tiptap/core';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import TextAlign from '@tiptap/extension-text-align';
import Placeholder from '@tiptap/extension-placeholder';
import {
  ArrowLeft, Bold, Check, ImagePlus, Italic, List, ListOrdered, Underline as UnderlineIcon,
  Redo2, Undo2, Type, Music, Palette, AlignLeft, AlignCenter, AlignRight, Sticker as StickerIcon,
  NotebookPen, Trash2, Pencil,
} from 'lucide-react';
import { Mascot } from '../../components/mascot/Mascot';
import { TemplateBackdrop, NotebookPaper } from '../../components/templates/TemplateBackdrop';
import { TemplatePreview } from '../../components/templates/TemplatePreview';
import { BottomSheet, SheetOption } from '../../components/ui/BottomSheet';
import { SheetDecor } from '../../components/templates/PaperDecor';

import { DecoLabel, PetalButton } from '../../components/ui/PetalButton';
import { WRITING_FONTS, writingFontById, type WritingFontId } from '../../domain/constants/fonts';
import { SOUNDSCAPES, soundscapeById } from '../../domain/constants/soundscapes';
import { MY_COLOR_SWATCHES, TEMPLATE_LIST, templateById, type TemplateId } from '../../domain/constants/templates';
import type { MascotExpression } from '../../domain/constants/emotions';
import { MASCOT_EXPRESSIONS } from '../../domain/constants/emotions';
import type { DiaryEntry } from '../../domain/models/DiaryEntry';
import { useDiary } from '../state/DiaryContext';
import { sanitizeEditorHtml, htmlToPlainText } from '../../database/sanitize';
import { listPresets, savePreset, deletePreset, type TemplatePreset } from '../../database/presetsStore';
import { resolveEntryPalette, normalizeHex, validatePalette, writingMode as resolveWritingMode, type PaperStyle, type PaletteOverride } from '../../domain/palette/palettes';
import { useEmotionAnalysis } from '../hooks/useEmotionAnalysis';
import type { AnalyzeResponse } from '../../services/api/petalApi';
import { AttachmentImage, Sticker, insertImageFile, insertSticker, imageFilesFrom } from '../editor/extensions';
import { STICKERS, STICKER_CATEGORIES, stickerSvg, type StickerCategory } from '../editor/stickerArt';
import { audio } from '../../services/audio/AudioManager';
import { SoundPreviewButton } from '../../components/ui/SoundPreview';

/** State passed from the /new preparation screen. */
export interface WritingInitState {
  templateId?: TemplateId;
  fontId?: WritingFontId;
  soundscapeId?: string;
  customColor?: string | null;
  adaptiveEnabled?: boolean;
  paperStyle?: PaperStyle;
  paperTexture?: boolean;
  accentColor?: string | null;
  presetId?: string | null;
}

type SheetKind = 'template' | 'font' | 'sound' | 'color' | 'sticker' | 'paper' | 'presets' | null;
type SaveState = 'idle' | 'pending' | 'saving' | 'saved' | 'error';

const PAPER_STYLES: Array<{ id: PaperStyle; label: string; hint: string }> = [
  { id: 'ruled', label: 'Ruled', hint: 'Classic lines' },
  { id: 'grid', label: 'Grid', hint: 'Squares for lists' },
  { id: 'dotted', label: 'Dotted', hint: 'Soft dots' },
  { id: 'blank', label: 'Blank', hint: 'No lines' },
];

export function WritingScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { entryId } = useParams();
  const init = (location.state as WritingInitState | null) ?? {};
  const editingId = entryId && entryId !== 'new' ? entryId : null;

  const diary = useDiary();
  const existing = editingId ? diary.getEntry(editingId) : undefined;

  const [loaded, setLoaded] = useState(!editingId);
  const [entry, setEntry] = useState<DiaryEntry | null>(existing ?? null);

  const [templateId, setTemplateId] = useState<TemplateId>(
    init.templateId ?? (diary.settings.defaultTemplateId as TemplateId) ?? 'adaptive-diary',
  );
  const [fontId, setFontId] = useState<WritingFontId>(
    init.fontId ?? (diary.settings.defaultFontId as WritingFontId) ?? 'quicksand',
  );
  const [fontSize, setFontSize] = useState(diary.settings.defaultFontSize || 17);
  const [soundscapeId, setSoundscapeId] = useState<string>(init.soundscapeId ?? diary.settings.defaultSoundscapeId ?? 'silence');
  const [customColor, setCustomColor] = useState<string | null>(init.customColor ?? null);
  const [adaptiveEnabled, setAdaptiveEnabled] = useState(init.adaptiveEnabled ?? diary.settings.adaptivePaletteEnabled ?? true);
  const [paperStyle, setPaperStyle] = useState<PaperStyle>(
    init.paperStyle ?? diary.settings.defaultPaperStyle ?? 'ruled',
  );
  const [paperTexture, setPaperTexture] = useState(
    init.paperTexture ?? diary.settings.defaultPaperTexture ?? true,
  );
  const [accentColor, setAccentColor] = useState<string | null>(init.accentColor ?? null);
  const [presetId, setPresetId] = useState<string | null>(init.presetId ?? null);
  const [presets, setPresets] = useState<TemplatePreset[]>([]);
  const [presetName, setPresetName] = useState('');
  const [presetEditId, setPresetEditId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [sheet, setSheet] = useState<SheetKind>(null);
  const [mascotExpr, setMascotExpr] = useState<MascotExpression>('neutral-listening');
  const [companionMessage, setCompanionMessage] = useState<string | null>(null);
  const [aiPalette, setAiPalette] = useState<PaletteOverride | null>(null);
  const [dominantMood, setDominantMood] = useState<string | null>(null);
  const [hasTyped, setHasTyped] = useState(false);
  const [saveState, setSaveState] = useState<SaveState>('idle');

  const editorInstanceRef = useRef<Editor | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const entryRef = useRef<DiaryEntry | null>(null);
  const dirtyRef = useRef(false);
  const saveTimer = useRef<number | null>(null);
  const saveChain = useRef<Promise<void>>(Promise.resolve());
  const pendingHtml = useRef<string | null>(null);
  const loadingRef = useRef(false);
  const selRef = useRef<{ from: number; to: number } | null>(null);
  const mascotExprRef = useRef<MascotExpression>('neutral-listening');
  const msgTimerRef = useRef<number | null>(null);
  const lastAnalysisAtRef = useRef(0);
  const [attachError, setAttachError] = useState(false);
  const [stickerCat, setStickerCat] = useState<StickerCategory>('botanical');

  const font = writingFontById(fontId);
  const template = templateById(templateId);

  // ── Phase 5: emotion analysis (enabled by user consent) ───────────
  const enabled = diary.settings.aiAnalysisEnabled;
  const aiPaletteOverrideRef = useRef<PaletteOverride | null>(null);
  const controllerRef = useRef<ReturnType<typeof useEmotionAnalysis>['controller'] | null>(null);

  const getSnapshot = useCallback(() => ({
    text: editorInstanceRef.current?.getText() ?? '',
    title: title.trim(),
  }), [title]);

  const getContext = useCallback(() => ({
    templateId,
    writingMode: resolveWritingMode(templateId, adaptiveEnabled, customColor),
    language: null,
  }), [templateId, adaptiveEnabled, customColor]);

  const onResult = useCallback((resp: AnalyzeResponse) => {
    const ctrl = controllerRef.current;
    if (!ctrl) return;
    const decision = ctrl.decide(resp, mascotExprRef.current, Date.now(), { activelyTyping: Date.now() - lastAnalysisAtRef.current < 2000 });
    lastAnalysisAtRef.current = Date.now();
    mascotExprRef.current = decision.expression;
    setMascotExpr(decision.expression);
    setDominantMood(decision.dominantMood);
    if (decision.message) {
      setCompanionMessage(decision.message);
      if (msgTimerRef.current) window.clearTimeout(msgTimerRef.current);
      msgTimerRef.current = window.setTimeout(() => setCompanionMessage(null), 9000);
    }
    if (decision.palette) {
      aiPaletteOverrideRef.current = decision.palette;
      setAiPalette(decision.palette);
    }
  }, []);

  const onOffline = useCallback(() => {}, []);

  const hook = useEmotionAnalysis({
    enabled,
    getSnapshot,
    getContext,
    expressions: MASCOT_EXPRESSIONS,
    onResult,
    onOffline,
  });
  const { noteChange } = hook;
  controllerRef.current = hook.controller;

  // ── Journaling soundscape lifecycle (spec §12) ────────────────
  // Entering writing mode swaps signature music for the soundscape;
  // leaving restores it. Changes mid-entry crossfade smoothly.
  useEffect(() => {
    audio.enterWriting(soundscapeId);
    return () => audio.exitWriting();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (loaded) audio.setSoundscape(soundscapeId);
  }, [soundscapeId, loaded]);

  // ── Load existing entry (edit mode) ──────────────────────────────
  useEffect(() => {
    if (!editingId || !diary.ready) return;
    const e = diary.getEntry(editingId);
    if (!e || e.deletedAt) { setLoaded(true); return; }
    entryRef.current = e;
    setEntry(e);
    setTitle(e.title);
    setTemplateId(e.templateId);
    setFontId(e.writingFont as WritingFontId);
    setFontSize(e.writingFontSize);
    setSoundscapeId(e.soundscapeId ?? 'silence');
    setCustomColor(e.customColor);
    setAdaptiveEnabled(e.adaptiveTemplateEnabled);
    setPaperStyle(e.paperStyle ?? 'ruled');
    setPaperTexture(e.paperTexture ?? true);
    setAccentColor(e.accentColor);
    setPresetId(e.presetId);
    setHasTyped(!!e.plainText);
    setAiPalette(e.aiPalette ?? null);
    setDominantMood(e.dominantMood ?? null);
    pendingHtml.current = e.contentHtml || '';
    setLoaded(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editingId, diary.ready]);

  // ── Palette (Phase-3 engine: mode-aware, validated) ─────────────
  // AI-adapted palettes only apply in adaptive modes (spec §36/§45).
  const mode = resolveWritingMode(templateId, adaptiveEnabled, customColor);
  const aiOverride = mode === 'adaptive' || mode === 'adaptive-template' ? aiPalette ?? undefined : undefined;
  const resolved = useMemo(
    () => resolveEntryPalette(
      { templateId, customColor, adaptiveTemplateEnabled: adaptiveEnabled, accentColor },
      aiOverride,
    ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [templateId, customColor, adaptiveEnabled, accentColor, aiPalette],
  );
  const paletteOverride = resolved.override;
  const palette = resolved.palette;
  const writingMode = resolved.mode;

  // load custom presets
  useEffect(() => {
    void listPresets().then(setPresets).catch(() => {});
  }, [sheet]);

  // Gentle local mood flavor for the mascot — computed in onUpdate below
  // (placeholder until Phase 5; NOT emotional analysis).

  const applyFont = useCallback((id: WritingFontId) => {
    setFontId(id);
    setFontSize(writingFontById(id).defaultSize);
    dirtyRef.current = true;
  }, []);

  /* ── Persistence ─────────────────────────────────────────────── */

  const buildEntry = useCallback((): DiaryEntry | null => {
    const rawHtml = editorInstanceRef.current?.getHTML() ?? '';
    const html = sanitizeEditorHtml(rawHtml);
    const text = htmlToPlainText(html);
    const isEmpty = !title.trim() && !text && !html.includes('data-attachment') && !html.includes('data-sticker');
    if (isEmpty && !entryRef.current) return null; // nothing worth persisting

    const base: DiaryEntry = entryRef.current ?? {
      id: '', title: '', contentHtml: '', plainText: '',
      createdAt: '', updatedAt: '', createdLocalDate: '', creationTimezone: '',
      status: 'draft', deletedAt: null, isFavorite: false, tags: [],
      templateId: 'adaptive-diary', customColor: null, adaptiveTemplateEnabled: true,
      writingFont: 'quicksand', writingFontSize: 17, soundscapeId: null,
      paperStyle: 'ruled', paperTexture: true, accentColor: null, presetId: null,
      contentRevision: 0, moodLabel: null,
    };

    return {
      ...base,
      title: title.trim(),
      contentHtml: html,
      plainText: text,
      templateId,
      customColor: templateId === 'my-color' ? customColor : null,
      adaptiveTemplateEnabled: adaptiveEnabled,
      writingFont: fontId,
      writingFontSize: fontSize,
      soundscapeId,
      paperStyle,
      paperTexture,
      accentColor: accentColor ? normalizeHex(accentColor) : null,
      presetId,
      moodLabel: mascotExpr === 'neutral-listening' ? null : mascotExpr,
      dominantMood: dominantMood,
      aiPalette: aiPalette,
    };
  }, [title, templateId, customColor, adaptiveEnabled, fontId, fontSize, soundscapeId, paperStyle, paperTexture, accentColor, presetId, mascotExpr, dominantMood, aiPalette]);

  const doPersist = useCallback(async (opts?: { markSaved?: boolean }) => {
    if (!dirtyRef.current && !opts?.markSaved) return;
    const draft = buildEntry();
    if (!draft) { setSaveState('idle'); return; }

    setSaveState('saving');
    try {
      let saved: DiaryEntry;
      if (entryRef.current?.id) {
        saved = await diary.saveEntry({ ...draft, id: entryRef.current.id, status: opts?.markSaved ? 'saved' : entryRef.current.status });
      } else {
        saved = await diary.createEntry({
          title: draft.title,
          contentHtml: draft.contentHtml,
          templateId: draft.templateId,
          customColor: draft.customColor,
          adaptiveTemplateEnabled: draft.adaptiveTemplateEnabled,
          writingFont: draft.writingFont,
          writingFontSize: draft.writingFontSize,
          soundscapeId: draft.soundscapeId,
          paperStyle: draft.paperStyle,
          paperTexture: draft.paperTexture,
          accentColor: draft.accentColor,
          presetId: draft.presetId,
          status: opts?.markSaved ? 'saved' : 'draft',
        });
        // carry over fields createEntry doesn't accept
        saved = await diary.saveEntry({ ...saved, moodLabel: draft.moodLabel, tags: draft.tags });
      }
      entryRef.current = saved;
      setEntry(saved);
      dirtyRef.current = false;
      setSaveState('saved');
    } catch {
      setSaveState('error');
    }
  }, [buildEntry, diary]);

  const persist = useCallback((opts?: { markSaved?: boolean }) => {
    const run = saveChain.current.then(() => doPersist(opts));
    saveChain.current = run.catch(() => {});
    return run;
  }, [doPersist]);

  // debounced autosave ~2.5s after meaningful changes (spec §24)
  const scheduleSave = useCallback(() => {
    dirtyRef.current = true;
    setSaveState('pending');
    if (saveTimer.current) window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => { void persist(); }, 2500);
  }, [persist]);

  const flushSave = useCallback(async () => {
    if (saveTimer.current) { window.clearTimeout(saveTimer.current); saveTimer.current = null; }
    await persist();
  }, [persist]);

  // save on backgrounding / tab hide / before unload
  useEffect(() => {
    const onVis = () => { if (document.visibilityState === 'hidden') void flushSave(); };
    const onBefore = () => { void flushSave(); };
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('beforeunload', onBefore);
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('beforeunload', onBefore);
      void flushSave();
    };
  }, [flushSave]);

  // periodic autosave during continuous writing — covers pauses shorter
  // than the debounce window (spec: autosave must not rely on pauses)
  useEffect(() => {
    const iv = window.setInterval(() => {
      if (dirtyRef.current) void persist();
    }, 15000);
    return () => window.clearInterval(iv);
  }, [persist]);

  /* ── Attachment pipeline ────────────────────────────────────── */

  // ensure a persistent entry id exists for attachments; drains the save
  // chain first so we never create a duplicate draft
  const ensureEntryId = useCallback(async (): Promise<string> => {
    await persist();
    if (entryRef.current?.id) return entryRef.current.id;
    const html = sanitizeEditorHtml(editorInstanceRef.current?.getHTML() ?? '');
    const created = await diary.createEntry({
      title: title.trim(), contentHtml: html,
      templateId, customColor: templateId === 'my-color' ? customColor : null,
      adaptiveTemplateEnabled: adaptiveEnabled, writingFont: fontId,
      writingFontSize: fontSize, soundscapeId,
      paperStyle, paperTexture, accentColor, presetId, status: 'draft',
    });
    entryRef.current = created;
    setEntry(created);
    return created.id;
  }, [persist, diary, title, templateId, customColor, adaptiveEnabled, fontId, fontSize, soundscapeId, paperStyle, paperTexture, accentColor, presetId]);

  const insertCtx = useMemo(() => ({
    ensureEntryId,
    onInserted: () => scheduleSave(),
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [ensureEntryId]);

  // editorProps/onUpdate are bound once at editor creation — always call the
  // latest callbacks through this ref so saves use current state
  const latest = useRef({ scheduleSave, insertCtx });
  latest.current = { scheduleSave, insertCtx };

  /* ── Tiptap editor ──────────────────────────────────────────── */

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: false,
        blockquote: false,
        code: false,
        codeBlock: false,
        horizontalRule: false,
      }),
      Underline,
      TextAlign.configure({ types: ['paragraph'] }),
      Placeholder.configure({ placeholder: 'How are you feeling today? Start anywhere...' }),
      AttachmentImage,
      Sticker,
    ],
    content: '',
    editorProps: {
      attributes: {
        class: 'pp-editor min-h-[38dvh] flex-1 overflow-y-auto px-5 pb-40 pt-1 text-[var(--pp-text-base)] leading-[32px] outline-none',
        'data-placeholder': 'How are you feeling today? Start anywhere...',
      },
      handlePaste: (_view, event) => {
        const files = imageFilesFrom(event.clipboardData);
        const ed = editorInstanceRef.current;
        if (!files.length || !ed) return false;
        event.preventDefault();
        void (async () => {
          for (const f of files) {
            const ok = await insertImageFile(ed, f, latest.current.insertCtx);
            if (!ok) { setAttachError(true); window.setTimeout(() => setAttachError(false), 3500); }
          }
        })();
        return true;
      },
      handleDrop: (_view, event) => {
        const files = imageFilesFrom(event.dataTransfer);
        const ed = editorInstanceRef.current;
        if (!files.length || !ed) return false;
        event.preventDefault();
        void (async () => {
          for (const f of files) {
            const ok = await insertImageFile(ed, f, latest.current.insertCtx);
            if (!ok) { setAttachError(true); window.setTimeout(() => setAttachError(false), 3500); }
          }
        })();
        return true;
      },
    },
    onCreate: ({ editor: e }) => { editorInstanceRef.current = e; },
    onUpdate: ({ editor: e }) => {
      if (loadingRef.current) return;
      const text = e.getText();
      const html = e.getHTML();
      if (text.trim().length > 0 || html.includes('data-attachment') || html.includes('data-sticker')) {
        setHasTyped(true);
      }
      // Phase 5: hook analysis scheduler (if enabled)
      noteChange();
      lastAnalysisAtRef.current = Date.now();
      latest.current.scheduleSave();
    },
  });

  // hydrate stored content once the editor instance exists
  useEffect(() => {
    if (!editor || pendingHtml.current === null) return;
    loadingRef.current = true;
    editor.commands.setContent(pendingHtml.current);
    pendingHtml.current = null;
    loadingRef.current = false;
  }, [editor, editingId, diary.ready]);

  const onTitleChange = (v: string) => { setTitle(v); scheduleSave(); };

  /* ── Photo attachment (file picker) ─────────────────────────── */

  const onPickPhoto = async (file: File | undefined) => {
    const ed = editorInstanceRef.current;
    if (!file || !file.type.startsWith('image/')) {
      if (file) { setAttachError(true); window.setTimeout(() => setAttachError(false), 3500); }
      return;
    }
    if (!ed) return;
    const ok = await insertImageFile(ed, file, insertCtx, selRef.current ?? undefined);
    if (!ok) { setAttachError(true); window.setTimeout(() => setAttachError(false), 3500); }
    selRef.current = null;
  };

  const onPickSticker = (id: string) => {
    const ed = editorInstanceRef.current;
    if (!ed) return;
    if (insertSticker(ed, id)) setSheet(null);
  };

  /* ── Custom presets (Phase 3) ──────────────────────────────── */

  const presetConfig = () => ({
    name: presetName.trim() || 'My preset',
    templateId,
    customColor: templateId === 'my-color' ? customColor : null,
    adaptiveTemplateEnabled: adaptiveEnabled,
    accentColor,
    writingFont: fontId,
    writingFontSize: fontSize,
    soundscapeId,
    paperStyle,
    paperTexture,
  });

  const refreshPresets = async () => setPresets(await listPresets().catch(() => []));

  const applyPreset = (p: TemplatePreset) => {
    setTemplateId(p.templateId);
    setCustomColor(p.customColor);
    setAdaptiveEnabled(p.adaptiveTemplateEnabled);
    setAccentColor(p.accentColor);
    setPaperStyle(p.paperStyle);
    setPaperTexture(p.paperTexture);
    setFontId(p.writingFont as WritingFontId);
    setFontSize(p.writingFontSize);
    setSoundscapeId(p.soundscapeId ?? 'silence');
    setPresetId(p.id);
    setPresetName('');
    setPresetEditId(null);
    setSheet(null);
    scheduleSave();
  };

  const saveCurrentPreset = async (existingId?: string) => {
    const name = presetName.trim();
    if (!name) return;
    const p = await savePreset({ ...presetConfig(), name }, existingId).catch(() => null);
    if (!p) return;
    setPresetId(p.id);
    setPresetName('');
    setPresetEditId(null);
    await refreshPresets();
    scheduleSave();
  };

  const removePreset = async (id: string) => {
    await deletePreset(id).catch(() => {});
    if (presetId === id) setPresetId(null); // entry keeps its snapshot
    await refreshPresets();
    scheduleSave();
  };

  /* ── Done / back ─────────────────────────────────────────────── */

  const finish = async (navigateAway = true) => {
    await flushSave();
    audio.playSfx('success');
    const final = entryRef.current;
    const html = sanitizeEditorHtml(editorInstanceRef.current?.getHTML() ?? '');
    const text = htmlToPlainText(html);
    const isEmpty = !title.trim() && !text && !html.includes('data-attachment') && !html.includes('data-sticker');
    if (isEmpty && final && final.status === 'draft') {
      // empty abandoned draft must not clutter the archive — remove it
      await diary.purgeEntry(final.id);
      entryRef.current = null;
    } else if (final && final.status === 'draft' && !isEmpty) {
      // mark saved on explicit Done
      await diary.saveEntry({ ...final, status: 'saved', title: title.trim(), contentHtml: html, plainText: text });
    }
    if (!navigateAway) return;
    if (editingId) navigate(-1);
    else if (entryRef.current?.id) navigate(`/entry/${entryRef.current.id}`, { replace: true });
    else navigate('/home');
  };

  const onBack = async () => {
    // autosave draft, then leave — draft stays recoverable
    await flushSave();
    navigate(-1);
  };

  const formatButtons: { icon: React.ReactNode; run: () => void; label: string }[] = [
    { icon: <Bold className="h-4 w-4" />, run: () => editor?.chain().focus().toggleBold().run(), label: 'Bold' },
    { icon: <Italic className="h-4 w-4" />, run: () => editor?.chain().focus().toggleItalic().run(), label: 'Italic' },
    { icon: <UnderlineIcon className="h-4 w-4" />, run: () => editor?.chain().focus().toggleUnderline().run(), label: 'Underline' },
    { icon: <List className="h-4 w-4" />, run: () => editor?.chain().focus().toggleBulletList().run(), label: 'Bullets' },
    { icon: <ListOrdered className="h-4 w-4" />, run: () => editor?.chain().focus().toggleOrderedList().run(), label: 'Numbers' },
    { icon: <AlignLeft className="h-4 w-4" />, run: () => editor?.chain().focus().setTextAlign('left').run(), label: 'Align left' },
    { icon: <AlignCenter className="h-4 w-4" />, run: () => editor?.chain().focus().setTextAlign('center').run(), label: 'Align center' },
    { icon: <AlignRight className="h-4 w-4" />, run: () => editor?.chain().focus().setTextAlign('right').run(), label: 'Align right' },
    { icon: <Undo2 className="h-4 w-4" />, run: () => editor?.chain().focus().undo().run(), label: 'Undo' },
    { icon: <Redo2 className="h-4 w-4" />, run: () => editor?.chain().focus().redo().run(), label: 'Redo' },
  ];

  const soundscape = soundscapeById(soundscapeId);
  const recommended = template.recommendedSoundscapes;

  const statusLabel =
    saveState === 'saving' ? 'Saving…'
    : saveState === 'pending' ? 'Unsaved changes'
    : saveState === 'error' ? "Couldn't save"
    : saveState === 'saved' && entry
      ? entry.status === 'draft' ? 'Draft saved' : 'Saved on this device'
    : 'Draft';

  if (editingId && !loaded) {
    return <div className="pp-screen" />;
  }
  const trashedEntry = editingId ? diary.getEntry(editingId)?.deletedAt : null;
  if (editingId && diary.ready && (!existing || trashedEntry) && !entry) {
    return (
      <div className="pp-screen">
        <div className="relative z-10 mx-auto flex w-full max-w-md flex-1 flex-col px-4">
          <header className="flex items-center gap-3 pb-2 pt-[calc(0.75rem+env(safe-area-inset-top))]">
            <button onClick={() => navigate(-1)} aria-label="Back" className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--pp-line)] bg-[var(--pp-surface)]/90 text-[var(--pp-ink-soft)]"><ArrowLeft className="h-4 w-4" /></button>
          </header>
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <p className="text-[16px] font-bold text-[var(--pp-ink)]">Page not found</p>
            <p className="mt-1 text-[13px] text-[var(--pp-ink-faint)]">This entry doesn't exist or was permanently deleted.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pp-screen fixed inset-0 z-40 flex flex-col overflow-hidden">
      <TemplateBackdrop templateId={templateId} palette={paletteOverride} decor>
        {/* ── Minimal top bar ─────────────────────────────── */}
        <header className="relative z-20 flex items-center justify-between px-4 pb-2 pt-[calc(0.5rem+env(safe-area-inset-top))]">
          <button
            onClick={() => void onBack()}
            aria-label="Back"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--pp-line)] bg-[var(--pp-surface)]/90 text-[var(--pp-ink-soft)] shadow-[var(--pp-shadow-sm)] transition-transform active:scale-95"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
          </button>
          <div className="text-center">
            <DecoLabel>{editingId ? 'Editing' : 'New page'}</DecoLabel>
            <p className="text-[12px] font-bold text-[var(--pp-ink-soft)]">
              {entry?.createdLocalDate
                ? new Date(`${entry.createdLocalDate}T12:00:00`).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
                : new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                saveState === 'error'
                  ? 'border-[#e58aa0] bg-[#fdeef1] text-[#b0493e]'
                  : 'border-[var(--pp-line)] bg-[var(--pp-surface)]/90 text-[var(--pp-ink-faint)]'
              }`}
              title={saveState === 'error' ? 'Tap to retry' : undefined}
              onClick={saveState === 'error' ? () => void persist() : undefined}
            >
              {statusLabel}
            </span>
            <button
              onClick={() => void finish(true)}
              className="flex h-9 items-center gap-1 rounded-full bg-[var(--pp-petal)] px-3.5 text-[13px] font-bold text-[var(--pp-ink)] shadow-[var(--pp-shadow-petal)] transition-transform active:scale-95"
            >
              <Check className="h-4 w-4" /> Done
            </button>
          </div>
        </header>

        {/* ── Editor ──────────────────────────────────────── */}
        <div className="relative z-10 mx-auto flex min-h-0 w-full max-w-2xl flex-1 flex-col px-4 pb-2">
          <NotebookPaper templateId={templateId} palette={paletteOverride} paperStyle={paperStyle} texture={paperTexture} surfaceClassName="flex min-h-0 flex-1 flex-col" className="flex min-h-0 flex-1 flex-col">
            {/* title */}
            <input
              value={title}
              onChange={(e) => onTitleChange(e.target.value)}
              placeholder="Title (optional)"
              className="w-full bg-transparent px-5 pb-1 pt-4 text-[19px] font-bold text-[var(--pp-ink)] placeholder:font-medium placeholder:text-[var(--pp-ink-faint)] focus:outline-none"
              style={{ fontFamily: font.cssFamily }}
            />
            {/* body */}
            <div
              className="flex min-h-0 flex-1 flex-col"
              style={{ fontFamily: font.cssFamily, fontSize: `${fontSize}px` }}
            >
              <EditorContent editor={editor} className="flex min-h-0 flex-1 flex-col" />
            </div>
          </NotebookPaper>

          {/* formatting toolbar */}
          <div className="mt-2 flex items-center gap-1 overflow-x-auto rounded-full border border-[var(--pp-line)] bg-[var(--pp-surface)]/90 px-2 py-1.5 shadow-[var(--pp-shadow-sm)] pp-no-scrollbar">
            {formatButtons.map((b) => (
              <button
                key={b.label}
                type="button"
                title={b.label}
                aria-label={b.label}
                onMouseDown={(e) => { e.preventDefault(); b.run(); }}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--pp-ink-soft)] transition-colors hover:bg-[var(--pp-petal-soft)] hover:text-[var(--pp-ink)]"
              >
                {b.icon}
              </button>
            ))}
            <button
              type="button"
              title="Add photo"
              aria-label="Add photo"
              onMouseDown={(e) => {
                e.preventDefault();
                const ed = editorInstanceRef.current;
                selRef.current = ed ? { from: ed.state.selection.from, to: ed.state.selection.to } : null;
                fileRef.current?.click();
              }}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--pp-ink-soft)] transition-colors hover:bg-[var(--pp-petal-soft)] hover:text-[var(--pp-ink)]"
            >
              <ImagePlus className="h-4 w-4" />
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => { void onPickPhoto(e.target.files?.[0]); e.target.value = ''; }}
            />
            <span className="mx-1 h-5 w-px bg-[var(--pp-line)]" />
            <button
              type="button"
              title="Smaller text"
              aria-label="Decrease font size"
              onClick={() => { setFontSize((s) => Math.max(14, s - 1)); scheduleSave(); }}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[13px] font-bold text-[var(--pp-ink-soft)] hover:bg-[var(--pp-petal-soft)]"
            >
              A−
            </button>
            <button
              type="button"
              title="Larger text"
              aria-label="Increase font size"
              onClick={() => { setFontSize((s) => Math.min(30, s + 1)); scheduleSave(); }}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[15px] font-bold text-[var(--pp-ink-soft)] hover:bg-[var(--pp-petal-soft)]"
            >
              A+
            </button>
          </div>
        </div>

        {/* ── Companion (~90px artwork, bubble only as a gentle idle hint) ── */}
        <div className="pointer-events-none absolute inset-x-0 bottom-28 z-30 mx-auto w-full max-w-2xl px-4">
          <div className="relative">
            <div className="absolute bottom-0 right-0">
              <Mascot
                expression={mascotExpr}
                size="lg"
                message={companionMessage}
              />
            </div>
          </div>
        </div>

        {/* ── Control dock (stays above keyboard) ─────────── */}
        <div className="relative z-20 mx-auto w-full max-w-2xl px-3 pb-[calc(0.5rem+env(safe-area-inset-bottom))] pt-1">
          <div className="mx-auto flex max-w-md flex-wrap items-center justify-center gap-1.5 rounded-[22px] border border-[var(--pp-line)] bg-[var(--pp-surface)]/95 px-2.5 py-2 shadow-[var(--pp-shadow-md)] backdrop-blur-md">
            <DockButton
              icon={<Palette className="h-4 w-4" />}
              label={template.name}
              active={sheet === 'template'}
              onClick={() => setSheet(sheet === 'template' ? null : 'template')}
            />
            <DockButton
              icon={<Type className="h-4 w-4" />}
              label={font.label}
              active={sheet === 'font'}
              onClick={() => setSheet(sheet === 'font' ? null : 'font')}
            />
            <DockButton
              icon={<Music className="h-4 w-4" />}
              label={soundscape.name}
              active={sheet === 'sound'}
              onClick={() => setSheet(sheet === 'sound' ? null : 'sound')}
            />
            <DockButton
              icon={<StickerIcon className="h-4 w-4" />}
              label="Stickers"
              active={sheet === 'sticker'}
              onClick={() => setSheet(sheet === 'sticker' ? null : 'sticker')}
            />
            <DockButton
              icon={<NotebookPen className="h-4 w-4" />}
              label="Paper"
              active={sheet === 'paper'}
              onClick={() => setSheet(sheet === 'paper' ? null : 'paper')}
            />
            <DockButton
              icon={<Palette className="h-4 w-4" />}
              label="Presets"
              active={sheet === 'presets'}
              onClick={() => setSheet(sheet === 'presets' ? null : 'presets')}
            />
            {templateId === 'my-color' && (
              <DockButton
                icon={<span className="block h-4 w-4 rounded-full border border-white/60" style={{ background: customColor ?? palette.bg }} />}
                label="Color"
                active={sheet === 'color'}
                onClick={() => setSheet(sheet === 'color' ? null : 'color')}
              />
            )}
          </div>
        </div>
      </TemplateBackdrop>

      {/* ── Sheets ───────────────────────────────────────── */}
      <BottomSheet open={sheet === 'template'} onClose={() => setSheet(null)} title="Writing environment" decor={<SheetDecor variant="template" />}>
        <p className="mb-2 px-1 text-[11.5px] font-semibold text-[var(--pp-ink-faint)]">
          Mode: {writingMode === 'adaptive' ? 'Adaptive Diary'
            : writingMode === 'my-color' ? 'My Color'
            : writingMode === 'adaptive-template' ? 'Adaptive template'
            : 'Static template'}
        </p>
        <div className="grid grid-cols-2 gap-2.5 pb-2">
          {TEMPLATE_LIST.map((t) => {
            const active = templateId === t.id;
            return (
              <button
                key={t.id}
                onClick={() => {
                  setTemplateId(t.id);
                  if (init.fontId == null) setFontId(t.defaultFont as WritingFontId);
                  setSheet(null);
                  scheduleSave();
                }}
                className={`relative overflow-hidden rounded-[var(--pp-radius-md)] border-2 p-2.5 text-left transition-all ${
                  active ? 'border-[var(--pp-petal-deep)] shadow-[var(--pp-shadow-md)]' : 'border-[var(--pp-line)] hover:border-[var(--pp-petal)]'
                }`}
                style={{ background: t.palette.bg }}
              >
                <TemplatePreview templateId={t.id} className="mb-2 w-full" />
                <p className="px-0.5 text-[13px] font-bold" style={{ color: t.palette.ink }}>{t.name}</p>
                <p className="mt-0.5 px-0.5 text-[10.5px] leading-tight" style={{ color: t.palette.ink, opacity: 0.65 }}>{t.tagline}</p>
                {active && (
                  <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--pp-petal-deep)] text-[10px] font-bold text-white">✓</span>
                )}
              </button>
            );
          })}
        </div>
        {templateId === 'my-color' && (
          <p className="pb-2 text-[12px] text-[var(--pp-ink-faint)]">
            Pick any background — text color adjusts automatically for readability.
          </p>
        )}
        <label className="mb-4 flex cursor-pointer items-center justify-between rounded-[var(--pp-radius-md)] bg-[var(--pp-surface)] px-3.5 py-3">
          <span className="text-[13px] font-bold text-[var(--pp-ink)]">Adaptive colors</span>
          <input
            type="checkbox"
            checked={adaptiveEnabled && template.allowsAdaptivePalette}
            disabled={!template.allowsAdaptivePalette}
            onChange={(e) => { setAdaptiveEnabled(e.target.checked); scheduleSave(); }}
            className="h-5 w-5 accent-[var(--pp-petal-deep)]"
          />
        </label>
      </BottomSheet>

      <BottomSheet open={sheet === 'font'} onClose={() => setSheet(null)} title="Writing font" decor={<SheetDecor variant="font" />}>
        <div className="space-y-2 pb-2">
          {WRITING_FONTS.map((f) => (
            <SheetOption
              key={f.id}
              selected={fontId === f.id}
              onClick={() => { applyFont(f.id); setSheet(null); scheduleSave(); }}
              title={f.label}
              subtitle={f.sample}
              preview={
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--pp-line)] bg-[var(--pp-surface)] text-[18px]"
                  style={{ fontFamily: f.cssFamily, color: template.palette.ink }}
                >
                  Aa
                </span>
              }
            />
          ))}
        </div>
      </BottomSheet>

      <BottomSheet open={sheet === 'sound'} onClose={() => { audio.previewSoundscape(null); setSheet(null); }} title="Journal soundscape" decor={<SheetDecor variant="sound" />}>
        <div className="space-y-2 pb-2">
          {recommended.length > 0 && (
            <DecoLabel className="px-1">Suggested for {template.name}</DecoLabel>
          )}
          {SOUNDSCAPES.map((s) => (
            <SheetOption
              key={s.id}
              selected={soundscapeId === s.id}
              onClick={() => { setSoundscapeId(s.id); setSheet(null); scheduleSave(); }}
              title={s.name}
              subtitle={s.id === 'silence' ? 'Write in quiet' : recommended.includes(s.id) ? 'Recommended' : undefined}
              preview={<SoundPreviewButton soundscapeId={s.id} />}
            />
          ))}
        </div>
      </BottomSheet>

      <BottomSheet open={sheet === 'color'} onClose={() => setSheet(null)} title="My color" decor={<SheetDecor variant="color" />}>
        <div className="grid grid-cols-5 gap-2.5 pb-3">
          {MY_COLOR_SWATCHES.map((c) => (
            <button
              key={c}
              onClick={() => { setCustomColor(c); setTemplateId('my-color'); scheduleSave(); }}
              className={`aspect-square rounded-full border-2 transition-transform hover:scale-105 ${
                customColor === c ? 'border-[var(--pp-ink)]' : 'border-transparent'
              }`}
              style={{ background: c }}
              aria-label={`Color ${c}`}
            />
          ))}
        </div>
        <label className="flex items-center gap-3 rounded-[var(--pp-radius-md)] bg-[var(--pp-surface)] px-3.5 py-3">
          <input
            type="color"
            value={customColor ?? '#f7ead9'}
            onChange={(e) => { setCustomColor(e.target.value); setTemplateId('my-color'); scheduleSave(); }}
            className="h-9 w-12 cursor-pointer rounded-lg border border-[var(--pp-line)] bg-transparent p-1"
            aria-label="Custom color picker"
          />
          <span className="text-[13px] font-bold text-[var(--pp-ink)]">Pick any color</span>
        </label>
        <p className="mt-3 text-[12px] leading-relaxed text-[var(--pp-ink-faint)]">
          Your color stays fixed while you write. Companion expressions may still react;
          colors will not change on their own in this mode.
        </p>
        <PetalButton size="md" className="mt-3 w-full" onClick={() => { setSheet(null); scheduleSave(); }}>
          Done
        </PetalButton>
      </BottomSheet>

      <BottomSheet open={sheet === 'sticker'} onClose={() => setSheet(null)} title="Stickers" decor={<SheetDecor variant="sticker" />}>
        <div className="mb-3 flex gap-1.5 overflow-x-auto pb-1 pp-no-scrollbar">
          {STICKER_CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setStickerCat(c.id)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-[12px] font-bold transition-colors ${
                stickerCat === c.id
                  ? 'bg-[var(--pp-petal-deep)] text-white'
                  : 'bg-[var(--pp-surface)] text-[var(--pp-ink-soft)] border border-[var(--pp-line)]'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-5 gap-1.5 pb-2 sm:grid-cols-6">
          {STICKERS.filter((s) => s.category === stickerCat).map((s) => (
            <button
              key={s.id}
              onClick={() => onPickSticker(s.id)}
              title={s.label}
              aria-label={`Sticker ${s.label}`}
              className="flex aspect-square items-center justify-center rounded-xl border border-[var(--pp-line)] bg-[var(--pp-surface)] p-1.5 transition-transform hover:scale-105 active:scale-95"
              dangerouslySetInnerHTML={{ __html: stickerSvg(s.id, 3) }}
            />
          ))}
        </div>
        <p className="pb-2 text-[12px] text-[var(--pp-ink-faint)]">
          Tap a sticker to place it in your entry — tap it again in the text to remove it.
        </p>
      </BottomSheet>

      {/* ── Paper personalization ── */}
      <BottomSheet open={sheet === 'paper'} onClose={() => setSheet(null)} title="Paper & lines" decor={<SheetDecor variant="stationery" />}>
        <DecoLabel className="mb-2 block px-1">Writing lines</DecoLabel>
        <div className="mb-4 grid grid-cols-2 gap-2.5">
          {PAPER_STYLES.map((s) => (
            <button
              key={s.id}
              onClick={() => { setPaperStyle(s.id); scheduleSave(); }}
              className={`rounded-[var(--pp-radius-md)] border-2 px-3 py-3 text-left transition-all ${
                paperStyle === s.id ? 'border-[var(--pp-petal-deep)] bg-[var(--pp-petal-soft)]' : 'border-[var(--pp-line)] bg-[var(--pp-surface)]'
              }`}
            >
              <span
                className="mb-2 block h-9 rounded-md border border-[var(--pp-line)]/60"
                style={{
                  backgroundColor: palette.paper,
                  backgroundImage:
                    s.id === 'ruled' ? 'repeating-linear-gradient(to bottom, transparent 0, transparent 7px, rgba(120,110,120,.25) 7px, rgba(120,110,120,.25) 8px)'
                    : s.id === 'grid' ? 'repeating-linear-gradient(to bottom, transparent 0, transparent 7px, rgba(120,110,120,.22) 7px, rgba(120,110,120,.22) 8px), repeating-linear-gradient(to right, transparent 0, transparent 11px, rgba(120,110,120,.22) 11px, rgba(120,110,120,.22) 12px)'
                    : s.id === 'dotted' ? 'radial-gradient(rgba(120,110,120,.4) 1px, transparent 1px)'
                    : 'none',
                  backgroundSize: s.id === 'dotted' ? '10px 10px' : undefined,
                }}
              />
              <span className="block text-[13px] font-bold text-[var(--pp-ink)]">{s.label}</span>
              <span className="block text-[11px] text-[var(--pp-ink-faint)]">{s.hint}</span>
            </button>
          ))}
        </div>

        <label className="mb-4 flex cursor-pointer items-center justify-between rounded-[var(--pp-radius-md)] bg-[var(--pp-surface)] px-3.5 py-3">
          <span>
            <span className="block text-[13px] font-bold text-[var(--pp-ink)]">Paper texture</span>
            <span className="block text-[11.5px] text-[var(--pp-ink-faint)]">Soft grain like real stationery</span>
          </span>
          <input
            type="checkbox"
            checked={paperTexture}
            onChange={(e) => { setPaperTexture(e.target.checked); scheduleSave(); }}
            className="h-5 w-5 accent-[var(--pp-petal-deep)]"
          />
        </label>

        {template.allowsAdaptivePalette && (
          <div className="rounded-[var(--pp-radius-md)] bg-[var(--pp-surface)] px-3.5 py-3">
            <p className="text-[13px] font-bold text-[var(--pp-ink)]">Accent color</p>
            <p className="mb-2 text-[11.5px] text-[var(--pp-ink-faint)]">
              A gentle accent for rules and decorations — the template's artwork always stays.
            </p>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={accentColor ?? palette.accent}
                onChange={(e) => { setAccentColor(normalizeHex(e.target.value)); scheduleSave(); }}
                className="h-9 w-12 cursor-pointer rounded-lg border border-[var(--pp-line)] bg-transparent p-1"
                aria-label="Accent color"
              />
              {accentColor && (
                <button
                  onClick={() => { setAccentColor(null); scheduleSave(); }}
                  className="text-[12px] font-bold text-[var(--pp-ink-faint)] underline"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        )}
        <PetalButton size="md" className="mt-4 w-full" onClick={() => { setSheet(null); scheduleSave(); }}>
          Done
        </PetalButton>
      </BottomSheet>

      {/* ── Custom presets ── */}
      <BottomSheet open={sheet === 'presets'} onClose={() => setSheet(null)} title="My presets" decor={<SheetDecor variant="presets" />}>
        <p className="mb-3 px-1 text-[12px] leading-relaxed text-[var(--pp-ink-faint)]">
          Save this page's whole look — environment, colors, font, paper — and reuse it anytime.
          Entries keep their own copy, so editing a preset never changes old pages.
        </p>

        {/* save current as preset */}
        <div className="mb-4 flex gap-2">
          <input
            value={presetName}
            onChange={(e) => setPresetName(e.target.value)}
            placeholder="Preset name…"
            className="min-w-0 flex-1 rounded-[var(--pp-radius-md)] border border-[var(--pp-line)] bg-[var(--pp-surface)] px-3.5 py-2.5 text-[13px] font-bold text-[var(--pp-ink)] placeholder:font-medium placeholder:text-[var(--pp-ink-faint)] focus:outline-none"
          />
          <PetalButton
            size="md"
            disabled={!presetName.trim()}
            onClick={() => void saveCurrentPreset(presetEditId ?? undefined)}
          >
            {presetEditId ? 'Update' : 'Save'}
          </PetalButton>
        </div>
        {presetEditId && (
          <button
            onClick={() => { setPresetEditId(null); setPresetName(''); }}
            className="mb-3 px-1 text-[12px] font-bold text-[var(--pp-ink-faint)] underline"
          >
            Cancel editing
          </button>
        )}

        <div className="space-y-2 pb-2">
          {presets.length === 0 && (
            <p className="rounded-[var(--pp-radius-md)] border border-dashed border-[var(--pp-line-strong)] bg-[var(--pp-surface)]/70 px-4 py-6 text-center text-[12.5px] text-[var(--pp-ink-faint)]">
              No presets yet — arrange the page how you like it, name it above, and save.
            </p>
          )}
          {presets.map((p) => {
            const pt = templateById(p.templateId);
            const active = presetId === p.id;
            const editing = presetEditId === p.id;
            return (
              <div
                key={p.id}
                className={`flex items-center gap-3 rounded-[var(--pp-radius-md)] border px-3 py-2.5 transition-all ${
                  active ? 'border-[var(--pp-petal-deep)] bg-[var(--pp-petal-soft)]' : 'border-[var(--pp-line)] bg-[var(--pp-surface)]'
                }`}
              >
                <button
                  onClick={() => applyPreset(p)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left"
                  title="Apply this preset"
                >
                  <TemplatePreview
                    templateId={p.templateId}
                    palette={p.templateId === 'my-color' && p.customColor ? resolveEntryPalette({ templateId: p.templateId, customColor: p.customColor }).override : p.accentColor ? { accent: p.accentColor } : undefined}
                    className="h-10 w-14 shrink-0"
                  />
                  <span className="min-w-0">
                    <span className="block truncate text-[13.5px] font-bold text-[var(--pp-ink)]">
                      {p.name}{active ? ' · current' : ''}
                    </span>
                    <span className="block truncate text-[11.5px] text-[var(--pp-ink-faint)]">
                      {pt.name} · {p.paperStyle} paper{p.paperTexture ? ' +texture' : ''}
                    </span>
                  </span>
                </button>
                <button
                  onClick={() => { setPresetEditId(editing ? null : p.id); setPresetName(editing ? '' : p.name); }}
                  aria-label={`Rename preset ${p.name}`}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--pp-ink-faint)] hover:bg-[var(--pp-petal-soft)]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => void removePreset(p.id)}
                  aria-label={`Delete preset ${p.name}`}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--pp-ink-faint)] hover:bg-[#fdeef1] hover:text-[#b0493e]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
        </div>
        <PetalButton size="md" className="mt-3 w-full" onClick={() => setSheet(null)}>
          Done
        </PetalButton>
      </BottomSheet>

      {attachError && (
        <div className="absolute inset-x-4 bottom-32 z-50 mx-auto max-w-sm rounded-2xl border border-[#e58aa0] bg-[#fff1f3]/95 px-4 py-3 text-center text-[13px] font-bold text-[#b0493e] shadow-[var(--pp-shadow-md)]">
          Couldn't add that image — please try a different file.
        </div>
      )}
    </div>
  );
}

function DockButton({
  icon, label, active, onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-[12px] font-bold transition-colors ${
        active
          ? 'bg-[var(--pp-petal-soft)] text-[var(--pp-petal-deep)]'
          : 'text-[var(--pp-ink-soft)] hover:bg-[var(--pp-petal-soft)]/60'
      }`}
    >
      {icon}
      <span className="max-w-[7rem] truncate">{label}</span>
    </button>
  );
}
