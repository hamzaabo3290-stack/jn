import { ArrowRight } from 'lucide-react';
import {
  ALL_TRACKABLE_PATHS,
  BRANCHES,
  HERO_IMAGE,
  HERO_IMAGE_ALT,
} from '../data/atlas';
import { ImageWithFallback } from './ImageWithFallback';

interface HomeViewProps {
  visitedPaths: string[];
  onNavigate: (path: string) => void;
}

export function HomeView({ visitedPaths, onNavigate }: HomeViewProps) {
  const totalPages = ALL_TRACKABLE_PATHS.length;
  const visitedCount = ALL_TRACKABLE_PATHS.filter((p) => visitedPaths.includes(p)).length;

  return (
    <div className="page-enter">
      {/* Hero Split */}
      <section className="max-w-[1200px] mx-auto px-6 lg:px-10 pt-10 pb-14 lg:pt-14 lg:pb-20 bg-[#000000] text-[#006bff]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm text-[#52525B] mb-5">
                Volume I <span aria-hidden="true" className="mx-2 text-[#D1D5DB]">·</span> 4 Chapters{' '}
                <span aria-hidden="true" className="mx-2 text-[#D1D5DB]">·</span> 12 Studies
              </p>
              <h1 className="font-display text-[clamp(2.35rem,4vw,3.5rem)] leading-[1.08] tracking-tight text-[#111827] font-medium">
                Every page opens onto the next path.
              </h1>
              <p className="mt-6 text-[16px] leading-[1.7] text-[#374151] max-w-[46ch]">
                Meridian Atlas is an interconnected field guide organized across four disciplines.
                Choose a chapter below to enter its collection of dedicated studies, visual plates,
                and cross-referenced pathways.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/architecture')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#1E3A8A] text-white text-sm font-medium rounded-md hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] focus-visible:ring-offset-2"
              >
                <span>Start Exploring</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/sitemap')}
                className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-[#111827] hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] rounded-md"
              >
                <span>View Site Map</span>
              </button>
            </div>
          </div>

          <figure className="lg:col-span-7 flex flex-col">
            <div className="flex-1 min-h-[280px] lg:min-h-[420px] border border-[#E5E7EB] bg-[#F3F4F6] overflow-hidden">
              <ImageWithFallback
                src={HERO_IMAGE}
                alt={HERO_IMAGE_ALT}
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-xs text-[#52525B] flex items-center justify-between gap-4">
              <span>Fig. 0 — Central gallery atrium and daylighting study.</span>
              <span className="font-mono-index shrink-0">
                {visitedCount} / {totalPages} visited
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Main Branch Options */}
      <section className="border-t border-[#E5E7EB] bg-[#FFFFFF]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-16 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-[#E5E7EB]">
            <div>
              <h2 className="font-display text-3xl font-medium tracking-tight text-[#111827]">
                Choose a chapter
              </h2>
              <p className="mt-2 text-sm text-[#52525B] max-w-[54ch]">
                Each chapter opens its own overview page with three focused study pages and direct links into neighboring topics.
              </p>
            </div>
            <span className="font-mono-index text-xs text-[#52525B] whitespace-nowrap shrink-0">
              4 main options
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12 mt-12">
            {BRANCHES.map((branch) => {
              const visitedChildren = branch.childPaths.filter((p) =>
                visitedPaths.includes(p),
              ).length;
              const isVisited = visitedPaths.includes(branch.path);

              return (
                <article key={branch.id} className="group flex flex-col">
                  <button
                    type="button"
                    onClick={() => onNavigate(branch.path)}
                    className="text-left flex flex-col h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] focus-visible:ring-offset-4 rounded-sm"
                  >
                    <div className="aspect-[4/3] w-full border border-[#E5E7EB] bg-[#F3F4F6] overflow-hidden">
                      <ImageWithFallback
                        src={branch.image}
                        alt={branch.imageAlt}
                        wrapperClassName="w-full h-full"
                        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                      />
                    </div>

                    <div className="mt-5 flex items-baseline justify-between gap-4">
                      <p className="text-xs text-[#52525B]">
                        <span className="font-mono-index">{branch.index}</span>
                        <span aria-hidden="true" className="mx-2 text-[#D1D5DB]">·</span>
                        <span>{branch.eyebrow}</span>
                        <span aria-hidden="true" className="mx-2 text-[#D1D5DB]">·</span>
                        <span>3 pages</span>
                      </p>
                      {(isVisited || visitedChildren > 0) && (
                        <span className="font-mono-index text-xs text-[#1E3A8A] shrink-0">
                          {visitedChildren}/3 explored
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-medium text-[#111827] group-hover:text-[#1E3A8A] transition-colors">
                      {branch.title}
                    </h3>

                    <p className="mt-2 text-[15px] leading-[1.6] text-[#374151]">
                      {branch.description}
                    </p>

                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#1E3A8A]">
                      <span>Open {branch.shortTitle}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Secondary Index Row */}
      <section className="border-t border-[#E5E7EB] bg-[#FAFAFA]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-[#E5E7EB]">
            <button
              type="button"
              onClick={() => onNavigate('/sitemap')}
              className="text-left group pt-6 first:pt-0 md:pt-0 md:pr-8 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] rounded-sm"
            >
              <p className="font-mono-index text-xs text-[#52525B]">Directory</p>
              <h3 className="mt-2 font-display text-xl text-[#111827] group-hover:text-[#1E3A8A] transition-colors">
                Full Site Map
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#52525B]">
                Browse every chapter and study in one structured list with search and filtering.
              </p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/saved')}
              className="text-left group pt-6 md:pt-0 md:px-8 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] rounded-sm"
            >
              <p className="font-mono-index text-xs text-[#52525B]">Reading List</p>
              <h3 className="mt-2 font-display text-xl text-[#111827] group-hover:text-[#1E3A8A] transition-colors">
                Saved Pages
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#52525B]">
                Return quickly to bookmarked studies and review your recent browsing trail.
              </p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/architecture/civic-libraries')}
              className="text-left group pt-6 md:pt-0 md:pl-8 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] rounded-sm"
            >
              <p className="font-mono-index text-xs text-[#52525B]">Featured Study</p>
              <h3 className="mt-2 font-display text-xl text-[#111827] group-hover:text-[#1E3A8A] transition-colors">
                Civic Libraries
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#52525B]">
                Jump directly into our reading room study on coffered daylight and acoustics.
              </p>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
