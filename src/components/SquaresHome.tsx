import { ArrowLeft } from 'lucide-react';
import { HOME_QUESTION, SQUARE_PAGES } from '../data/pages';

interface SquaresHomeProps {
  onNavigate: (path: string) => void;
  onBack: () => void;
}

const STAGGER_CLASSES = [
  'delay-1',
  'delay-2',
  'delay-3',
  'delay-4',
  'delay-5',
  'delay-6',
  'delay-7',
];

export function SquaresHome({ onNavigate, onBack }: SquaresHomeProps) {
  return (
    <section
      aria-label="Main sections"
      className="page-enter w-full max-w-[1400px] mx-auto px-6 lg:px-10 min-h-screen flex flex-col justify-center py-12"
    >
      <p
        dir="rtl"
        className="anim-fade-up text-center font-[var(--font-arabic)] text-xl sm:text-2xl font-medium text-[#60A5FA] mb-8 tracking-normal"
      >
        يا الله اللهم صلي على محمد و اخيرا طبت المحروسة
      </p>

      <h1
        dir="rtl"
        className="anim-fade-up delay-1 text-center font-[var(--font-arabic)] text-3xl sm:text-4xl font-semibold text-[#60A5FA] mb-12 tracking-normal"
      >
        {HOME_QUESTION}
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 lg:gap-5 w-full">
        {SQUARE_PAGES.map((page, index) => (
          <button
            key={page.id}
            type="button"
            onClick={() => onNavigate(page.path)}
            className={`anim-pop-in ${STAGGER_CLASSES[index] ?? 'delay-7'} group relative aspect-square w-full border border-[#262626] bg-[#0B0B0D] hover:bg-[#0F172A] hover:border-[#006BFF] hover:-translate-y-1 transition-all duration-300 ease-out p-5 flex items-center justify-center text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006BFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#000000]`}
          >
            <span
              dir="rtl"
              className="w-full text-center font-[var(--font-arabic)] text-2xl font-semibold text-[#60A5FA] group-hover:text-[#93C5FD] transition-colors duration-200"
            >
              {page.name}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-12 flex justify-center anim-fade-up delay-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-6 py-2.5 border border-[#262626] bg-[#0B0B0D] hover:border-[#006BFF] hover:bg-[#0F172A] text-sm font-medium text-[#E5E7EB] hover:text-[#FFFFFF] rounded-md transition-all duration-200 hover:-translate-x-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006BFF]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back</span>
        </button>
      </div>
    </section>
  );
}
