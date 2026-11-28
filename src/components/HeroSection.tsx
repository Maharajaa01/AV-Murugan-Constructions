import { ArrowRight, Building2, Compass, IndianRupee } from 'lucide-react';
import { lazy, Suspense, useMemo } from 'react';
import { HERO_IMAGE, HERO_METRICS } from '../data/siteData';

// The 3D hero (three.js + R3F + GSAP) is split into its own chunk and never blocks first paint.
const Hero3D = lazy(() => import('./hero3d/Hero3D'));

function canUse3D(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

interface HeroSectionProps {
  onStartProject: () => void;
  onExploreProjects: () => void;
}

export function HeroSection(props: HeroSectionProps) {
  const use3D = useMemo(canUse3D, []);
  if (!use3D) return <StaticHero {...props} />;
  return (
    <Suspense fallback={<StaticHero {...props} />}>
      <Hero3D {...props} />
    </Suspense>
  );
}

/** Original photographic hero — fallback for reduced-motion / no-WebGL visitors and while the 3D chunk loads. */
function StaticHero({ onStartProject, onExploreProjects }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative w-full min-h-[88vh] flex flex-col justify-between pt-28 pb-12 overflow-hidden bg-inverse-surface text-inverse-on-surface"
    >
      {/* Ambient Cinematic Architectural Image Backdrop */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGE}
          alt="Monolithic modern luxury villa exterior in Tamil Nadu at twilight with cantilevered roof and reflecting pool"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#17171B] via-[#17171B]/75 to-[#17171B]/55" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(23,23,27,0.68)_100%)]" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full my-auto py-10 md:py-14">
        <div className="max-w-4xl flex flex-col items-start">
          {/* Clean Regional / Craft Subtitle (Zero-pill discipline) */}
          <div className="flex items-center gap-3 mb-5">
            <span className="w-7 h-px bg-primary-container" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-[0.2em] text-primary-fixed uppercase">
              Building Trust · Creating Futures · Tamil Nadu
            </span>
          </div>

          <h1 className="font-display text-[clamp(2.25rem,4.5vw,4rem)] font-medium text-white tracking-tight leading-[1.08] mb-6 max-w-3xl">
            We don’t just build structures.{' '}
            <span className="text-primary-fixed italic font-normal block sm:inline">
              We build your future.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-inverse-on-surface/85 max-w-2xl font-light mb-9 leading-relaxed">
            Premier turnkey builders and engineering contractors. From architectural planning and
            structural engineering to bespoke interior execution, we shape resilient living
            environments grounded in multi-generational integrity and precision.
          </p>

          {/* CTA Cluster */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-primary-container hover:bg-primary text-on-primary-container hover:text-on-primary text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] rounded shadow-xl transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-fixed"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              type="button"
              onClick={onExploreProjects}
              className="inline-flex items-center justify-center px-7 py-4 rounded bg-white/10 hover:bg-white/20 border border-white/15 text-inverse-on-surface text-xs sm:text-sm font-medium uppercase tracking-[0.14em] backdrop-blur-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-fixed"
            >
              Explore Our Projects
            </button>
          </div>
        </div>
      </div>

      {/* Full-Width Key Architectural Metrics Row */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-px bg-white/10 backdrop-blur-xl rounded-xl p-2 md:p-0 border border-white/10 shadow-2xl">
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.id}
              className="flex items-center gap-4 p-5 md:p-6 bg-[#17171B]/85 md:bg-[#17171B]/70 rounded-lg md:rounded-none md:first:rounded-l-xl md:last:rounded-r-xl"
            >
              <div className="w-12 h-12 rounded bg-primary-container/20 flex items-center justify-center text-primary-fixed shrink-0">
                {metric.icon === 'building' && <Building2 className="w-6 h-6" />}
                {metric.icon === 'compass' && <Compass className="w-6 h-6" />}
                {metric.icon === 'rupee' && <IndianRupee className="w-6 h-6" />}
              </div>
              <div className="flex flex-col">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-2xl sm:text-[1.75rem] text-white font-bold tracking-tight tabular-nums">
                    {metric.value}
                  </span>
                  <span className="text-xs text-primary-fixed-dim uppercase tracking-wider font-medium">
                    {metric.unit}
                  </span>
                </div>
                <span className="text-xs sm:text-sm text-inverse-on-surface/75 mt-0.5">
                  {metric.description}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
