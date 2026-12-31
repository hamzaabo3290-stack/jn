import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import {
  ALL_TRACKABLE_PATHS,
  BRANCHES,
  ENTRIES,
  type BranchId,
} from '../data/atlas';

interface SitemapViewProps {
  visitedPaths: string[];
  savedPaths: string[];
  onNavigate: (path: string) => void;
}

type FilterOption = 'all' | BranchId;

export function SitemapView({ visitedPaths, savedPaths, onNavigate }: SitemapViewProps) {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [query, setQuery] = useState('');

  const totalCount = ALL_TRACKABLE_PATHS.length;
  const visitedCount = ALL_TRACKABLE_PATHS.filter((p) => visitedPaths.includes(p)).length;

  const filteredBranches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BRANCHES.filter((b) => filter === 'all' || b.id === filter)
      .map((branch) => {
        const entries = ENTRIES.filter((e) => e.branchId === branch.id).filter((e) => {
          if (!q) return true;
          return (
            e.title.toLowerCase().includes(q) ||
            e.summary.toLowerCase().includes(q) ||
            e.location.toLowerCase().includes(q) ||
            branch.title.toLowerCase().includes(q)
          );
        });
        return { branch, entries };
      })
      .filter(({ branch, entries }) => {
        if (!q) return true;
        return branch.title.toLowerCase().includes(q) || entries.length > 0;
      });
  }, [filter, query]);

  const filterTabs: { id: FilterOption; label: string }[] = [
    { id: 'all', label: 'All Chapters' },
    ...BRANCHES.map((b) => ({ id: b.id, label: b.shortTitle })),
  ];

  return (
    <div className="page-enter">
      <section className="max-w-[1200px] mx-auto px-6 lg:px-10 pt-10 pb-10 lg:pt-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E5E7EB]">
          <div>
            <p className="text-xs text-[#52525B] mb-3">
              Complete Directory <span aria-hidden="true" className="mx-2 text-[#D1D5DB]">·</span>{' '}
              3 Levels Deep
            </p>
            <h1 className="font-display text-[clamp(2.15rem,3.5vw,3.1rem)] leading-[1.08] font-medium text-[#111827]">
              Site Map
            </h1>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#374151] max-w-[58ch]">
              Every page in Meridian Atlas connects directly to chapters and related studies. Jump to any destination below.
            </p>
          </div>
          <div className="text-left md:text-right shrink-0">
            <p className="font-mono-index text-sm text-[#111827] font-medium">
              {visitedCount} / {totalCount} pages visited
            </p>
            <p className="text-xs text-[#52525B] mt-1">
              {savedPaths.length} saved to reading list
            </p>
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter chapters"
            className="flex items-center gap-1 p-1 bg-[#F3F4F6] rounded-md overflow-x-auto max-w-full"
          >
            {filterTabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1.5 text-sm rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#FFFFFF] text-[#111827] font-medium shadow-xs'
                      : 'text-[#52525B] hover:text-[#111827]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <label className="relative w-full lg:w-72 block">
            <span className="sr-only">Search pages</span>
            <Search
              className="w-4 h-4 text-[#737373] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pages or places..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-[#FFFFFF] border border-[#E5E7EB] rounded-md text-[#111827] placeholder:text-[#737373] focus:outline-none focus:border-[#1E3A8A]"
            />
          </label>
        </div>
      </section>

      {/* Root Home Node + Branches */}
      <section className="max-w-[1200px] mx-auto px-6 lg:px-10 pb-20">
        {filteredBranches.length === 0 ? (
          <div className="border border-[#E5E7EB] bg-[#FFFFFF] p-10 text-center">
            <p className="font-display text-xl text-[#111827]">No matching pages found</p>
            <p className="mt-2 text-sm text-[#52525B]">
              Try a different keyword or switch back to all chapters.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setQuery('');
              }}
              className="mt-5 px-4 py-2 text-sm font-medium bg-[#1E3A8A] text-white rounded-md hover:bg-[#1D4ED8] transition-colors cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {filteredBranches.map(({ branch, entries }) => {
              const branchVisited = visitedPaths.includes(branch.path);
              return (
                <div key={branch.id} className="border border-[#E5E7EB] bg-[#FFFFFF]">
                  <button
                    type="button"
                    onClick={() => onNavigate(branch.path)}
                    className="w-full text-left px-6 py-5 border-b border-[#E5E7EB] bg-[#FAFAFA] hover:bg-[#F3F4F6]/70 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer"
                  >
                    <div>
                      <p className="text-xs text-[#52525B]">
                        <span className="font-mono-index">{branch.index}</span>
                        <span aria-hidden="true" className="mx-2 text-[#D1D5DB]">·</span>
                        <span>{branch.eyebrow}</span>
                        {branchVisited && (
                          <>
                            <span aria-hidden="true" className="mx-2 text-[#D1D5DB]">·</span>
                            <span className="text-[#1E3A8A]">Visited</span>
                          </>
                        )}
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-medium text-[#111827]">
                        {branch.title}
                      </h2>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E3A8A] whitespace-nowrap shrink-0">
                      <span>Open chapter</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>

                  <div className="divide-y divide-[#E5E7EB]">
                    {entries.map((entry) => {
                      const visited = visitedPaths.includes(entry.path);
                      const saved = savedPaths.includes(entry.path);
                      return (
                        <button
                          key={entry.id}
                          type="button"
                          onClick={() => onNavigate(entry.path)}
                          className="group w-full text-left px-6 py-4 hover:bg-[#FAFAFA] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                              <span className="font-mono-index text-xs text-[#52525B]">
                                {entry.index}
                              </span>
                              <span className="font-display text-lg text-[#111827] group-hover:text-[#1E3A8A] transition-colors">
                                {entry.title}
                              </span>
                              <span className="text-xs text-[#52525B]">
                                {entry.location}
                              </span>
                            </div>
                            <p className="mt-1 text-sm text-[#52525B] line-clamp-1">
                              {entry.summary}
                            </p>
                          </div>

                          <div className="flex items-center gap-4 shrink-0 text-xs">
                            {saved && <span className="text-[#1E3A8A] font-medium">Saved</span>}
                            {visited && !saved && (
                              <span className="text-[#52525B]">Visited</span>
                            )}
                            <ArrowRight
                              className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#1E3A8A] group-hover:translate-x-0.5 transition-all"
                              aria-hidden="true"
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
