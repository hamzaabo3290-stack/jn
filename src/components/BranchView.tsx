import { ArrowRight } from 'lucide-react';
import { BRANCH_MAP, ENTRY_MAP, type BranchPage } from '../data/atlas';
import { ImageWithFallback } from './ImageWithFallback';
import { EditorialPlate } from './EditorialPlate';

interface BranchViewProps {
  branch: BranchPage;
  visitedPaths: string[];
  onNavigate: (path: string) => void;
}

export function BranchView({ branch, visitedPaths, onNavigate }: BranchViewProps) {
  const childEntries = branch.childPaths
    .map((path) => ENTRY_MAP[path])
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  const siblingBranches = branch.siblingPaths
    .map((path) => BRANCH_MAP[path])
    .filter((b): b is BranchPage => Boolean(b));

  return (
    <div className="page-enter">
      {/* Chapter Overview */}
      <section className="max-w-[1200px] mx-auto px-6 lg:px-10 pt-10 pb-14 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs text-[#52525B] mb-4">
                <span className="font-mono-index">Chapter {branch.index}</span>
                <span aria-hidden="true" className="mx-2 text-[#D1D5DB]">·</span>
                <span>{branch.eyebrow}</span>
              </p>
              <h1 className="font-display text-[clamp(2.25rem,3.6vw,3.25rem)] leading-[1.08] tracking-tight font-medium text-[#111827]">
                {branch.title}
              </h1>
              <p className="mt-5 text-[16px] leading-[1.7] text-[#374151] max-w-[48ch]">
                {branch.introParagraph}
              </p>
            </div>

            <dl className="mt-10 pt-6 border-t border-[#E5E7EB] space-y-3">
              {branch.highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex items-baseline justify-between gap-4 text-sm border-b border-[#F3F4F6] pb-3 last:border-b-0 last:pb-0"
                >
                  <dt className="text-[#52525B]">{item.label}</dt>
                  <dd className="text-[#111827] font-medium text-right">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <figure className="lg:col-span-7 flex flex-col">
            <div className="flex-1 min-h-[260px] lg:min-h-[380px] border border-[#E5E7EB] bg-[#F3F4F6] overflow-hidden">
              <ImageWithFallback
                src={branch.image}
                alt={branch.imageAlt}
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-xs text-[#52525B]">{branch.caption}</figcaption>
          </figure>
        </div>
      </section>

      {/* Child Page Options */}
      <section className="border-t border-[#E5E7EB] bg-[#FFFFFF]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E5E7EB]">
            <div>
              <h2 className="font-display text-3xl font-medium text-[#111827]">
                Options in {branch.title}
              </h2>
              <p className="mt-2 text-sm text-[#52525B]">
                Select any option below to open its full study page.
              </p>
            </div>
            <span className="font-mono-index text-xs text-[#52525B] whitespace-nowrap shrink-0">
              {childEntries.length} pages
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
            {childEntries.map((entry) => {
              const visited = visitedPaths.includes(entry.path);
              return (
                <article
                  key={entry.id}
                  className="group border border-[#E5E7EB] bg-[#FAFAFA] hover:bg-[#FFFFFF] transition-colors flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => onNavigate(entry.path)}
                    className="text-left flex flex-col h-full p-5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1E3A8A]"
                  >
                    <div className="mb-5 overflow-hidden border border-[#E5E7EB] bg-[#F3F4F6]">
                      {entry.image ? (
                        <div className="aspect-[16/9]">
                          <ImageWithFallback
                            src={entry.image}
                            alt={entry.imageAlt ?? entry.title}
                            wrapperClassName="w-full h-full"
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </div>
                      ) : (
                        <EditorialPlate
                          variant={entry.plateVariant ?? 'courtyard'}
                          title={entry.title}
                          index={entry.index}
                          coordinates={entry.coordinates}
                        />
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 text-xs text-[#52525B]">
                      <span>
                        <span className="font-mono-index">{entry.index}</span>
                        <span aria-hidden="true" className="mx-1.5 text-[#D1D5DB]">·</span>
                        <span>{entry.readTime}</span>
                      </span>
                      {visited && (
                        <span className="font-mono-index text-[#1E3A8A]">Visited</span>
                      )}
                    </div>

                    <h3 className="mt-2.5 font-display text-2xl font-medium text-[#111827] group-hover:text-[#1E3A8A] transition-colors">
                      {entry.title}
                    </h3>

                    <p className="mt-2 text-sm leading-[1.65] text-[#374151] flex-1">
                      {entry.summary}
                    </p>

                    <div className="mt-6 pt-4 border-t border-[#E5E7EB] flex items-center justify-between text-sm font-medium text-[#1E3A8A]">
                      <span>Open page</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sibling Chapter Navigation */}
      <section className="border-t border-[#E5E7EB] bg-[#FAFAFA]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-14">
          <h2 className="font-display text-2xl font-medium text-[#111827] mb-8">
            Explore other chapters
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {siblingBranches.map((sibling) => (
              <button
                key={sibling.id}
                type="button"
                onClick={() => onNavigate(sibling.path)}
                className="group text-left p-6 border border-[#E5E7EB] bg-[#FFFFFF] hover:border-[#1E3A8A] transition-colors flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]"
              >
                <div>
                  <p className="text-xs text-[#52525B]">
                    <span className="font-mono-index">{sibling.index}</span>
                    <span aria-hidden="true" className="mx-2 text-[#D1D5DB]">·</span>
                    <span>{sibling.eyebrow}</span>
                  </p>
                  <h3 className="mt-2 font-display text-xl text-[#111827] group-hover:text-[#1E3A8A] transition-colors">
                    {sibling.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
                    {sibling.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#1E3A8A]">
                  <span>Go to chapter</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
