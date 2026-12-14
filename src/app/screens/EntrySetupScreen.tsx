import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, ChevronRight, Music, Palette, Type } from 'lucide-react';
import sidePeekingTight from '../../assets/mascot/side-peeking-tight.webp';
import { PetalButton, DecoLabel } from '../../components/ui/PetalButton';
import { BottomSheet, SheetOption } from '../../components/ui/BottomSheet';
import { SheetDecor } from '../../components/templates/PaperDecor';

import { BlossomSprig, DecoLayer, Petal } from '../../components/decorations/Decorations';
import { TemplateBackdrop } from '../../components/templates/TemplateBackdrop';
import { TemplatePreview } from '../../components/templates/TemplatePreview';
import { PxBlossom5, PxCoffee, PxCloud2, PxPressedFlower, PxStar4, PxPencil } from '../../components/templates/pixel';
import { WRITING_FONTS, type WritingFontId } from '../../domain/constants/fonts';
import { SOUNDSCAPES } from '../../domain/constants/soundscapes';
import { MY_COLOR_SWATCHES, TEMPLATE_LIST, type TemplateId } from '../../domain/constants/templates';
import type { WritingInitState } from './WritingScreen';
import { useDiary } from '../state/DiaryContext';
import { audio } from '../../services/audio/AudioManager';
import { SoundPreviewButton } from '../../components/ui/SoundPreview';

type SheetKind = 'template' | 'font' | 'sound' | 'color' | null;

/**
 * Entry preparation screen (spec §22): choose environment, font, soundscape,
 * then Start Writing. Nothing here is mandatory — defaults are sensible.
 */
