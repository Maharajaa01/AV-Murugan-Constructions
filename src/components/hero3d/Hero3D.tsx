import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ArrowRight, Building2, Compass, IndianRupee } from 'lucide-react';
import { gsap } from 'gsap';
import * as THREE from 'three';
import { HERO_METRICS } from '../../data/siteData';
import { ConstructionScene } from './ConstructionScene';
import { INTRO_DONE_EVENT, INTRO_SEEN_KEY } from '../LogoIntroOverlay';
import { createHeroState, RIG_H, ROOF_Y } from './heroState';

interface Hero3DProps {
  onStartProject: () => void;
  onExploreProjects: () => void;
}

export default function Hero3D({ onStartProject, onExploreProjects }: Hero3DProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  const S = useMemo(createHeroState, []);
  const seek = useMemo(() => {
    if (!import.meta.env.DEV) return null;
    const v = new URLSearchParams(window.location.search).get('seek');
    return v === null ? null : Number(v);
  }, []);
  // Stacked layout (copy on top, scene below) for phones AND portrait tablets; side-by-side from xl.
  const isMobile = useMemo(() => window.matchMedia('(max-width: 1279px)').matches, []);
  const isPhone = useMemo(() => window.matchMedia('(max-width: 767px)').matches, []);

  // Pause rendering while the hero is off-screen.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '200px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      S.shiftX = isMobile ? 0 : -0.12;
      S.shiftY = isMobile ? 0.06 : 0.04;
      S.zoom = isMobile ? 0.88 : 1;

      // Live autoplay: runs by itself (~15 s) and loops, fading through the scene at each restart.
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        paused: true,
        repeat: seek !== null ? 0 : -1,
        repeatDelay: 0.9,
      });
      tl.timeScale(0.4);

      const io = 'power2.inOut';
      const cam = (
        at: number, dur: number,
        pos: [number, number, number], look: [number, number, number], fov: number
      ) =>
        tl.to(
          S,
          { camX: pos[0], camY: pos[1], camZ: pos[2], lookX: look[0], lookY: look[1], lookZ: look[2], fov, duration: dur, ease: io },
          at
        );

      // master clock (drives the worker's gestures)
      tl.to(S, { p: 6, duration: 6 }, 0);

      // Beat 1 — hook descends, cables pay out; slings reach the pallet and are fixed
      tl.to(S, { rigY: 1.5, duration: 1, ease: io }, 0);
      tl.to(S, { attach: 1, duration: 0.25 }, 0.75);
      cam(0, 1, [-2.8, 3.0, 8.0], [-5.6, 1.9, 0], 34);

      // Beat 2 — cables tighten (slack pulled out of the slings)
      tl.to(S, { rigY: RIG_H, duration: 1, ease: io }, 1);
      cam(1, 1, [-3.4, 2.8, 6.6], [-5.8, 1.7, 0], 32);

      // Beat 3 — panels lift together
      tl.to(S, { rigY: 6.3, duration: 1, ease: io }, 2);
      cam(2, 1, [-2.0, 5.0, 12], [-5.0, 4.0, 0], 34);

      // Beat 4 — worker guides the load across the jib to the building
      tl.to(S, { trolleyX: 0, duration: 1.2, ease: io }, 3);
      cam(3, 1.2, [1.0, 8.5, 23], [-1.0, 6.0, 0], 40);

      // Beat 5 — lowered onto the roof, slings released, panels fan into their final positions
      tl.to(S, { rigY: ROOF_Y + RIG_H + 0.4 - 0.9, duration: 0.7, ease: io }, 4.2); // 5.2 → settle (slack slings)
      cam(4.2, 0.9, [2.0, 8.5, 10.5], [0, 3.8, 0], 34);
      tl.to(S, { spread: 1, duration: 0.8, ease: 'power1.inOut' }, 4.9);
      tl.to(S, { attach: 0, duration: 0.3 }, 4.9);
      tl.to(S, { rigY: 7.2, duration: 0.7, ease: io }, 5.2);

      // Beat 6 — camera lifts away, scene dissolves into the page
      cam(5.1, 0.9, [8, 13, 19], [0.5, 4, 0], 40);

      // dissolve through the scene so the loop restart is seamless
      if (fadeRef.current) {
        tl.fromTo(fadeRef.current, { opacity: 1 }, { opacity: 0, duration: 0.6, ease: 'power1.out' }, 0);
        tl.to(fadeRef.current, { opacity: 1, duration: 0.5, ease: 'power1.in' }, 5.5);
      }

      // Play once the intro curtain lifts (immediately if it was already seen this session).
      if (seek === null) {
        const seen = (() => {
          try {
            return window.sessionStorage.getItem(INTRO_SEEN_KEY) === '1';
          } catch {
            return true;
          }
        })();
        if (seen) {
          tl.play();
        } else {
          const start = () => tl.play();
          window.addEventListener(INTRO_DONE_EVENT, start, { once: true });
          const failsafe = window.setTimeout(start, 3500);
          return () => {
            window.removeEventListener(INTRO_DONE_EVENT, start);
            window.clearTimeout(failsafe);
          };
        }
      }

      if (seek !== null) {
        tl.progress(Math.min(1, Math.max(0, seek / 6)));
        S.shiftX = isMobile ? 0 : -0.12;
      }
    }, section);

    return () => ctx.revert();
  }, [S, isMobile, seek]);

  const shadows = !isPhone;

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full flex flex-col pt-16 xl:pt-0 xl:block xl:h-svh xl:min-h-[640px] overflow-hidden bg-[#ececee] text-inverse-surface"
    >
      {/*
        Layout: below xl the hero stacks (tagline & headline → animation → intro → buttons → stats) so nothing
        covers the 3D scene. From xl the scene fills the hero and the copy/stats overlay it.
      */}

      {/* 3D canvas */}
      <div
        className="relative order-2 h-[48svh] min-h-[340px] max-h-[620px] xl:absolute xl:inset-0 xl:order-none xl:h-auto xl:max-h-none xl:min-h-0 z-0"
        role="img"
        aria-label="Live 3D animation: a tower crane lifts orange construction panels onto a building under construction while a site worker guides the load"
      >
        <Canvas
          shadows={shadows ? 'percentage' : false}
          dpr={[1, isPhone ? 1.5 : 2]}
          frameloop={visible ? 'always' : 'never'}
          camera={{ position: [S.camX, S.camY, S.camZ], fov: S.fov, near: 0.1, far: 120 }}
          gl={{ antialias: true, powerPreference: 'high-performance', toneMapping: THREE.NeutralToneMapping }}
        >
          <ConstructionScene state={S} shadows={shadows} snapCamera={seek !== null} />
        </Canvas>
        {/* legibility wash behind the copy (desktop overlay only) */}
        <div
          aria-hidden="true"
          className="hidden xl:block pointer-events-none absolute inset-0 bg-gradient-to-r from-[#ececee]/85 via-[#ececee]/20 via-35% to-transparent to-50%"
        />
        {/* fade-through used between loops */}
        <div ref={fadeRef} aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#ececee]" style={{ opacity: 1 }} />
      </div>

      {/* copy + stats. `contents` below xl so the three blocks order themselves in the section's flex column. */}
      <div className="contents xl:relative xl:z-10 xl:flex xl:flex-col xl:h-full xl:max-w-7xl xl:mx-auto xl:px-12 xl:pt-28">
        <div className="order-1 relative z-10 px-4 sm:px-6 pt-5 pb-1 xl:p-0 max-w-2xl flex flex-col items-start">
          <div className="flex items-center gap-3 mb-3 xl:mb-5">
            <span className="w-7 h-px bg-primary" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
              Building Trust · Creating Futures · Tamil Nadu
            </span>
          </div>

          <h1 className="font-display text-[clamp(1.85rem,4.6vw,4.1rem)] font-semibold text-[#17171B] tracking-tight leading-[1.06] mb-1 xl:mb-5">
            <span className="block">Building your vision.</span>
            <span className="text-primary italic font-normal block">Creating your future.</span>
          </h1>

        </div>

        {/* intro: after the animation on phones */}
        <div className="order-3 relative z-10 px-4 sm:px-6 pt-4 xl:p-0 max-w-2xl">
          <p className="text-[14px] leading-6 sm:text-lg sm:leading-relaxed text-[#3b3b42] max-w-xl font-normal mb-2 sm:mb-8">
            Premier turnkey builders and engineering contractors. From architectural planning and
            structural engineering to bespoke interior execution, we shape resilient living
            environments grounded in multi-generational integrity and precision.
          </p>

        </div>

        {/* actions: below the animation and intro on phones */}
        <div className="order-4 relative z-10 px-4 sm:px-6 pt-3 pb-1 xl:p-0 xl:self-start flex flex-row items-stretch sm:items-center gap-2 sm:gap-4 w-full sm:w-auto">
            <button
              type="button"
              onClick={onExploreProjects}
              className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 px-3 sm:px-7 py-3.5 sm:py-4 bg-[#17171B] hover:bg-black text-white text-[11px] sm:text-sm font-semibold uppercase tracking-[0.08em] sm:tracking-[0.14em] rounded shadow-xl transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>Explore Our Projects</span>
              <ArrowRight className="hidden sm:block w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex flex-1 sm:flex-none items-center justify-center px-3 sm:px-7 py-3.5 sm:py-4 rounded bg-primary-container hover:bg-primary text-on-primary-container hover:text-on-primary text-[11px] sm:text-sm font-semibold uppercase tracking-[0.08em] sm:tracking-[0.14em] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Get a Quote
            </button>
        </div>

        {/* metrics (existing content) */}
        <div className="order-5 relative z-10 px-4 sm:px-6 pt-4 pb-8 xl:p-0 xl:mt-auto xl:pb-10">
          <div className="grid grid-cols-3 gap-px bg-black/10 rounded-xl overflow-hidden border border-black/10 shadow-xl backdrop-blur-xl">
            {HERO_METRICS.map((metric) => (
              <div key={metric.id} className="flex items-center gap-4 p-3 sm:p-4 md:p-5 bg-[#17171B]/90">
                <div className="hidden sm:flex w-11 h-11 rounded bg-primary-container/20 items-center justify-center text-primary-fixed shrink-0">
                  {metric.icon === 'building' && <Building2 className="w-5 h-5" />}
                  {metric.icon === 'compass' && <Compass className="w-5 h-5" />}
                  {metric.icon === 'rupee' && <IndianRupee className="w-5 h-5" />}
                </div>
                <div className="flex flex-col min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-0 sm:gap-1.5">
                    <span className="font-display text-lg sm:text-2xl text-white font-bold tracking-tight tabular-nums leading-tight">{metric.value}</span>
                    <span className="text-[9px] sm:text-[11px] text-primary-fixed-dim uppercase tracking-wider font-medium leading-tight">{metric.unit}</span>
                  </div>
                  <span className="hidden sm:inline text-xs text-inverse-on-surface/75 mt-0.5">{metric.description}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
