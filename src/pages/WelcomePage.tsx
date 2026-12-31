interface WelcomePageProps {
  onNavigate: (path: string) => void;
}

const SQUARES = [
  { id: 1, path: '/section/1', label: 'ماكو مناسبة', delay: 'delay-1' },
  { id: 2, path: '/section/2', label: 'لكيت الرابط مشمور', delay: 'delay-2' },
  { id: 3, path: '/home', label: 'عيد ميلادي', delay: 'delay-3' },
  { id: 4, path: '/section/4', label: 'شمدريك اني بنية؟', delay: 'delay-4' },
];

export function WelcomePage({ onNavigate }: WelcomePageProps) {
  return (
    <section
      aria-label="Main choices"
      className="page-enter min-h-screen w-full bg-[#000000] flex flex-col items-center justify-center px-6 lg:px-10 py-12"
    >
      <h1
        dir="rtl"
        className="anim-fade-up text-center font-[var(--font-arabic)] text-3xl sm:text-4xl font-semibold text-[#60A5FA] mb-12 tracking-normal"
      >
        بأي مناسبة وصل ألج هذا الرابط؟
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 w-full max-w-[1000px]">
        {SQUARES.map((square) => (
          <button
            key={square.id}
            type="button"
            onClick={() => onNavigate(square.path)}
            className={`anim-pop-in ${square.delay} group aspect-square w-full border border-[#262626] bg-[#0B0B0D] hover:bg-[#0F172A] hover:border-[#006BFF] hover:-translate-y-1 transition-all duration-300 ease-out p-4 sm:p-6 flex items-center justify-center text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006BFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#000000]`}
          >
            <span
              dir="rtl"
              className="font-[var(--font-arabic)] text-lg sm:text-xl lg:text-2xl font-semibold leading-snug text-[#60A5FA] group-hover:text-[#93C5FD] transition-colors duration-200"
            >
              {square.label}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
