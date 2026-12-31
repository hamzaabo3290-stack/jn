import { ArrowRight, Trash2 } from 'lucide-react';
import { getPageSummary, getPageTitle } from '../data/atlas';

interface SavedViewProps {
  savedPaths: string[];
  historyTrail: string[];
  onNavigate: (path: string) => void;
  onRemoveSaved: (path: string) => void;
  onClearHistory: () => void;
}

export function SavedView({
  savedPaths,
  historyTrail,
  onNavigate,
  onRemoveSaved,
  onClearHistory,
}: SavedViewProps) {
  return (
    <div className="page-enter max-w-[1200px] mx-auto px-6 lg:px-10 py-10 lg:py-14">
      <div className="pb-8 border-b border-[#E5E7EB]">
        <p className="text-xs text-[#52525B] mb-3">
          Reading List <span aria-hidden="true" className="mx-2 text-[#D1D5DB]">·</span> Stored in this browser
        </p>
        <h1 className="font-display text-[clamp(2.15rem,3.5vw,3.1rem)] leading-[1.08] font-medium text-[#111827]">
          Saved Pages
        </h1>
        <p className="mt-3 text-[15px] leading-[1.65] text-[#374151] max-w-[58ch]">
          Bookmark any chapter or study while browsing to keep it here for quick return.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-10">
        {/* Bookmarks */}
        <section className="lg:col-span-7">
          <div className="flex items-baseline justify-between mb-5">
            <h2 className="font-display text-2xl font-medium text-[#111827]">
              Bookmarked
            </h2>
            <span className="font-mono-index text-xs text-[#52525B]">
              {savedPaths.length} {savedPaths.length === 1 ? 'page' : 'pages'}
            </span>
          </div>

          {savedPaths.length === 0 ? (
            <div className="border border-[#E5E7EB] bg-[#FFFFFF] p-8">
              <p className="font-display text-xl text-[#111827]">No pages saved yet</p>
              <p className="mt-2 text-sm text-[#52525B] leading-relaxed max-w-[44ch]">
                Open any chapter or study and click “Save page” in the top bar to collect your favorites here.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/architecture')}
                className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-[#1E3A8A] text-white text-sm font-medium rounded-md hover:bg-[#1D4ED8] transition-colors cursor-pointer"
              >
                <span>Explore chapters</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E5E7EB] border border-[#E5E7EB] bg-[#FFFFFF]">
              {savedPaths.map((path) => (
                <li key={path} className="p-5 flex items-start justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate(path)}
                    className="group text-left min-w-0 flex-1 cursor-pointer"
                  >
                    <h3 className="font-display text-xl text-[#111827] group-hover:text-[#1E3A8A] transition-colors">
                      {getPageTitle(path)}
                    </h3>
                    <p className="mt-1 text-sm text-[#52525B] leading-relaxed">
                      {getPageSummary(path)}
                    </p>
                  </button>

                  <div className="flex items-center gap-2 shrink-0 pt-1">
                    <button
                      type="button"
                      onClick={() => onNavigate(path)}
                      className="px-3 py-1.5 text-xs font-medium text-[#1E3A8A] hover:bg-[#F3F4F6] rounded transition-colors cursor-pointer"
                    >
                      Open
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveSaved(path)}
                      aria-label={`Remove ${getPageTitle(path)} from saved pages`}
                      className="p-1.5 text-[#737373] hover:text-[#111827] hover:bg-[#F3F4F6] rounded transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Recent Trail */}
        <aside className="lg:col-span-5">
          <div className="flex items-baseline justify-between mb-5">
            <h2 className="font-display text-2xl font-medium text-[#111827]">
              Recent trail
            </h2>
            {historyTrail.length > 0 && (
              <button
                type="button"
                onClick={onClearHistory}
                className="text-xs text-[#52525B] hover:text-[#111827] transition-colors cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {historyTrail.length === 0 ? (
            <div className="border border-[#E5E7EB] bg-[#FFFFFF] p-6">
              <p className="text-sm text-[#52525B]">
                Your recently opened pages will appear here as you move through the atlas.
              </p>
            </div>
          ) : (
            <ol className="divide-y divide-[#E5E7EB] border border-[#E5E7EB] bg-[#FFFFFF]">
              {historyTrail.slice(0, 10).map((path, index) => (
                <li key={`${path}-${index}`}>
                  <button
                    type="button"
                    onClick={() => onNavigate(path)}
                    className="group w-full text-left px-5 py-3.5 hover:bg-[#FAFAFA] transition-colors flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-mono-index text-xs text-[#737373] w-5 shrink-0">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-sm font-medium text-[#111827] group-hover:text-[#1E3A8A] truncate">
                        {getPageTitle(path)}
                      </span>
                    </div>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-[#9CA3AF] group-hover:text-[#1E3A8A] shrink-0"
                      aria-hidden="true"
                    />
                  </button>
                </li>
              ))}
            </ol>
          )}
        </aside>
      </div>
    </div>
  );
}
