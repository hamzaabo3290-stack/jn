import { PageShell } from '../components/PageShell';
import { CornerPhoto } from '../components/CornerPhoto';

interface SectionPageProps {
  onBack: () => void;
}

export function SquareTwoPage({ onBack }: SectionPageProps) {
  return (
    <PageShell onBack={onBack} cornerSlot={<CornerPhoto storageKey="section-2" />}>
      <div className="flex-1 w-full flex flex-col items-center">
        <h1
          dir="rtl"
          className="anim-fade-up font-[var(--font-arabic)] text-4xl sm:text-5xl font-semibold text-[#60A5FA] text-center"
        >
          لكيت الرابط مشمور
        </h1>

        <div className="flex-1 flex flex-col items-center justify-center gap-4 py-12">
          <p
            dir="rtl"
            className="anim-fade-up delay-2 font-[var(--font-arabic)] text-2xl sm:text-3xl font-medium text-[#60A5FA] text-center"
          >
            باع الجذب باع
          </p>
          <p
            dir="rtl"
            className="anim-fade-up delay-3 font-[var(--font-arabic)] text-xl sm:text-2xl font-medium text-[#60A5FA] text-center"
          >
            دمشي رجعي للصفحة الرئيسية
          </p>
        </div>
      </div>
    </PageShell>
  );
}
