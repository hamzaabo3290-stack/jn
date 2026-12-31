import { ArrowLeft } from 'lucide-react';
import { PageShell } from '../components/PageShell';
import type { MaryamChoice } from '../data/maryam';

interface MaryamPreVideoPageProps {
  choice: MaryamChoice;
  onBack: () => void;
  onOpenVideo: () => void;
}

export function MaryamPreVideoPage({
  choice,
  onBack,
  onOpenVideo,
}: MaryamPreVideoPageProps) {
  return (
    <PageShell onBack={onBack}>
      <div className="flex-1 w-full flex flex-col items-center justify-between gap-10">
        <h1
          dir="rtl"
          className={`anim-fade-up font-[var(--font-arabic)] text-3xl sm:text-4xl font-semibold text-center ${choice.textClass}`}
        >
          مستعدة؟
        </h1>

        <div className="flex-1 flex items-center justify-center py-6">
          <button
            type="button"
            onClick={onOpenVideo}
            aria-label="Open video page"
            className={`anim-pop-in delay-2 group w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 bg-[#0B0B0D] ${choice.ringClass} ${choice.textClass} flex items-center justify-center transition-transform duration-300 ease-out hover:scale-105 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-4 focus-visible:ring-offset-[#000000]`}
          >
            <ArrowLeft
              className="w-6 h-6 transition-transform duration-200 group-hover:-translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>

        <p
          dir="rtl"
          className={`anim-fade-up delay-3 font-[var(--font-arabic)] text-xl sm:text-2xl font-medium text-center pb-4 ${choice.textClass}`}
        >
          بعد ما تضغطين الدكمة غمضي عينج و حسبي ل3
        </p>
      </div>
    </PageShell>
  );
}
