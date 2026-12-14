import { useLocation, useNavigate } from 'react-router';
import { Archive, Calendar, Home, Plus, User } from 'pixelarticons/react';
import { audio } from '../../services/audio/AudioManager';

/**
 * Primary bottom navigation — one reusable component (spec §20).
 * Home · Archive · New Entry (emphasized) · Calendar · My Space.
 * Hidden during immersive writing (screens opt out by not rendering it).
 */

interface NavItem {
  label: string;
  path: string;
  icon: (active: boolean) => React.ReactNode;
  center?: boolean;
}

const ITEMS: NavItem[] = [
  {
    label: 'Home',
    path: '/home',
    icon: (a) => <Home width={22} height={22} color={a ? 'var(--pp-petal-deep)' : 'var(--pp-ink-soft)'} />,
  },
  {
    label: 'Archive',
    path: '/archive',
    icon: (a) => <Archive width={22} height={22} color={a ? 'var(--pp-petal-deep)' : 'var(--pp-ink-soft)'} />,
  },
  {
    label: 'New',
    path: '/new',
    center: true,
    icon: () => <Plus width={26} height={26} color="var(--pp-ink)" strokeWidth={2.4} />,
  },
  {
    label: 'Calendar',
    path: '/calendar',
    icon: (a) => <Calendar width={22} height={22} color={a ? 'var(--pp-petal-deep)' : 'var(--pp-ink-soft)'} />,
  },
  {
    label: 'My Space',
    path: '/profile',
    icon: (a) => <User width={22} height={22} color={a ? 'var(--pp-petal-deep)' : 'var(--pp-ink-soft)'} />,
  },
];

export function BottomNav({ className = '' }: { className?: string }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const isActive = (path: string) =>
    path === '/home' ? pathname === '/home' || pathname === '/' : pathname.startsWith(path);

  return (
    <nav
      className={`pp-bottomnav relative z-40 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-2 ${className}`}
      aria-label="Primary"
    >
      <div className="mx-auto flex max-w-md items-end justify-between rounded-[26px] border border-[var(--pp-line)] bg-[var(--pp-surface)]/90 px-2 py-2 shadow-[var(--pp-shadow-md)] backdrop-blur-md">
        {ITEMS.map((item) => {
          const active = isActive(item.path);
          if (item.center) {
            return (
              <button
                key={item.path}
                onClick={() => { audio.playSfx('tab'); navigate(item.path); }}
                aria-label="New entry"
                className="relative -top-7 flex h-14 w-14 items-center justify-center rounded-full border-4 border-[var(--pp-cream)] bg-[var(--pp-petal)] text-[var(--pp-ink)] shadow-[var(--pp-shadow-petal)] transition-transform duration-[var(--pp-dur)] hover:scale-105 active:scale-95"
              >
                {item.icon(active)}
              </button>
            );
          }
          return (
            <button
              key={item.path}
              onClick={() => { audio.playSfx('tab'); navigate(item.path); }}
              className={`flex flex-1 flex-col items-center gap-0.5 rounded-2xl px-1 py-1.5 transition-colors duration-[var(--pp-dur)] ${
                active ? 'text-[var(--pp-petal-deep)]' : 'text-[var(--pp-ink-faint)] hover:text-[var(--pp-ink-soft)]'
              }`}
            >
              {item.icon(active)}
              <span className="text-[10px] font-bold tracking-wide">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
