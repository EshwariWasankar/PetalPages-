import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { Search, Star } from 'pixelarticons/react';
import { BottomNav } from '../../components/navigation/BottomNav';
import { EntryCard } from '../../components/diary/EntryCard';
import { Mascot } from '../../components/mascot/Mascot';
import { FilterChip, ScreenHeader } from '../../components/ui/primitives';
import { PxBook, PxNotebook, PxStar4 } from '../../components/templates/pixel';
import { TEMPLATE_LIST } from '../../domain/constants/templates';
import { DEMO_ENTRIES } from '../fixtures/demoEntries';

type Filter = 'all' | 'favorites' | TemplateIdFilter;
type TemplateIdFilter = (typeof TEMPLATE_LIST)[number]['id'];

/**
 * Archive — searchable/filterable list of all entries.
 * ⚠️ Renders DEMO_ENTRIES fixture until the entries repository lands (Phase 2).
 */
export function ArchiveScreen() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [sortAsc, setSortAsc] = useState(false);

  const usedTemplates = useMemo(
    () => TEMPLATE_LIST.filter((t) => DEMO_ENTRIES.some((e) => e.templateId === t.id)),
    [],
  );

  const entries = useMemo(() => {
    let list = DEMO_ENTRIES.filter((e) => {
      if (filter === 'favorites' && !e.favorite) return false;
      if (filter !== 'all' && filter !== 'favorites' && e.templateId !== filter) return false;
      if (query) {
        const q = query.toLowerCase();
        return e.title.toLowerCase().includes(q) || e.preview.toLowerCase().includes(q);
      }
      return true;
    });
    list = [...list].sort((a, b) =>
      sortAsc
        ? a.createdLocalDate.localeCompare(b.createdLocalDate)
        : b.createdLocalDate.localeCompare(a.createdLocalDate),
    );
    return list;
  }, [query, filter, sortAsc]);

  return (
    <div className="pp-screen">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'linear-gradient(180deg, #fdf0f4 0%, var(--pp-cream) 40%)' }}
      />
      <div className="relative z-10 mx-auto flex w-full max-w-md flex-1 flex-col px-4 pb-4">
        <div className="pointer-events-none absolute right-3 top-[74px] opacity-55"><PxBook px={2} /></div>
        <div className="pointer-events-none absolute right-14 top-[150px] opacity-45"><PxNotebook px={1.6} /></div>
        <div className="pointer-events-none absolute left-2 top-[210px] opacity-40"><PxStar4 px={1.5} /></div>
        <ScreenHeader
          eyebrow="Your diary"
          title="Archive"
          onBack={() => navigate(-1)}
          action={
            <Mascot expression="wink" size="xs" hideBubble className="mr-1" />
          }
        />

        {/* search */}
        <label className="mb-3 flex items-center gap-2.5 rounded-[var(--pp-radius-md)] border border-[var(--pp-line)] bg-[var(--pp-surface)] px-3.5 py-2.5 shadow-[var(--pp-shadow-sm)]">
          <Search width={16} height={16} color="var(--pp-ink-faint)" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search your pages…"
            className="w-full bg-transparent text-[14px] font-medium text-[var(--pp-ink)] placeholder:text-[var(--pp-ink-faint)] focus:outline-none"
          />
        </label>

        {/* filters */}
        <div className="pp-no-scrollbar -mx-4 mb-3 flex gap-2 overflow-x-auto px-4 pb-1">
          <FilterChip label="All" active={filter === 'all'} onClick={() => setFilter('all')} />
          <FilterChip
            label="Favorites"
            active={filter === 'favorites'}
            onClick={() => setFilter(filter === 'favorites' ? 'all' : 'favorites')}
          />
          {usedTemplates.map((t) => (
            <FilterChip
              key={t.id}
              label={t.name}
              active={filter === t.id}
              onClick={() => setFilter(filter === t.id ? 'all' : t.id)}
            />
          ))}
          <button
            onClick={() => setSortAsc((s) => !s)}
            className="flex shrink-0 items-center gap-1 rounded-full border border-[var(--pp-line)] bg-[var(--pp-surface)] px-3 py-1.5 text-[12px] font-bold text-[var(--pp-ink-soft)]"
          >
            <Star width={12} height={12} />
            {sortAsc ? 'Oldest' : 'Newest'}
          </button>
        </div>

        <p className="mb-3 px-1 text-[11.5px] font-semibold text-[var(--pp-ink-faint)]">
          {entries.length} {entries.length === 1 ? 'page' : 'pages'}
          <span className="ml-2 font-normal">· sample pages for preview</span>
        </p>

        <div className="flex-1 space-y-2.5 overflow-y-auto pb-2">
          {entries.length === 0 ? (
            <div className="rounded-[var(--pp-radius-lg)] border border-dashed border-[var(--pp-line-strong)] bg-[var(--pp-surface)]/70 px-6 py-12 text-center">
              <p className="text-[15px] font-bold text-[var(--pp-ink)]">No pages match</p>
              <p className="mt-1 text-[13px] text-[var(--pp-ink-faint)]">Try a different search or filter.</p>
            </div>
          ) : (
            entries.map((e) => (
              <EntryCard
                key={e.id}
                entry={{
                  id: e.id,
                  title: e.title,
                  preview: e.preview,
                  dateLabel: e.dateLabel,
                  moodLabel: e.mood,
                  templateId: e.templateId,
                  favorite: e.favorite,
                }}
                onClick={() => navigate(`/entry/${e.id}`)}
              />
            ))
          )}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}

