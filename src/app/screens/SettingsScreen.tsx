import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  Brush, Cloud, Download, Heart, KeyboardMusic, Lock, MagicEdit,
  Music, Sparkles, Trash, User,
} from 'pixelarticons/react';
import { ScreenHeader, SettingsGroup, SettingsRow, Toggle } from '../../components/ui/primitives';
import { PxPencil, PxSparkle } from '../../components/templates/pixel';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { SheetDecor } from '../../components/templates/PaperDecor';

import { WRITING_FONTS } from '../../domain/constants/fonts';
import { SOUNDSCAPES } from '../../domain/constants/soundscapes';
import { TEMPLATE_LIST } from '../../domain/constants/templates';
import { useDiary } from '../state/DiaryContext';
import type { AppSettings } from '../../database/settingsStore';
import { audio } from '../../services/audio/AudioManager';
import { SIGNATURE_TRACKS, signatureTrackById } from '../../services/audio/audioAssets';
import { SoundPreviewButton } from '../../components/ui/SoundPreview';

/**
 * Settings — every preference persists to local storage (IndexedDB in
 * dev, SQLite on device). Rows that depend on later phases (sync,
 * export, presets, app lock) open honest explanatory sheets.
 */
export function SettingsScreen() {
  const navigate = useNavigate();
  const diary = useDiary();
  const s = diary.settings;
  const [sheet, setSheet] = useState<'sync' | 'export' | 'presets' | 'privacy' | 'font' | 'sound' | 'template' | 'signature' | null>(null);

  const set = (patch: Partial<AppSettings>) => { void diary.updateSettings(patch); };

  return (
    <div className="pp-screen">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'linear-gradient(180deg, #fdf0f4 0%, var(--pp-cream) 40%)' }}
      />
      <div className="relative z-10 mx-auto flex w-full max-w-md flex-1 flex-col px-4 pb-6">
        <ScreenHeader eyebrow="Preferences" title="Settings" onBack={() => navigate(-1)} />
        <div className="pointer-events-none absolute right-3 top-[118px] opacity-50"><PxPencil px={1.9} /></div>
        <div className="pointer-events-none absolute left-3 top-[200px] opacity-40"><PxSparkle px={1.5} /></div>

        <div className="flex-1 overflow-y-auto pb-2">
          {/* Writing defaults */}
          <SettingsGroup title="Writing defaults">
            <SettingsRow
              icon={<Brush width={18} height={18} />}
              title="Default environment"
              subtitle={TEMPLATE_LIST.find((t) => t.id === s.defaultTemplateId)?.name ?? 'Adaptive Diary'}
              onClick={() => setSheet('template')}
            />
            <SettingsRow
              icon={<KeyboardMusic width={18} height={18} />}
              title="Default font"
              subtitle={WRITING_FONTS.find((f) => f.id === s.defaultFontId)?.label ?? 'Quicksand'}
              onClick={() => setSheet('font')}
            />
          </SettingsGroup>

          {/* Sound */}
          <SettingsGroup title="Sound">
            <SettingsRow
              icon={<Music width={18} height={18} />}
              title="Signature music"
              subtitle={`${signatureTrackById(s.signatureTrackId).name} · Home & browsing`}
              onClick={() => {}}
              trailing={<Toggle checked={s.signatureMusic} onChange={(v) => set({ signatureMusic: v })} label="Signature music" />}
            />
            {s.signatureMusic && (
              <>
                <SettingsRow
                  icon={<Music width={18} height={18} />}
                  title="Signature track"
                  subtitle="Choose the theme that plays while browsing"
                  onClick={() => setSheet('signature')}
                />
                <VolumeRow
                  label="Signature volume"
                  value={s.signatureVolume}
                  onChange={(v) => set({ signatureVolume: v })}
                />
              </>
            )}
            <SettingsRow
              icon={<Cloud width={18} height={18} />}
              title="Soundscapes"
              subtitle="Ambient audio while writing"
              onClick={() => {}}
              trailing={<Toggle checked={s.soundscapesEnabled} onChange={(v) => set({ soundscapesEnabled: v })} label="Soundscapes" />}
            />
            <SettingsRow
              icon={<Sparkles width={18} height={18} />}
              title="Interface sounds"
              subtitle="Soft taps and page turns"
              onClick={() => {}}
              trailing={<Toggle checked={s.interfaceSounds} onChange={(v) => set({ interfaceSounds: v })} label="Interface sounds" />}
            />
            {s.interfaceSounds && (
              <VolumeRow
                label="Effects volume"
                value={s.sfxVolume}
                onChange={(v) => set({ sfxVolume: v })}
              />
            )}
            <SettingsRow
              icon={<Sparkles width={18} height={18} />}
              title="Message chime"
              subtitle="Soft sound for companion messages"
              onClick={() => {}}
              trailing={<Toggle checked={s.messageSounds} onChange={(v) => set({ messageSounds: v })} label="Message chime" />}
            />
            <SettingsRow
              icon={<KeyboardMusic width={18} height={18} />}
              title="Default soundscape"
              subtitle={SOUNDSCAPES.find((sc) => sc.id === s.defaultSoundscapeId)?.name ?? 'Silence'}
              onClick={() => setSheet('sound')}
            />
          </SettingsGroup>

          {/* Companion */}
          <SettingsGroup title="Companion">
            <SettingsRow
              icon={<Sparkles width={18} height={18} />}
              title="AI analysis"
              subtitle="Allow diary text to be sent to the backend for emotional insights"
              trailing={<Toggle checked={s.aiAnalysisEnabled} onChange={(v) => set({ aiAnalysisEnabled: v })} label="AI analysis" />}
            />
            <SettingsRow
              icon={<User width={18} height={18} />}
              title="AI companion (Anya)"
              subtitle={s.companionEnabled ? 'On — optional insights' : 'Off — diary works fully without her'}
              onClick={() => {}}
              trailing={<Toggle checked={s.companionEnabled} onChange={(v) => set({ companionEnabled: v })} label="AI companion" />}
            />
            <SettingsRow
              icon={<Heart width={18} height={18} />}
              title="Companion reactions"
              subtitle="Expressions while you write"
              onClick={() => {}}
              trailing={
                <Toggle
                  checked={s.companionReactions}
                  onChange={(v) => set({ companionReactions: v })}
                  label="Companion reactions"
                  disabled={!s.companionEnabled}
                />
              }
            />
          </SettingsGroup>

          {/* Privacy */}
          <SettingsGroup title="Privacy & security">
            <SettingsRow
              icon={<Lock width={18} height={18} />}
              title="App lock"
              subtitle="Require unlock to open PetalPages"
              trailing={<Toggle checked={s.appLockEnabled} onChange={(v) => set({ appLockEnabled: v })} label="App lock" />}
            />
            <SettingsRow
              icon={<Lock width={18} height={18} />}
              title="Privacy screen"
              subtitle="Hide content in the app switcher"
              trailing={<Toggle checked={s.privacyScreen} onChange={(v) => set({ privacyScreen: v })} label="Privacy screen" />}
            />
            <SettingsRow
              icon={<User width={18} height={18} />}
              title="Privacy policy"
              subtitle="What stays on your device"
              onClick={() => setSheet('privacy')}
            />
          </SettingsGroup>

          {/* Appearance */}
          <SettingsGroup title="Appearance">
            <SettingsRow
              icon={<Sparkles width={18} height={18} />}
              title="Ambient animations"
              subtitle="Gentle motion on decorations & previews"
              trailing={<Toggle checked={s.ambientMotion} onChange={(v) => set({ ambientMotion: v })} label="Ambient animations" />}
            />
            <SettingsRow
              icon={<Sparkles width={18} height={18} />}
              title="Reduce motion"
              subtitle="Calmer animations"
              trailing={<Toggle checked={s.reduceMotion} onChange={(v) => set({ reduceMotion: v })} label="Reduce motion" />}
            />
            <SettingsRow
              icon={<KeyboardMusic width={18} height={18} />}
              title="Larger text"
              subtitle="Bigger writing and labels"
              trailing={<Toggle checked={s.largeText} onChange={(v) => set({ largeText: v })} label="Larger text" />}
            />
          </SettingsGroup>

          {/* Data */}
          <SettingsGroup title="Data">
            <SettingsRow
              icon={<Download width={18} height={18} />}
              title="Export & backup"
              subtitle="Download or restore your diary"
              onClick={() => setSheet('export')}
            />
            <SettingsRow
              icon={<Cloud width={18} height={18} />}
              title="Cloud sync"
              subtitle="Optional sync across devices"
              onClick={() => setSheet('sync')}
            />
            <SettingsRow
              icon={<Trash width={18} height={18} />}
              title="Trash"
              subtitle="Deleted pages (30-day restore)"
              onClick={() => navigate('/trash')}
            />
          </SettingsGroup>

          {/* Customization */}
          <SettingsGroup title="Customize">
            <SettingsRow
              icon={<MagicEdit width={18} height={18} />}
              title="Custom template presets"
              subtitle="Save your own page styles"
              onClick={() => setSheet('presets')}
            />
          </SettingsGroup>

          <p className="mt-6 text-center text-[11px] leading-relaxed text-[var(--pp-ink-faint)]">
            Preferences are saved on this device. Features marked “soon”
            arrive in later phases.
          </p>
        </div>
      </div>

      {/* ── explanatory sheets (honest about later phases) ── */}
      <BottomSheet open={sheet === 'sync'} onClose={() => setSheet(null)} title="Cloud sync" decor={<SheetDecor variant="settings" />}>
        <p className="px-1 pb-4 text-[13.5px] leading-relaxed text-[var(--pp-ink-soft)]">
          Optional end-to-end encrypted sync arrives in a later phase.
          Until then everything lives only on this device — no account,
          no cloud, nothing to leak.
        </p>
        <div className="rounded-[var(--pp-radius-md)] bg-[var(--pp-cream)] p-3.5 text-[12.5px] text-[var(--pp-ink-soft)]">
          🔒 Planned: encrypted backup, device-to-device restore, conflict-free merge.
        </div>
      </BottomSheet>

      <BottomSheet open={sheet === 'export'} onClose={() => setSheet(null)} title="Export & backup" decor={<SheetDecor variant="stationery" />}>
        <p className="px-1 pb-4 text-[13.5px] leading-relaxed text-[var(--pp-ink-soft)]">
          Export to PDF/JSON and automatic local backups are planned for a
          later phase. Your entries will always remain exportable — that's
          a core promise of PetalPages.
        </p>
        <div className="space-y-2 pb-2">
          {['Export as PDF', 'Export as JSON', 'Restore from backup'].map((label) => (
            <button
              key={label}
              onClick={() => setSheet(null)}
              className="flex w-full items-center justify-between rounded-[var(--pp-radius-md)] border border-[var(--pp-line)] bg-[var(--pp-surface)] px-4 py-3 text-[14px] font-bold text-[var(--pp-ink)] opacity-70"
            >
              {label}
              <span className="text-[11px] font-bold uppercase tracking-wide text-[var(--pp-ink-faint)]">soon</span>
            </button>
          ))}
        </div>
      </BottomSheet>

      <BottomSheet open={sheet === 'presets'} onClose={() => setSheet(null)} title="Custom presets" decor={<SheetDecor variant="stationery" />}>
        <p className="px-1 pb-3 text-[13px] leading-relaxed text-[var(--pp-ink-faint)]">
          Save any combination of environment, font, color and decorations as
          a one-tap preset. Presets arrive with template editing.
        </p>
        <div className="grid grid-cols-2 gap-2.5 pb-2">
          {['Morning pages', 'Rainy day', 'Gratitude'].map((name) => (
            <div key={name} className="rounded-[var(--pp-radius-md)] border border-[var(--pp-line)] bg-[var(--pp-surface)] p-3 opacity-70">
              <div className="mb-2 h-10 rounded-lg" style={{ background: 'linear-gradient(135deg,#ffd9e2,#e6e9f4)' }} />
              <p className="text-[13px] font-bold text-[var(--pp-ink)]">{name}</p>
              <p className="text-[10.5px] text-[var(--pp-ink-faint)]">Preset · coming soon</p>
            </div>
          ))}
        </div>
      </BottomSheet>

      <BottomSheet open={sheet === 'template'} onClose={() => setSheet(null)} title="Default environment" decor={<SheetDecor variant="template" />}>
        <div className="grid grid-cols-2 gap-2.5 pb-2">
          {TEMPLATE_LIST.map((t) => {
            const active = s.defaultTemplateId === t.id;
            return (
              <button
                key={t.id}
                onClick={() => { set({ defaultTemplateId: t.id }); setSheet(null); }}
                className={`relative overflow-hidden rounded-[var(--pp-radius-md)] border-2 p-2.5 text-left transition-all ${
                  active ? 'border-[var(--pp-petal-deep)] shadow-[var(--pp-shadow-md)]' : 'border-[var(--pp-line)] hover:border-[var(--pp-petal)]'
                }`}
                style={{ background: t.palette.bg }}
              >
                <div className="mb-2 h-10 rounded-lg border border-black/5" style={{ background: t.palette.bg }} />
                <p className="px-0.5 text-[13px] font-bold" style={{ color: t.palette.ink }}>{t.name}</p>
                <p className="mt-0.5 px-0.5 text-[10.5px] leading-tight" style={{ color: t.palette.ink, opacity: 0.65 }}>{t.tagline}</p>
                {active && <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--pp-petal-deep)] text-[10px] font-bold text-white">✓</span>}
              </button>
            );
          })}
        </div>
      </BottomSheet>

      <BottomSheet open={sheet === 'font'} onClose={() => setSheet(null)} title="Default writing font" decor={<SheetDecor variant="font" />}>
        <div className="space-y-2 pb-2">
          {WRITING_FONTS.map((f) => (
            <button
              key={f.id}
              onClick={() => { set({ defaultFontId: f.id }); setSheet(null); }}
              className={`flex w-full items-center justify-between rounded-[var(--pp-radius-md)] border px-4 py-3 text-left transition-all ${
                s.defaultFontId === f.id ? 'border-[var(--pp-petal-deep)] bg-[var(--pp-petal-soft)]' : 'border-[var(--pp-line)] bg-[var(--pp-surface)]'
              }`}
            >
              <span>
                <span className="block text-[14px] font-bold text-[var(--pp-ink)]">{f.label}</span>
                <span className="block text-[12px] text-[var(--pp-ink-faint)]">{f.sample}</span>
              </span>
              <span className="text-[20px]" style={{ fontFamily: f.cssFamily }}>Aa</span>
            </button>
          ))}
        </div>
      </BottomSheet>

      <BottomSheet open={sheet === 'signature'} onClose={() => setSheet(null)} title="Signature music" decor={<SheetDecor variant="sound" />}>
        <p className="px-1 pb-3 text-[12.5px] leading-relaxed text-[var(--pp-ink-faint)]">
          Plays gently while you browse — it pauses automatically while you write.
        </p>
        <div className="space-y-2 pb-2">
          {SIGNATURE_TRACKS.map((t) => (
            <button
              key={t.id}
              onClick={() => { set({ signatureTrackId: t.id }); setSheet(null); }}
              className={`flex w-full items-center justify-between rounded-[var(--pp-radius-md)] border px-4 py-3 text-left transition-all ${
                s.signatureTrackId === t.id ? 'border-[var(--pp-petal-deep)] bg-[var(--pp-petal-soft)]' : 'border-[var(--pp-line)] bg-[var(--pp-surface)]'
              }`}
            >
              <span className="text-[14px] font-bold text-[var(--pp-ink)]">{t.name}</span>
              {s.signatureTrackId === t.id && <span className="text-[12px] font-bold text-[var(--pp-petal-deep)]">✓</span>}
            </button>
          ))}
        </div>
      </BottomSheet>

      <BottomSheet open={sheet === 'sound'} onClose={() => { audio.previewSoundscape(null); setSheet(null); }} title="Default soundscape" decor={<SheetDecor variant="sound" />}>
        <div className="space-y-2 pb-2">
          {SOUNDSCAPES.map((sc) => (
            <div
              key={sc.id}
              className={`flex w-full items-center gap-2 rounded-[var(--pp-radius-md)] border px-2 py-2 transition-all ${
                s.defaultSoundscapeId === sc.id ? 'border-[var(--pp-petal-deep)] bg-[var(--pp-petal-soft)]' : 'border-[var(--pp-line)] bg-[var(--pp-surface)]'
              }`}
            >
              <button
                className="flex min-w-0 flex-1 items-center justify-between px-2 py-1 text-left"
                onClick={() => { set({ defaultSoundscapeId: sc.id }); setSheet(null); }}
              >
                <span className="text-[14px] font-bold text-[var(--pp-ink)]">{sc.name}</span>
                {s.defaultSoundscapeId === sc.id && <span className="text-[12px] font-bold text-[var(--pp-petal-deep)]">✓</span>}
              </button>
              <SoundPreviewButton soundscapeId={sc.id} />
            </div>
          ))}
        </div>
      </BottomSheet>

      <BottomSheet open={sheet === 'privacy'} onClose={() => setSheet(null)} title="Privacy promise" decor={<SheetDecor variant="settings" />}>
        <div className="space-y-2.5 px-1 pb-2 text-[13.5px] leading-relaxed text-[var(--pp-ink-soft)]">
          <p><strong className="text-[var(--pp-ink)]">On this device.</strong> Entries, moods and drafts never leave your phone unless you explicitly export or sync them.</p>
          <p><strong className="text-[var(--pp-ink)]">Optional companion.</strong> AI features are off by default and only run with your consent.</p>
          <p><strong className="text-[var(--pp-ink)]">No ads, no tracking.</strong> PetalPages has no accounts required and no data brokerage — ever.</p>
        </div>
      </BottomSheet>
    </div>
  );
}

/** Soft range slider row used for audio volumes. */
function VolumeRow({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <div className="flex items-center gap-3 px-4 py-2.5">
      <span className="w-32 shrink-0 text-[12.5px] font-semibold text-[var(--pp-ink-soft)]">{label}</span>
      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(value * 100)}
        onChange={(e) => onChange(Number(e.target.value) / 100)}
        aria-label={label}
        className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-[var(--pp-line)] accent-[var(--pp-petal-deep)]"
      />
      <span className="w-8 text-right text-[11px] font-bold text-[var(--pp-ink-faint)]">{Math.round(value * 100)}</span>
    </div>
  );
}
