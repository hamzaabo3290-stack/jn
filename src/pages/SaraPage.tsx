import { PageShell } from '../components/PageShell';
import { CornerPhoto } from '../components/CornerPhoto';

interface IndependentPageProps {
  onBack: () => void;
}

export function SaraPage({ onBack }: IndependentPageProps) {
  return (
    <PageShell onBack={onBack} cornerSlot={<CornerPhoto storageKey="name-3" />}>
      <div className="flex-1 w-full flex flex-col items-center">
        <h1
          dir="rtl"
          className="anim-fade-up font-[var(--font-arabic)] text-4xl sm:text-5xl font-semibold text-[#60A5FA] text-center"
        >
          سارة
        </h1>

        <div className="flex-1 flex items-center justify-center py-12">
          <p
            dir="rtl"
            className="anim-fade-up delay-2 font-[var(--font-arabic)] text-2xl sm:text-3xl font-medium text-[#60A5FA] text-center"
          >
            بس لا ناذرةً ما تختارين اسمج؟
          </p>
        </div>
      </div>
    </PageShell>
  );
}
