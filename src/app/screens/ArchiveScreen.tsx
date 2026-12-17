import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { Pencil, Search, Star } from 'pixelarticons/react';
import { BottomNav } from '../../components/navigation/BottomNav';
import { EntryCard } from '../../components/diary/EntryCard';
import { Mascot } from '../../components/mascot/Mascot';
import { FilterChip, ScreenHeader } from '../../components/ui/primitives';
import { PxBook, PxNotebook, PxOpenBook, PxStar4 } from '../../components/templates/pixel';
import { TEMPLATE_LIST, type TemplateId } from '../../domain/constants/templates';
import { useDiary, useAmbientAnimations } from '../state/DiaryContext';
import { toCardData } from '../utils/entryDisplay';

type Filter = 'all' | 'favorites' | TemplateId;

/**
 * Archive — searchable/filterable list of all saved entries, plus a
 * drafts strip for unfinished pages. Fully local (IndexedDB in dev).
 */
export function ArchiveScreen() {
  const navigate = useNavigate();
  const diary = useDiary();
  const ambient = useAmbientAnimations();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [tagFilter, setTagFilter] = useState<string | null>(null);
  const [sortAsc, setSortAsc] = useState(false);

  const usedTemplates = useMemo(
    () => TEMPLATE_LIST.filter((t) => diary.entries.some((e) => e.templateId === t.id)),
    [diary.entries],
  );

  const allTags = useMemo(() => {
    const s = new Set<string>();
    for (const e of diary.entries) for (const t of e.tags) s.add(t.toLowerCase());
    return [...s].sort();
  }, [diary.entries]);

  const entries = useMemo(() => {
    let list = diary.entries.filter((e) => {
      if (filter === 'favorites' && !e.isFavorite) return false;
      if (filter !== 'all' && filter !== 'favorites' && e.templateId !== filter) return false;
      if (tagFilter && !e.tags.some((t) => t.toLowerCase() === tagFilter)) return false;
      if (query) {
        const q = query.toLowerCase();
        return (
          e.title.toLowerCase().includes(q) ||
          e.plainText.toLowerCase().includes(q) ||
          e.tags.some((t) => t.includes(q))
        );
      }
      return true;
    });
    list = [...list].sort((a, b) =>
      sortAsc
        ? a.createdLocalDate.localeCompare(b.createdLocalDate)
        : b.createdAt.localeCompare(a.createdAt),
    );
    return list;
  }, [diary.entries, query, filter, tagFilter, sortAsc]);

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
            <Mascot expression="wink" size="sm" hideBubble className="mr-1" />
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

        {/* tag filters */}
        {allTags.length > 0 && (
          <div className="pp-no-scrollbar -mx-4 mb-3 flex gap-2 overflow-x-auto px-4 pb-1">
            {allTags.map((t) => (
              <FilterChip
                key={t}
                label={`#${t}`}
                active={tagFilter === t}
                onClick={() => setTagFilter(tagFilter === t ? null : t)}
              />
            ))}
          </div>
        )}

        {/* drafts strip */}
        {diary.drafts.length > 0 && (
          <div className="mb-3">
            <p className="mb-1.5 px-1 text-[11px] font-bold uppercase tracking-widest text-[var(--pp-ink-faint)]">
              Unfinished drafts · {diary.drafts.length}
            </p>
            <div className="pp-no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
              {diary.drafts.map((d) => (
                <button
                  key={d.id}
                  onClick={() => navigate(`/write/${d.id}`)}
                  className="flex shrink-0 items-center gap-2 rounded-full border border-dashed border-[var(--pp-line-strong)] bg-[var(--pp-surface)]/90 py-1.5 pl-2 pr-3.5 text-[12px] font-bold text-[var(--pp-ink-soft)]"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--pp-petal-soft)] text-[var(--pp-petal-deep)]">
                    <Pencil width={11} height={11} />
                  </span>
                  {d.title || 'Untitled'}
                </button>
              ))}
            </div>
          </div>
        )}

        <p className="mb-3 px-1 text-[11.5px] font-semibold text-[var(--pp-ink-faint)]">
          {entries.length} {entries.length === 1 ? 'page' : 'pages'}
          {diary.drafts.length > 0 && ` · ${diary.drafts.length} draft${diary.drafts.length === 1 ? '' : 's'}`}
        </p>

        <div className="flex-1 space-y-2.5 overflow-y-auto pb-2">
          {entries.length === 0 ? (
            <div className="rounded-[var(--pp-radius-lg)] border border-dashed border-[var(--pp-line-strong)] bg-[var(--pp-surface)]/70 px-6 py-12 text-center">
              <p className="text-[15px] font-bold text-[var(--pp-ink)]">
                {diary.entries.length === 0 ? 'No pages yet' : 'No pages match'}
              </p>
              <p className="mt-1 text-[13px] text-[var(--pp-ink-faint)]">
                {diary.entries.length === 0
                  ? 'Your first entry is just a tap away.'
                  : 'Try a different search or filter.'}
              </p>
              {diary.entries.length === 0 && ambient && (
                <div className="relative mx-auto mt-4 h-16 w-20" aria-hidden="true">
                  <div className="absolute inset-0" style={{ animation: 'pp-notebook-open 6s ease-in-out infinite' }}>
                    <PxNotebook px={4} className="mx-auto" />
                  </div>
                  <div className="absolute inset-0" style={{ animation: 'pp-notebook-open 6s ease-in-out infinite reverse' }}>
                    <PxOpenBook px={4} className="mx-auto" />
                  </div>
                </div>
              )}
              {diary.entries.length === 0 && (
                <button
                  onClick={() => navigate('/new')}
                  className="mt-4 rounded-full bg-[var(--pp-petal)] px-5 py-2.5 text-[13px] font-bold text-[var(--pp-ink)] shadow-[var(--pp-shadow-petal)]"
                >
                  Write your first page
                </button>
              )}
            </div>
          ) : (
            entries.map((e) => (
              <EntryCard
                key={e.id}
                entry={toCardData(e)}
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

