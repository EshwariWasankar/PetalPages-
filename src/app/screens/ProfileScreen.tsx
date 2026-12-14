import { useNavigate } from 'react-router';
import {
  BookOpen, Brush, Cloud, Download, Heart, Lock, MagicEdit,
  Music, Notebook, Sparkles, Trash, User,
} from 'pixelarticons/react';
import { BottomNav } from '../../components/navigation/BottomNav';
import { Mascot } from '../../components/mascot/Mascot';
import { ScreenHeader, SettingsGroup, SettingsRow } from '../../components/ui/primitives';
import { PxHeart, PxRibbon, PxFlower } from '../../components/templates/pixel';
import { useDiary } from '../state/DiaryContext';

/**
 * My Space — profile hub with real diary stats.
 */
export function ProfileScreen() {
  const navigate = useNavigate();
  const diary = useDiary();
  const total = diary.entries.length;
  const favs = diary.entries.filter((e) => e.isFavorite).length;
  const drafts = diary.drafts.length;
  const earliest = diary.entries.reduce<string | null>(
    (min, e) => (min === null || e.createdAt < min ? e.createdAt : min),
    null,
  );
  const memberSince = earliest
    ? new Date(earliest).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : 'today';

  return (
    <div className="pp-screen">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'linear-gradient(180deg, #f6f0fa 0%, var(--pp-cream) 45%)' }}
      />
      <div className="relative z-10 mx-auto flex w-full max-w-md flex-1 flex-col px-4 pb-4">
        <ScreenHeader eyebrow="My Space" title="Your diary" onBack={() => navigate('/home')} />

        {/* identity card */}
        <div className="pointer-events-none absolute right-3 top-[120px] opacity-55"><PxRibbon px={1.9} /></div>
        <div className="pointer-events-none absolute left-2 top-[180px] opacity-45"><PxFlower px={1.6} /></div>
        <div className="relative mt-1 flex items-center gap-4 rounded-[var(--pp-radius-xl)] border border-[var(--pp-line)] bg-[var(--pp-surface)] px-5 py-5 shadow-[var(--pp-shadow-md)]">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[var(--pp-petal-soft)] bg-[var(--pp-petal-soft)]">
            <Mascot expression="happy" size="sm" hideBubble />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-[18px] font-bold text-[var(--pp-ink)]">You</h2>
            <PxHeart px={1.4} className="absolute right-4 top-4 opacity-60" />
            <p className="text-[12.5px] text-[var(--pp-ink-faint)]"> journaling since {memberSince}</p>
            <div className="mt-1.5 flex flex-wrap gap-2">
              <span className="rounded-full bg-[var(--pp-petal-soft)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--pp-petal-deep)]">
                {total} pages
              </span>
              <span className="rounded-full bg-[#e6e9f4] px-2.5 py-0.5 text-[11px] font-bold text-[#46536e]">
                {favs} favorites
              </span>
              {drafts > 0 && (
                <span className="rounded-full bg-[var(--pp-cream-deep)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--pp-ink-soft)]">
                  {drafts} draft{drafts === 1 ? '' : 's'}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pb-2">
          <SettingsGroup title="Journal">
            <SettingsRow
              icon={<Notebook width={18} height={18} />}
              title="Writing defaults"
              subtitle="Font, paper style and environment"
              onClick={() => navigate('/settings')}
            />
            <SettingsRow
              icon={<Brush width={18} height={18} />}
              title="Templates & colors"
              subtitle="Presets and custom palette"
              onClick={() => navigate('/settings')}
            />
            <SettingsRow
              icon={<BookOpen width={18} height={18} />}
              title="Reflections"
              subtitle="Gentle look back at your pages"
              onClick={() => navigate('/reflections')}
            />
          </SettingsGroup>

          <SettingsGroup title="Sound & companion">
            <SettingsRow
              icon={<Music width={18} height={18} />}
              title="Music & soundscapes"
              subtitle="Signature theme and ambient sound"
              onClick={() => navigate('/settings')}
            />
            <SettingsRow
              icon={<Sparkles width={18} height={18} />}
              title="Companion (Anya)"
              subtitle="Reactions, insights and check-ins"
              onClick={() => navigate('/settings')}
            />
          </SettingsGroup>

          <SettingsGroup title="Privacy & data">
            <SettingsRow
              icon={<Lock width={18} height={18} />}
              title="Privacy & app lock"
              subtitle="Face unlock, privacy screen"
              onClick={() => navigate('/settings')}
            />
            <SettingsRow
              icon={<Download width={18} height={18} />}
              title="Export & backup"
              subtitle="Your entries, always portable"
              onClick={() => navigate('/settings')}
            />
            <SettingsRow
              icon={<Cloud width={18} height={18} />}
              title="Cloud sync"
              subtitle="Optional backup across devices"
              onClick={() => navigate('/settings')}
            />
          </SettingsGroup>

          <SettingsGroup title="Library">
            <SettingsRow
              icon={<MagicEdit width={18} height={18} />}
              title="Custom templates"
              subtitle="Save your favorite page styles"
              onClick={() => navigate('/settings')}
            />
            <SettingsRow
              icon={<Heart width={18} height={18} />}
              title="Favorites"
              subtitle="Your most-loved pages"
              onClick={() => navigate('/archive')}
            />
            <SettingsRow
              icon={<Trash width={18} height={18} />}
              title="Trash"
              subtitle="Recently deleted pages"
              onClick={() => navigate('/trash')}
            />
            <SettingsRow
              icon={<User width={18} height={18} />}
              title="Account"
              subtitle="Local profile — sign-in optional"
              onClick={() => navigate('/settings')}
            />
          </SettingsGroup>

          <p className="mt-6 text-center text-[11px] text-[var(--pp-ink-faint)]">
            PetalPages · your words never leave this device
          </p>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
