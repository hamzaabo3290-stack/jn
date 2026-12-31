import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRANCHES } from '../data/atlas';

interface HeaderProps {
  currentPath: string;
  savedCount: number;
  onNavigate: (path: string) => void;
}

export function Header({ currentPath, savedCount, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    ...BRANCHES.map((branch) => ({ label: branch.shortTitle, path: branch.path })),
    { label: 'Site Map', path: '/sitemap' },
  ];

  const isActive = (path: string) =>
    currentPath === path || (path !== '/sitemap' && currentPath.startsWith(`${path}/`));

  const handleLinkClick = (path: string) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#000000] text-[#0900ff] backdrop-blur-sm border-b border-[#E5E7EB]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element brand wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('/')}
          className="font-display text-xl font-medium tracking-tight text-[#0043c3] hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] focus-visible:ring-offset-2 rounded-sm cursor-pointer"
        >
          Meridian Atlas
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm text-[#52525B]"
        >
          {navItems.map((item, idx) => {
            const active = isActive(item.path);
            const isSelectedNav = idx === 0 || idx === 1;
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => handleLinkClick(item.path)}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] focus-visible:ring-offset-2 rounded-sm ${
                  isSelectedNav
                    ? active
                      ? 'text-[#0043c3] font-medium'
                      : 'text-[#0043c3] hover:text-[#111827]'
                    : active
                      ? 'text-[#111827] font-medium'
                      : 'text-[#52525B] hover:text-[#111827]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[1px] h-[1.5px] bg-[#1E3A8A]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('/saved')}
            className={`hidden sm:inline-flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] focus-visible:ring-offset-2 ${
              currentPath === '/saved'
                ? 'bg-[#1E3A8A] text-white'
                : 'bg-[#111827] text-white hover:bg-[#1E3A8A]'
            }`}
          >
            {savedCount > 0 ? `Saved (${savedCount})` : 'Saved Pages'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-[#111827] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E5E7EB] bg-[#FFFFFF] px-6 py-4 space-y-1"
        >
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => handleLinkClick(item.path)}
                className={`w-full text-left px-3 py-2.5 rounded-md text-sm transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#F3F4F6] text-[#111827] font-medium'
                    : 'text-[#374151] hover:bg-[#F3F4F6]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleLinkClick('/saved')}
            className={`w-full text-left px-3 py-2.5 rounded-md text-sm transition-colors cursor-pointer ${
              currentPath === '/saved'
                ? 'bg-[#1E3A8A] text-white font-medium'
                : 'text-[#1E3A8A] font-medium hover:bg-[#F3F4F6]'
            }`}
          >
            {savedCount > 0 ? `Saved Pages (${savedCount})` : 'Saved Pages'}
          </button>
        </nav>
      )}
    </header>
  );
}
