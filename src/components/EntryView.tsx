import { ArrowRight } from 'lucide-react';
import { ENTRY_MAP, type EntryPage } from '../data/atlas';
import { ImageWithFallback } from './ImageWithFallback';
import { EditorialPlate } from './EditorialPlate';

interface EntryViewProps {
  entry: EntryPage;
  visitedPaths: string[];
  onNavigate: (path: string) => void;
}

export function EntryView({ entry, visitedPaths, onNavigate }: EntryViewProps) {
  const relatedEntries = entry.relatedPaths
    .map((path) => ENTRY_MAP[path])
    .filter((item): item is EntryPage => Boolean(item));

  return (
    <article className="page-enter">
      {/* Header & Visual Plate */}
      <section className="max-w-[1200px] mx-auto px-6 lg:px-10 pt-10 pb-10 lg:pt-14">
        <div className="max-w-3xl">
          <p className="text-xs text-[#52525B] mb-4">
            <span className="font-mono-index">Plate {entry.index}</span>
            <span aria-hidden="true" className="mx-2 text-[#D1D5DB]">·</span>
            <span>{entry.branchTitle}</span>
            <span aria-hidden="true" className="mx-2 text-[#D1D5DB]">·</span>
            <span>{entry.location}</span>
            <span aria-hidden="true" className="mx-2 text-[#D1D5DB]">·</span>
            <span>{entry.readTime}</span>
          </p>

          <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] tracking-tight font-medium text-[#111827]">
            {entry.title}
          </h1>

          <p className="mt-4 text-lg leading-[1.55] text-[#374151] max-w-[60ch]">
            {entry.subtitle}
          </p>
        </div>

        <figure className="mt-10">
          {entry.image ? (
            <div className="aspect-[16/9] max-h-[540px] w-full border border-[#E5E7EB] bg-[#F3F4F6] overflow-hidden">
              <ImageWithFallback
                src={entry.image}
                alt={entry.imageAlt ?? entry.title}
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover"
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
          <figcaption className="mt-2.5 text-xs text-[#52525B] flex flex-wrap items-center justify-between gap-4">
            <span>{entry.caption}</span>
            <span className="font-mono-index">{entry.coordinates}</span>
          </figcaption>
        </figure>
      </section>

      {/* Two-column reading canvas */}
      <section className="max-w-[1200px] mx-auto px-6 lg:px-10 py-10 lg:py-14 border-t border-[#E5E7EB]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Main Essay Column */}
          <div className="lg:col-span-7 max-w-[68ch]">
            <p className="drop-cap text-[17px] leading-[1.8] text-[#111827]">
              {entry.leadParagraph}
            </p>

            <div className="mt-6 space-y-6 text-[16px] leading-[1.8] text-[#374151]">
              {entry.bodyParagraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>

            <blockquote className="my-12 py-8 border-y border-[#E5E7EB]">
              <p className="font-display italic text-2xl lg:text-[28px] leading-[1.35] text-[#111827]">
                “{entry.pullQuote.text}”
              </p>
              <footer className="mt-4 text-xs text-[#52525B]">
                {entry.pullQuote.attribution}
              </footer>
            </blockquote>

            <div>
              <h2 className="font-display text-2xl font-medium text-[#111827] mb-5">
                Observation notes
              </h2>
              <ol className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
                {entry.fieldNotes.map((note, idx) => (
                  <li key={idx} className="py-4 flex gap-4 text-[15px] leading-[1.65] text-[#374151]">
                    <span className="font-mono-index text-xs text-[#1E3A8A] pt-1 shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Accession Metadata Sidebar */}
          <aside className="lg:col-span-5 lg:pl-6">
            <div className="border border-[#E5E7EB] bg-[#FFFFFF] p-6 lg:p-8">
              <h2 className="font-display text-xl font-medium text-[#111827] pb-4 border-b border-[#E5E7EB]">
                Reference specifications
              </h2>
              <dl className="divide-y divide-[#E5E7EB]">
                {entry.specs.map((spec) => (
                  <div key={spec.label} className="py-4 flex flex-col gap-1">
                    <dt className="text-xs text-[#52525B]">{spec.label}</dt>
                    <dd className="text-sm font-medium text-[#111827]">{spec.value}</dd>
                  </div>
                ))}
                <div className="py-4 flex flex-col gap-1">
                  <dt className="text-xs text-[#52525B]">Coordinates</dt>
                  <dd className="font-mono-index text-sm text-[#111827]">{entry.coordinates}</dd>
                </div>
                <div className="py-4 flex flex-col gap-1">
                  <dt className="text-xs text-[#52525B]">Published edition</dt>
                  <dd className="text-sm text-[#111827]">{entry.updated}</dd>
                </div>
              </dl>

              <div className="mt-6 pt-6 border-t border-[#E5E7EB]">
                <button
                  type="button"
                  onClick={() => onNavigate(`/${entry.branchId}`)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E3A8A] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                >
                  <span>Return to {entry.branchTitle} chapter</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Next Page Options */}
      <section className="border-t border-[#E5E7EB] bg-[#FFFFFF]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E5E7EB]">
            <div>
              <h2 className="font-display text-3xl font-medium text-[#111827]">
                Where to go next
              </h2>
              <p className="mt-2 text-sm text-[#52525B]">
                Three related pathways connecting this study to other pages across the atlas.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/sitemap')}
              className="text-sm font-medium text-[#1E3A8A] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Browse full Site Map
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
            {relatedEntries.map((item) => {
              const visited = visitedPaths.includes(item.path);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.path)}
                  className="group text-left p-6 border border-[#E5E7EB] bg-[#FAFAFA] hover:bg-[#FFFFFF] hover:border-[#1E3A8A] transition-colors flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#52525B]">
                      <span>
                        <span className="font-mono-index">{item.index}</span>
                        <span aria-hidden="true" className="mx-1.5 text-[#D1D5DB]">·</span>
                        <span>{item.branchTitle}</span>
                      </span>
                      {visited && (
                        <span className="font-mono-index text-[#1E3A8A]">Visited</span>
                      )}
                    </div>
                    <h3 className="mt-2.5 font-display text-2xl font-medium text-[#111827] group-hover:text-[#1E3A8A] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-[1.6] text-[#374151]">
                      {item.summary}
                    </p>
                  </div>

                  <span className="mt-6 pt-4 border-t border-[#E5E7EB] inline-flex items-center justify-between w-full text-sm font-medium text-[#1E3A8A]">
                    <span>Go to page</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </article>
  );
}
