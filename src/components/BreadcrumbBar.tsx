import { ArrowLeft, Bookmark, BookmarkCheck, ChevronRight } from 'lucide-react';
import { getBreadcrumbs } from '../data/atlas';

interface BreadcrumbBarProps {
  currentPath: string;
  canGoBack: boolean;
  isSaved: boolean;
  showSaveAction: boolean;
  onNavigate: (path: string) => void;
  onGoBack: () => void;
  onToggleSave: (path: string) => void;
}

export function BreadcrumbBar({
  currentPath,
  canGoBack,
  isSaved,
  showSaveAction,
  onNavigate,
  onGoBack,
  onToggleSave,
}: BreadcrumbBarProps) {
  const crumbs = getBreadcrumbs(currentPath);

  return (
    <div className="border-b border-[#E5E7EB] bg-[#FFFFFF]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          {canGoBack && (
            <button
              type="button"
              onClick={onGoBack}
              className="inline-flex items-center gap-1.5 text-sm text-[#52525B] hover:text-[#111827] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] rounded-sm"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back</span>
            </button>
          )}

          {canGoBack && <span className="h-4 w-px bg-[#E5E7EB] shrink-0" aria-hidden="true" />}

          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm min-w-0 overflow-x-auto">
            {crumbs.map((crumb, idx) => {
              const isLast = idx === crumbs.length - 1;
              return (
                <span key={crumb.path} className="inline-flex items-center gap-1.5 shrink-0">
                  {idx > 0 && (
                    <ChevronRight className="w-3.5 h-3.5 text-[#9CA3AF]" aria-hidden="true" />
                  )}
                  {isLast ? (
                    <span className="text-[#111827] font-medium whitespace-nowrap">
                      {crumb.label}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onNavigate(crumb.path)}
                      className="text-[#52525B] hover:text-[#1E3A8A] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] rounded-sm"
                    >
                      {crumb.label}
                    </button>
                  )}
                </span>
              );
            })}
          </nav>
        </div>

        {showSaveAction && (
          <button
            type="button"
            onClick={() => onToggleSave(currentPath)}
            aria-pressed={isSaved}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] ${
              isSaved
                ? 'border-[#1E3A8A] text-[#1E3A8A] bg-[#1E3A8A]/5'
                : 'border-[#E5E7EB] text-[#374151] hover:border-[#111827] hover:text-[#111827]'
            }`}
          >
            {isSaved ? (
              <>
                <BookmarkCheck className="w-4 h-4" aria-hidden="true" />
                <span>Saved</span>
              </>
            ) : (
              <>
                <Bookmark className="w-4 h-4" aria-hidden="true" />
                <span>Save page</span>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
