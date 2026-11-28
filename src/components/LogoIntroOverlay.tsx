import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_LOGO_URL } from './BrandEmblem';

/** Shown once per browser session; the hero animation waits for this event before it starts. */
export const INTRO_SEEN_KEY = 'av-intro-seen';
export const INTRO_DONE_EVENT = 'av-intro-done';

function shouldSkipIntro(): boolean {
  try {
    return (
      window.sessionStorage.getItem(INTRO_SEEN_KEY) === '1' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  } catch {
    return false;
  }
}

export function LogoIntroOverlay() {
  const [phase, setPhase] = useState<'entering' | 'revealed' | 'exiting' | 'done'>(() =>
    shouldSkipIntro() ? 'done' : 'entering'
  );

  // Mark as seen and tell the hero it can start as soon as the curtain begins to lift.
  useEffect(() => {
    if (phase === 'exiting' || phase === 'done') {
      try {
        window.sessionStorage.setItem(INTRO_SEEN_KEY, '1');
      } catch {
        /* storage unavailable: intro simply shows again next visit */
      }
      window.dispatchEvent(new Event(INTRO_DONE_EVENT));
    }
  }, [phase]);

  useEffect(() => {
    const enterTimer = window.setTimeout(() => {
      setPhase((current) => (current === 'entering' ? 'revealed' : current));
    }, 80);

    const exitTimer = window.setTimeout(() => {
      setPhase((current) => (current === 'done' || current === 'exiting' ? current : 'exiting'));
    }, 1500);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 2150);

    return () => {
      window.clearTimeout(enterTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  const handleDismiss = () => {
    setPhase('exiting');
    window.setTimeout(() => {
      setPhase('done');
    }, 700);
  };

  useEffect(() => {
    if (phase === 'done') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleDismiss();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase]);

  if (phase === 'done') return null;

  const isRevealed = phase === 'revealed' || phase === 'exiting';
  const isExiting = phase === 'exiting';

  return (
    <aside
      aria-label="Brand Presentation"
      aria-hidden={isExiting}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#17171B] text-inverse-on-surface transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isExiting ? '-translate-y-full pointer-events-none' : 'translate-y-0'
      }`}
    >
      <div className="absolute top-6 right-6">
        <button
          type="button"
          onClick={handleDismiss}
          className="group flex items-center gap-2 px-4 py-2 rounded bg-white/10 hover:bg-white/20 text-inverse-on-surface text-xs font-medium uppercase tracking-widest transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-primary-fixed"
        >
          <span>Skip Introduction</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      <div className="relative flex flex-col items-center max-w-xl mx-auto px-6 text-center">
        {/* Architectural Framing Lines + Logo Reveal */}
        <div className="relative w-44 h-44 sm:w-52 sm:h-52 mb-8 flex items-center justify-center">
          <svg
            className={`absolute inset-0 w-full h-full text-primary-container transition-all duration-1000 ${
              isRevealed ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
            }`}
            fill="none"
            viewBox="0 0 200 200"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect
              className="opacity-45 animate-spin"
              height="180"
              stroke="currentColor"
              strokeDasharray="10 5"
              strokeWidth="1"
              style={{ animationDuration: '36s', transformOrigin: 'center' }}
              width="180"
              x="10"
              y="10"
            />
            <line stroke="currentColor" strokeOpacity="0.3" strokeWidth="1" x1="100" x2="100" y1="0" y2="200" />
            <line stroke="currentColor" strokeOpacity="0.3" strokeWidth="1" x1="0" x2="200" y1="100" y2="100" />
            <polygon
              points="100,18 182,100 100,182 18,100"
              stroke="currentColor"
              strokeOpacity="0.55"
              strokeWidth="1"
            />
          </svg>

          {/* Official Master Logo Display with progressive lazy-reveal transition */}
          <div
            className={`relative z-10 w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden bg-white p-1.5 shadow-2xl ring-2 ring-primary-container/85 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isRevealed ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-90 blur-sm'
            }`}
          >
            <img
              src={BRAND_LOGO_URL}
              alt="AV Murugan Constructions Official Logo"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Typography Reveal Sequence */}
        <span
          className={`text-xs font-semibold tracking-[0.28em] uppercase text-primary-fixed mb-3 transition-all duration-700 delay-150 ${
            isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          Civil Engineering &amp; Bespoke Architecture
        </span>

        <h2
          className={`font-display text-3xl sm:text-4xl font-medium text-white tracking-wide uppercase mb-2 transition-all duration-700 delay-200 ${
            isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          AV Murugan Constructions
        </h2>

        <div
          className={`flex items-center gap-3 w-full justify-center my-3 transition-opacity duration-700 delay-300 ${
            isRevealed ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden="true"
        >
          <span className="w-12 h-px bg-primary-container" />
          <span className="w-2 h-2 rotate-45 bg-primary-container" />
          <span className="w-12 h-px bg-primary-container" />
        </div>

        <p
          className={`text-xs sm:text-sm uppercase tracking-[0.24em] text-primary-fixed-dim transition-all duration-700 delay-300 ${
            isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          Building Trust · Creating Futures
        </p>

        {/* Progress Bar */}
        <div className="mt-8 flex items-center justify-center">
          <div className="w-40 h-1 bg-white/15 rounded-full overflow-hidden">
            <div
              className={`h-full bg-primary-container transition-all duration-[1400ms] ease-out ${
                isRevealed ? 'w-full' : 'w-0'
              }`}
            />
          </div>
        </div>
      </div>
    </aside>
  );
}
