import { useCallback, useEffect, useState } from 'react';
import { SQUARE_PAGE_MAP } from './data/pages';
import { MARYAM_CHOICE_MAP, MARYAM_CHOICES } from './data/maryam';
import { WelcomePage } from './pages/WelcomePage';
import { SquareOnePage } from './pages/SquareOnePage';
import { SquareTwoPage } from './pages/SquareTwoPage';
import { SquareFourPage } from './pages/SquareFourPage';
import { SquaresHome } from './components/SquaresHome';
import { ZahraaPage } from './pages/ZahraaPage';
import { ReemPage } from './pages/ReemPage';
import { SaraPage } from './pages/SaraPage';
import { MaryamPage } from './pages/MaryamPage';
import { MaryamNextPage } from './pages/MaryamNextPage';
import { MaryamPreVideoPage } from './pages/MaryamPreVideoPage';
import { MaryamChoicePage } from './pages/MaryamChoicePage';
import { FatimaPage } from './pages/FatimaPage';
import { FarahPage } from './pages/FarahPage';
import { DaniaPage } from './pages/DaniaPage';

const SECTION_ROUTES = new Set(['/section/1', '/section/2', '/section/4', '/page/4/next']);

const MARYAM_VIDEO_MAP = Object.fromEntries(
  MARYAM_CHOICES.map((choice) => [`${choice.path}/video`, choice]),
);

function normalizePath(hash: string): string {
  const cleaned = hash.replace(/^#/, '') || '/';
  const withSlash = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  if (
    withSlash === '/' ||
    withSlash === '/home' ||
    SECTION_ROUTES.has(withSlash) ||
    SQUARE_PAGE_MAP[withSlash] ||
    MARYAM_CHOICE_MAP[withSlash] ||
    MARYAM_VIDEO_MAP[withSlash]
  ) {
    return withSlash;
  }
  return '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.hash),
  );

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(normalizePath(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback(
    (path: string) => {
      const target = normalizePath(path);
      if (target === currentPath) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      window.location.hash = target;
      setCurrentPath(target);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [currentPath],
  );

  const goWelcome = useCallback(() => navigate('/'), [navigate]);
  const goHome = useCallback(() => navigate('/home'), [navigate]);
  const goMaryamNext = useCallback(() => navigate('/page/4/next'), [navigate]);

  const maryamChoice = MARYAM_CHOICE_MAP[currentPath];
  const maryamVideoChoice = MARYAM_VIDEO_MAP[currentPath];

  const renderPage = () => {
    if (maryamVideoChoice) {
      return (
        <MaryamChoicePage
          choice={maryamVideoChoice}
          onBack={() => navigate(maryamVideoChoice.path)}
        />
      );
    }

    if (maryamChoice) {
      return (
        <MaryamPreVideoPage
          choice={maryamChoice}
          onBack={goMaryamNext}
          onOpenVideo={() => navigate(`${maryamChoice.path}/video`)}
        />
      );
    }

    switch (currentPath) {
      case '/section/1':
        return <SquareOnePage onBack={goWelcome} />;
      case '/section/2':
        return <SquareTwoPage onBack={goWelcome} />;
      case '/section/4':
        return <SquareFourPage onBack={goWelcome} />;
      case '/home':
        return <SquaresHome onNavigate={navigate} onBack={goWelcome} />;
      case '/page/1':
        return <ZahraaPage onBack={goHome} />;
      case '/page/2':
        return <ReemPage onBack={goHome} />;
      case '/page/3':
        return <SaraPage onBack={goHome} />;
      case '/page/4':
        return (
          <MaryamPage
            onBack={goHome}
            onOpenNext={goMaryamNext}
          />
        );
      case '/page/4/next':
        return (
          <MaryamNextPage
            onBack={() => navigate('/page/4')}
            onNavigate={navigate}
          />
        );
      case '/page/5':
        return <FatimaPage onBack={goHome} />;
      case '/page/6':
        return <FarahPage onBack={goHome} />;
      case '/page/7':
        return <DaniaPage onBack={goHome} />;
      default:
        return <WelcomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-[#F5F5F5]">
      <main className="flex-1 bg-[#000000]">
        <div key={currentPath} className="min-h-screen w-full">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}
