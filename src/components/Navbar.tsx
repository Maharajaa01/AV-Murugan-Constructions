import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandEmblem } from './BrandEmblem';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'About', target: 'about-heritage' },
  { label: 'Services', target: 'services-grid' },
  { label: 'Projects', target: 'portfolio-showcase' },
  { label: 'Pricing', target: 'pricing-estimator' },
  { label: 'Process', target: 'process-timeline' },
] as const;

export function Navbar({ onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    const sectionIds = ['hero', ...NAV_LINKS.map((l) => l.target), 'enquiry-form'];

    const handleScroll = () => {
      const scrollY = window.scrollY + 120;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollY) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (target: string) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-inverse-surface/95 backdrop-blur-xl border-b border-primary-container/25">
      <div className="h-16 md:h-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line Brand Mark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('hero');
          }}
          className="flex items-center gap-3 whitespace-nowrap min-w-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-fixed rounded"
        >
          <BrandEmblem className="w-10 h-10 md:w-11 md:h-11 shrink-0 transition-transform duration-200 group-hover:scale-105" />
          {/* Phones: two-line brand keeps the menu button on screen */}
          <span className="sm:hidden flex flex-col leading-none">
            <span className="font-display text-base font-semibold tracking-wider text-inverse-on-surface uppercase">
              AV Murugan
            </span>
            <span className="font-display text-[10px] tracking-[0.3em] text-primary-fixed-dim uppercase mt-1">
              Constructions
            </span>
          </span>
          <span className="hidden sm:inline font-display text-lg font-semibold tracking-wider text-inverse-on-surface uppercase whitespace-nowrap shrink-0">
            AV Murugan Constructions
          </span>
        </a>

        {/* Zone 2: 5 Concise Single-Line Nav Links */}
        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.target;
            return (
              <a
                key={link.target}
                href={`#${link.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.target);
                }}
                className={`text-sm font-medium tracking-wide whitespace-nowrap shrink-0 pb-1 border-b-2 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-fixed ${
                  isActive
                    ? 'text-primary-fixed border-primary-container font-semibold'
                    : 'text-inverse-on-surface/80 border-transparent hover:text-inverse-on-surface hover:border-primary-container/50'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('enquiry-form')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-primary-container hover:bg-primary text-on-primary-container hover:text-on-primary text-xs font-semibold uppercase tracking-widest rounded transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-fixed"
          >
            Free Consultation
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded text-inverse-on-surface hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-primary-fixed"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-inverse-surface border-t border-primary-container/20 px-6 py-5 max-h-[calc(100svh-4rem)] overflow-y-auto">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.target}
                href={`#${link.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.target);
                }}
                className="py-2.5 text-sm font-medium tracking-wide text-inverse-on-surface/90 hover:text-primary-fixed border-b border-white/10"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => handleLinkClick('enquiry-form')}
              className="mt-3 w-full py-3 bg-primary-container hover:bg-primary text-on-primary-container hover:text-on-primary text-xs font-semibold uppercase tracking-widest rounded transition-colors cursor-pointer"
            >
              Get a Free Consultation
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
