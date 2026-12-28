import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { PeriyarMark } from './PeriyarWordmark';

const NAV_LINKS = [
  { label: 'Menu', to: '/menu' },
  { label: 'Story', to: '/story' },
  { label: 'Private dining', to: '/private-dining' },
] as const;

export function PeriyarHeader() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  return (
    <>
      <header
        className="nv fixed top-[12px] left-[12px] right-[12px] md:left-[20px] md:right-[20px] z-50 mx-auto max-w-[1400px] h-[64px] rounded-[20px] pl-[14px] md:pl-[20px] pr-[8px] md:pr-[10px] flex items-center justify-between gap-[20px] md:gap-[37.4px]"
        aria-label="Primary navigation"
      >
        <Link
          to="/"
          aria-label="Varnam Kitchen home"
          className="logo shrink-0 inline-flex items-center text-[#f3ece0] rounded-[10px] focus-visible:outline-2 focus-visible:outline-[#f3ece0] focus-visible:outline-offset-4"
        >
          <PeriyarMark className="w-[40px] h-[42px]" />
        </Link>

        <div className="flex items-center gap-[16px] md:gap-[34px]">
          <nav className="lk hidden md:flex items-center gap-[34.6px]" aria-label="Main pages">
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-[8px] text-[14px] leading-[1.2] transition-colors focus-visible:outline-2 focus-visible:outline-[#f3ece0] focus-visible:outline-offset-4 rounded-[6px] ${
                    isActive ? 'text-[#f3ece0] font-medium' : 'text-[#f3ece0d9] hover:text-[#f3ece0]'
                  }`}
                >
                  <span className="rl">
                    <span>{item.label}</span>
                    <span aria-hidden="true">{item.label}</span>
                  </span>
                </Link>
              );
            })}
          </nav>

          <Link
            to="/visit#book"
            className="btn bk inline-flex items-center justify-center bg-[#f3ece0] text-[#1b1512] hover:bg-[#fbf8f3] hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-300 rounded-[14px] h-[44px] px-[16px] md:px-[18px] text-[14px] font-medium leading-none whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#f3ece0] focus-visible:outline-offset-2"
          >
            <span className="rl">
              <span>Book a table</span>
              <span aria-hidden="true">Book a table</span>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-[44px] h-[44px] rounded-[14px] text-[#f3ece0] border border-[#ffd6c438] hover:bg-[#ffffff14] transition-colors focus-visible:outline-2 focus-visible:outline-[#f3ece0] focus-visible:outline-offset-2"
          >
            {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {drawerOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-40 md:hidden bg-[#15100ecc] backdrop-blur-md pt-[88px] px-4 pb-6 flex flex-col"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <nav className="bg-[#931810] tex border border-[#ffd6c438] rounded-[20px] p-5 flex flex-col gap-2 text-[#f3ece0] shadow-2xl">
            <Link
              to="/"
              onClick={() => setDrawerOpen(false)}
              className="px-4 py-3 rounded-[12px] text-[18px] font-medium hover:bg-[#ffffff12] focus-visible:outline-2 focus-visible:outline-[#f3ece0]"
            >
              Home
            </Link>
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setDrawerOpen(false)}
                className="px-4 py-3 rounded-[12px] text-[18px] font-medium hover:bg-[#ffffff12] focus-visible:outline-2 focus-visible:outline-[#f3ece0]"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-3 mt-2 border-t border-[#f3ece024]">
              <Link
                to="/visit#book"
                onClick={() => setDrawerOpen(false)}
                className="w-full inline-flex items-center justify-center bg-[#f3ece0] text-[#1b1512] rounded-[14px] h-[48px] px-5 text-[15px] font-medium focus-visible:outline-2 focus-visible:outline-[#f3ece0]"
              >
                Book a table
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
