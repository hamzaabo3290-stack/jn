import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';

interface PageShellProps {
  onBack: () => void;
  cornerSlot?: ReactNode;
  children: ReactNode;
}

export function PageShell({ onBack, cornerSlot, children }: PageShellProps) {
  return (
    <section className="page-enter relative min-h-screen w-full bg-[#000000] text-[#F5F5F5] flex flex-col px-6 lg:px-10 py-10">
      {cornerSlot && (
        <div className="mb-4 flex justify-start sm:mb-0 sm:absolute sm:top-8 sm:left-8 lg:top-10 lg:left-10 z-10">
          {cornerSlot}
        </div>
      )}

      <div className="flex-1 flex flex-col items-center justify-start pt-12 sm:pt-16 text-center max-w-[1000px] w-full mx-auto">
        {children}
      </div>

      <div className="pt-8 pb-2 flex justify-center anim-fade-up delay-4">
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
