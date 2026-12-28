import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ARKA_ASSETS, COMPANY_INFO } from '../data/arkaData';

interface NavbarProps {
  onStartProject: () => void;
}

const NAV_LINKS = [
  { label: 'Story', href: '#scenes' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Services', href: '#services' },
  { label: 'Materials', href: '#materials' },
];

export function Navbar({ onStartProject }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 56);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  const handleCtaClick = () => {
    setMenuOpen(false);
    onStartProject();
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F5F1EB]/92 backdrop-blur-md border-b border-[#303643]/10 text-[#303643]'
            : 'bg-gradient-to-b from-[#1F242E]/70 via-[#1F242E]/25 to-transparent text-[#FAF8F4]'
        }`}
      >
        <div className="mx-auto flex h-16 md:h-[72px] max-w-[1440px] items-center justify-between gap-8 px-5 md:px-10 lg:px-14">
          {/* Zone 1: Official Arka Frame Logo */}
          <a
            href="#top"
            aria-label={`${COMPANY_INFO.name} — Home`}
            className={`group flex items-center shrink-0 whitespace-nowrap rounded-lg transition-colors duration-200 focus-visible:outline-none ${
              scrolled ? 'bg-transparent' : 'bg-[#F5F5F5] px-2 py-1 shadow-sm'
            }`}
          >
            <div className="relative h-10 w-[52px] md:h-11 md:w-[58px] overflow-hidden">
              <img
                src={ARKA_ASSETS.logo}
                alt="Arka Frame logo"
                referrerPolicy="no-referrer"
                className={`h-full w-full object-contain object-center scale-[1.76] transition-transform duration-300 group-hover:scale-[1.84] ${
                  scrolled ? 'mix-blend-multiply' : ''
                }`}
              />
            </div>
          </a>

          {/* Zone 2: 4 clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-[14px] font-normal tracking-[0.02em]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative whitespace-nowrap shrink-0 py-1 transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:transition-transform after:duration-200 hover:after:scale-x-100 ${
                  scrolled
                    ? 'text-[#303643]/80 hover:text-[#303643] after:bg-[#F89417]'
                    : 'text-[#FAF8F4]/85 hover:text-white after:bg-[#F89417]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Rounded primary CTA button + mobile menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleCtaClick}
              className={`hidden sm:inline-flex items-center justify-center rounded-full px-5 py-2 text-[13px] font-medium tracking-[0.02em] whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                scrolled
                  ? 'bg-[#303643] text-[#FAF8F4] hover:bg-[#F89417] hover:text-[#1F242E]'
                  : 'border border-[#FAF8F4]/55 bg-[#FAF8F4]/10 text-[#FAF8F4] backdrop-blur-sm hover:border-[#F89417] hover:bg-[#F89417] hover:text-[#1F242E]'
              }`}
            >
              Start a Project
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className={`inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full transition-colors cursor-pointer ${
                scrolled
                  ? 'text-[#303643] hover:bg-[#303643]/8'
                  : 'text-[#FAF8F4] hover:bg-white/15'
              }`}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Minimal mobile drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 md:hidden bg-[#1F242E] text-[#FAF8F4] flex flex-col justify-between px-6 pt-24 pb-10">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-5">
            {NAV_LINKS.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="flex items-baseline justify-between border-b border-[#FAF8F4]/12 pb-4 font-serif text-4xl tracking-tight text-[#FAF8F4] hover:text-[#F89417] transition-colors"
              >
                <span>{link.label}</span>
                <span className="font-sans text-xs tracking-[0.12em] text-[#FAF8F4]/50 tabular-nums">
                  0{index + 1}
                </span>
              </a>
            ))}
            <a
              href="#contact"
              onClick={handleNavClick}
              className="flex items-baseline justify-between border-b border-[#FAF8F4]/12 pb-4 font-serif text-4xl tracking-tight text-[#FAF8F4] hover:text-[#F89417] transition-colors"
            >
              <span>Contact</span>
              <span className="font-sans text-xs tracking-[0.12em] text-[#FAF8F4]/50 tabular-nums">
                05
              </span>
            </a>
          </nav>

          <div className="space-y-5">
            <button
              type="button"
              onClick={handleCtaClick}
              className="w-full rounded-full bg-[#F89417] px-6 py-3.5 text-sm font-medium text-[#1F242E] transition-colors hover:bg-[#FAF8F4] cursor-pointer"
            >
              Start a Project
            </button>
            <div className="text-xs text-[#FAF8F4]/60 space-y-1">
              <p>{COMPANY_INFO.phoneDisplay}</p>
              <p>{COMPANY_INFO.email}</p>
              <p>{COMPANY_INFO.locationShort}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