export function EntrySetupScreen() {
  const navigate = useNavigate();
  const diary = useDiary();
  const [templateId, setTemplateId] = useState<TemplateId>('adaptive-diary');
  const [fontId, setFontId] = useState<WritingFontId>('quicksand');
  const [soundscapeId, setSoundscapeId] = useState('silence');
  const [customColor, setCustomColor] = useState<string | null>(null);
  const [sheet, setSheet] = useState<SheetKind>(null);
  const [initialized, setInitialized] = useState(false);

  // Adopt persisted writing defaults once settings load (first visit only)
  useEffect(() => {
    if (!diary.ready || initialized) return;
    setTemplateId(diary.settings.defaultTemplateId as TemplateId);
    setFontId(diary.settings.defaultFontId as WritingFontId);
    setSoundscapeId(diary.settings.defaultSoundscapeId);
    setInitialized(true);
  }, [diary.ready, diary.settings, initialized]);

  const template = TEMPLATE_LIST.find((t) => t.id === templateId)!;
  const font = WRITING_FONTS.find((f) => f.id === fontId)!;
  const soundscape = SOUNDSCAPES.find((s) => s.id === soundscapeId)!;

  const startWriting = () => {
    const state: WritingInitState = {
      templateId,
      fontId,
      soundscapeId,
      customColor: templateId === 'my-color' ? customColor : null,
      adaptiveEnabled: template.allowsAdaptivePalette,
    };
    navigate('/write/new', { state });
  };

  return (
    <div className="pp-screen">
      <TemplateBackdrop templateId={templateId} decor className="flex flex-col">
        <DecoLayer>
          <div className="absolute -right-10 top-16 opacity-40"><Petal size={18} color={template.palette.accent} /></div>
          <div className="absolute left-6 bottom-24 opacity-30"><Petal size={12} color={template.palette.accent} /></div>
        </DecoLayer>

        {/* header */}
        <header className="relative z-10 flex items-center gap-3 px-4 pb-2 pt-[calc(0.75rem+env(safe-area-inset-top))]">
          <button
            onClick={() => navigate(-1)}
            aria-label="Back"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--pp-line)] bg-[var(--pp-surface)]/90 text-[var(--pp-ink-soft)] shadow-[var(--pp-shadow-sm)]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <DecoLabel>New entry</DecoLabel>
            <h1 className="text-[19px] font-bold text-[var(--pp-ink)]">Set the mood of the page</h1>
          </div>
        </header>

        {/* setup card — mascot peeks around the left edge; extra left gutter keeps it on-screen */}
        <div className="relative z-10 mx-auto mt-4 w-full max-w-md flex-1 overflow-x-clip px-4">
          <div className="relative ml-20 w-[calc(100%-5rem)]">
            {/* mascot stands fully visible beside the card's bottom-left edge;
                tight-cropped art ~1/3 of card height, feet at card bottom */}
            <img
              src={sidePeekingTight}
              alt=""
              aria-hidden="true"
              draggable={false}
              className="absolute bottom-0 z-30 object-contain"
              style={{ left: -100, height: 140, width: 'auto' }}
            />
            <div className="relative z-10 rounded-[var(--pp-radius-xl)] border border-[var(--pp-line)] bg-[var(--pp-surface)] p-4 shadow-[var(--pp-shadow-md)]">
            {/* small theme motif pinned inside the card's top-right corner */}
            <div className="absolute right-3 top-3 opacity-70">
              {template.decor === 'petals' && <PxBlossom5 px={1.6} />}
              {template.decor === 'cafe' && <PxCoffee px={1.5} />}
              {template.decor === 'clouds' && <PxCloud2 px={1.5} />}
              {template.decor === 'vintage' && <PxPressedFlower px={1.6} />}
              {template.decor === 'minimal' && <PxStar4 px={1.5} />}
            </div>
            <DecoLabel className="mb-2 block pr-8">Writing environment</DecoLabel>

            {/* environment picker */}
            <button
              onClick={() => setSheet('template')}
              className="mb-3 flex w-full items-center justify-between rounded-[var(--pp-radius-md)] border border-[var(--pp-line)] bg-[var(--pp-cream)] px-3.5 py-3 text-left"
            >
              <span className="flex items-center gap-2.5">
                <span className="h-8 w-8 rounded-lg border border-[var(--pp-line)]" style={{ background: template.palette.bg }} />
                <span>
                  <span className="block text-[14px] font-bold text-[var(--pp-ink)]">{template.name}</span>
                  <span className="block text-[11.5px] text-[var(--pp-ink-faint)]">{template.tagline}</span>
                </span>
              </span>
              <Palette className="h-4 w-4 text-[var(--pp-ink-faint)]" />
            </button>

            {/* font picker */}
            <button
              onClick={() => setSheet('font')}
              className="mb-3 flex w-full items-center justify-between rounded-[var(--pp-radius-md)] border border-[var(--pp-line)] bg-[var(--pp-cream)] px-3.5 py-3 text-left"
            >
              <span className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--pp-line)] bg-white text-[15px]" style={{ fontFamily: font.cssFamily }}>
                  Aa
                </span>
                <span className="text-[14px] font-bold text-[var(--pp-ink)]">{font.label}</span>
              </span>
              <Type className="h-4 w-4 text-[var(--pp-ink-faint)]" />
            </button>

            {/* soundscape picker */}
            <button
              onClick={() => setSheet('sound')}
              className="mb-4 flex w-full items-center justify-between rounded-[var(--pp-radius-md)] border border-[var(--pp-line)] bg-[var(--pp-cream)] px-3.5 py-3 text-left"
            >
              <span className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--pp-line)] bg-white">
                  <Music className="h-4 w-4 text-[var(--pp-petal-deep)]" />
                </span>
                <span>
                  <span className="block text-[14px] font-bold text-[var(--pp-ink)]">{soundscape.name}</span>
                  <span className="block text-[11.5px] text-[var(--pp-ink-faint)]">
                    {soundscape.id === 'silence' ? 'Quiet writing' : 'Soundscape'}
                  </span>
                </span>
              </span>
              <ChevronRight className="h-4 w-4 text-[var(--pp-ink-faint)]" />
            </button>

            <PetalButton size="lg" className="w-full" onClick={startWriting}>
              Start writing
            </PetalButton>
            <p className="mt-3 text-center text-[11.5px] leading-relaxed text-[var(--pp-ink-faint)]">
              Everything stays on this device. AI companion features are optional and off until you say yes.
            </p>
            </div>
          </div>

          {/* stationery accents beside the card */}
          <div className="pointer-events-none absolute right-2 top-2 opacity-60"><PxPencil px={1.8} /></div>
          <div className="pointer-events-none absolute bottom-16 right-4 opacity-50"><PxStar4 px={1.6} /></div>
          <div className="mt-4 flex justify-center opacity-60">
            <BlossomSprig size={44} color={template.palette.accent} />
          </div>
        </div>
      </TemplateBackdrop>

      {/* sheets */}
      <BottomSheet open={sheet === 'template'} onClose={() => setSheet(null)} title="Writing environment" decor={<SheetDecor variant="template" />}>
        <div className="grid grid-cols-2 gap-2.5 pb-2">
          {TEMPLATE_LIST.map((t) => {
            const active = templateId === t.id;
            return (
              <button
                key={t.id}
                onClick={() => { setTemplateId(t.id); setSheet(null); }}
                className={`relative overflow-hidden rounded-[var(--pp-radius-md)] border-2 p-2.5 text-left transition-all ${
                  active ? 'border-[var(--pp-petal-deep)] shadow-[var(--pp-shadow-md)]' : 'border-[var(--pp-line)] hover:border-[var(--pp-petal)]'
                }`}
                style={{ background: t.palette.bg }}
              >
                <TemplatePreview templateId={t.id} palette={t.id === 'my-color' && customColor ? { bg: customColor } : undefined} className="mb-2 w-full" />
                <p className="px-0.5 text-[13px] font-bold" style={{ color: t.palette.ink }}>{t.name}</p>
                <p className="mt-0.5 px-0.5 text-[10.5px] leading-tight" style={{ color: t.palette.ink, opacity: 0.65 }}>{t.tagline}</p>
                {active && <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--pp-petal-deep)] text-[10px] font-bold text-white">✓</span>}
              </button>
            );
          })}
        </div>
      </BottomSheet>

      <BottomSheet open={sheet === 'font'} onClose={() => setSheet(null)} title="Writing font" decor={<SheetDecor variant="font" />}>
        <div className="space-y-2 pb-2">
          {WRITING_FONTS.map((f) => (
            <SheetOption
              key={f.id}
              selected={fontId === f.id}
              onClick={() => { setFontId(f.id); setSheet(null); }}
              title={f.label}
              subtitle={f.sample}
              preview={
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--pp-line)] bg-[var(--pp-surface)] text-[18px]" style={{ fontFamily: f.cssFamily }}>
                  Aa
                </span>
              }
            />
          ))}
        </div>
      </BottomSheet>

      <BottomSheet open={sheet === 'sound'} onClose={() => { audio.previewSoundscape(null); setSheet(null); }} title="Journal soundscape" decor={<SheetDecor variant="sound" />}>
        <div className="space-y-2 pb-2">
          {SOUNDSCAPES.map((s) => (
            <SheetOption
              key={s.id}
              selected={soundscapeId === s.id}
              onClick={() => { setSoundscapeId(s.id); setSheet(null); }}
              title={s.name}
              subtitle={s.id === 'silence' ? 'Write in quiet' : template.recommendedSoundscapes.includes(s.id) ? 'Recommended for this page' : undefined}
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
              onClick={() => { setCustomColor(c); setTemplateId('my-color'); }}
              className={`aspect-square rounded-full border-2 transition-transform hover:scale-105 ${customColor === c ? 'border-[var(--pp-ink)]' : 'border-transparent'}`}
              style={{ background: c }}
              aria-label={`Color ${c}`}
            />
          ))}
        </div>
        <label className="flex items-center gap-3 rounded-[var(--pp-radius-md)] bg-[var(--pp-surface)] px-3.5 py-3">
          <input
            type="color"
            value={customColor ?? '#f7ead9'}
            onChange={(e) => { setCustomColor(e.target.value); setTemplateId('my-color'); }}
            className="h-9 w-12 cursor-pointer rounded-lg border border-[var(--pp-line)] bg-transparent p-1"
            aria-label="Custom color picker"
          />
          <span className="text-[13px] font-bold text-[var(--pp-ink)]">Pick any color</span>
        </label>
        <PetalButton size="md" className="mt-3 w-full" onClick={() => setSheet(null)}>
          Done
        </PetalButton>
      </BottomSheet>
    </div>
  );
}
