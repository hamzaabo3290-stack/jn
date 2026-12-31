import { PageShell } from '../components/PageShell';
import { CornerPhoto } from '../components/CornerPhoto';
import { MARYAM_CHOICES } from '../data/maryam';

interface MaryamNextPageProps {
  onBack: () => void;
  onNavigate: (path: string) => void;
}

const STAGGER_CLASSES = [
  'delay-1',
  'delay-2',
  'delay-3',
  'delay-4',
  'delay-5',
  'delay-6',
  'delay-7',
  'delay-8',
];

export function MaryamNextPage({ onBack, onNavigate }: MaryamNextPageProps) {
  return (
    <PageShell onBack={onBack} cornerSlot={<CornerPhoto storageKey="maryam-next" />}>
      <div className="flex-1 w-full flex flex-col items-center">
        <h1
          dir="rtl"
          className="anim-fade-up font-[var(--font-arabic)] text-3xl sm:text-4xl font-semibold text-[#60A5FA] text-center"
        >
          اختاري لون من الالوان
        </h1>

        <div className="flex-1 w-full flex items-center justify-center py-12">
          <div className="grid grid-cols-4 lg:grid-cols-8 gap-4 sm:gap-6 w-full max-w-[1160px] place-items-center">
            {MARYAM_CHOICES.map((choice, index) => (
              <button
                key={choice.id}
                type="button"
                onClick={() => onNavigate(choice.path)}
                aria-label={choice.label || `Color ${choice.color}`}
                className={`anim-pop-in ${STAGGER_CLASSES[index] ?? 'delay-8'} w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-full border-2 bg-[#0B0B0D] ${choice.ringClass} flex items-center justify-center text-center p-2 transition-transform duration-300 ease-out hover:scale-110 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-4 focus-visible:ring-offset-[#000000]`}
              >
                {choice.label && (
                  <span
                    dir="rtl"
                    className={`font-[var(--font-arabic)] text-base sm:text-lg font-semibold leading-snug ${choice.textClass}`}
                  >
                    {choice.label}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
