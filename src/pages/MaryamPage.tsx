import { PageShell } from '../components/PageShell';
import { CornerPhoto } from '../components/CornerPhoto';

interface MaryamPageProps {
  onBack: () => void;
  onOpenNext: () => void;
}

export function MaryamPage({ onBack, onOpenNext }: MaryamPageProps) {
  return (
    <PageShell onBack={onBack} cornerSlot={<CornerPhoto storageKey="name-4" />}>
      <div className="flex-1 w-full flex flex-col items-center">
        <h1
          dir="rtl"
          className="anim-fade-up font-[var(--font-arabic)] text-4xl sm:text-5xl font-semibold text-[#60A5FA] text-center"
        >
          مريم
        </h1>

        <p
          dir="rtl"
          className="anim-fade-up delay-1 mt-6 font-[var(--font-arabic)] text-2xl sm:text-3xl font-medium text-[#60A5FA] text-center"
        >
          مستعدة؟
        </p>

        <div className="flex-1 flex items-center justify-center gap-8 sm:gap-12 py-12">
          <button
            type="button"
            onClick={onOpenNext}
            className="anim-pop-in delay-2 w-28 h-28 sm:w-32 sm:h-32 rounded-full border-2 border-[#006BFF] bg-[#0B0B0D] hover:bg-[#006BFF] text-[#60A5FA] hover:text-[#FFFFFF] flex items-center justify-center transition-all duration-300 ease-out hover:scale-105 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-4 focus-visible:ring-offset-[#000000]"
          >
            <span
              dir="rtl"
              className="font-[var(--font-arabic)] text-2xl font-semibold"
            >
              بلى
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenNext}
            className="anim-pop-in delay-3 w-28 h-28 sm:w-32 sm:h-32 rounded-full border-2 border-[#006BFF] bg-[#0B0B0D] hover:bg-[#006BFF] text-[#60A5FA] hover:text-[#FFFFFF] flex items-center justify-center transition-all duration-300 ease-out hover:scale-105 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-4 focus-visible:ring-offset-[#000000]"
          >
            <span
              dir="rtl"
              className="font-[var(--font-arabic)] text-2xl font-semibold"
            >
              أي
            </span>
          </button>
        </div>
      </div>
    </PageShell>
  );
}
