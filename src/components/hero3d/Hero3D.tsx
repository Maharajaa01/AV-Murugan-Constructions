import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ArrowRight, Building2, Compass, IndianRupee } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import { HERO_METRICS } from '../../data/siteData';
import { ConstructionScene } from './ConstructionScene';
import { createHeroState, RIG_H, ROOF_Y } from './heroState';

gsap.registerPlugin(ScrollTrigger);

interface Hero3DProps {
  onStartProject: () => void;
  onExploreProjects: () => void;
}

const CAPTIONS = [
  { title: 'Precision from the first lift.', body: 'Verified materials, rigged and secured with zero shortcuts.' },
  { title: 'Guided by experience.', body: '30+ years of site mastery directing every move.' },
  { title: 'Placed. Aligned. Built to last.', body: '20+ buildings delivered across Tamil Nadu since 2019.' },
] as const;

export default function Hero3D({ onStartProject, onExploreProjects }: Hero3DProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const capRefs = useRef<(HTMLDivElement | null)[]>([]);
  const barRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  const S = useMemo(createHeroState, []);
  const seek = useMemo(() => {
    if (!import.meta.env.DEV) return null;
    const v = new URLSearchParams(window.location.search).get('seek');
    return v === null ? null : Number(v);
  }, []);
  const isMobile = useMemo(() => window.matchMedia('(max-width: 767px)').matches, []);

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
      S.shiftY = isMobile ? -0.2 : 0.04;
      S.zoom = isMobile ? 1.5 : 1;

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        paused: seek !== null,
        scrollTrigger:
          seek !== null
            ? undefined
            : {
                trigger: section,
                start: 'top top',
                end: '+=280%',
                scrub: 1,
                pin: true,
                anticipatePin: 1,
              },
      });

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

      // ---- overlay copy ----
      if (headRef.current)
        tl.to(headRef.current, { opacity: 0, y: -40, duration: 0.6, ease: 'power1.in' }, 0.35);
      if (metricsRef.current)
        tl.to(metricsRef.current, { opacity: 0, y: 30, duration: 0.5, ease: 'power1.in' }, 0.2);
      if (hintRef.current) tl.to(hintRef.current, { opacity: 0, duration: 0.25 }, 0.1);

      const windows: [number, number][] = [[0.95, 2.2], [2.35, 3.9], [4.35, 5.5]];
      capRefs.current.forEach((el, i) => {
        if (!el) return;
        const [a, b] = windows[i];
        gsap.set(el, { opacity: 0, y: 24 });
        tl.to(el, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, a);
        tl.to(el, { opacity: 0, y: -18, duration: 0.3, ease: 'power1.in' }, b);
      });

      if (barRef.current) tl.fromTo(barRef.current, { scaleX: 0 }, { scaleX: 1, duration: 6 }, 0);
      if (fadeRef.current) tl.fromTo(fadeRef.current, { opacity: 0 }, { opacity: 1, duration: 0.7, ease: 'power1.in' }, 5.3);

      if (seek !== null) {
        tl.progress(Math.min(1, Math.max(0, seek / 6)));
        S.shiftX = isMobile ? 0 : -0.12;
      }
    }, section);

    return () => ctx.revert();
  }, [S, isMobile, seek]);

  // keep ScrollTrigger measurements right once fonts/images settle
  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => window.clearTimeout(id);
  }, []);

  const shadows = !isMobile;

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full h-screen min-h-[620px] overflow-hidden bg-[#ececee] text-inverse-surface"
    >
      {/* 3D canvas */}
      <div className="absolute inset-0 z-0" role="img" aria-label="Interactive 3D animation: a tower crane lifts orange construction panels onto a building under construction while a site worker guides the load">
        <Canvas
          shadows={shadows ? 'percentage' : false}
          dpr={[1, isMobile ? 1.5 : 2]}
          frameloop={visible ? 'always' : 'never'}
          camera={{ position: [S.camX, S.camY, S.camZ], fov: S.fov, near: 0.1, far: 120 }}
          gl={{ antialias: true, powerPreference: 'high-performance', toneMapping: THREE.NeutralToneMapping }}
        >
          <ConstructionScene state={S} shadows={shadows} snapCamera={seek !== null} />
        </Canvas>
        {/* legibility wash behind the copy */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#ececee]/90 via-[#ececee]/30 via-40% to-transparent to-60% md:from-[#ececee]/85 md:via-[#ececee]/20 md:via-35% md:to-transparent md:to-50%"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#ececee] to-transparent md:hidden"
        />
      </div>

      {/* copy */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col pt-24 md:pt-28">
        <div ref={headRef} className="max-w-2xl flex flex-col items-start">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-7 h-px bg-primary" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
              Building Trust · Creating Futures · Tamil Nadu
            </span>
          </div>

          <h1 className="font-display text-[clamp(2.1rem,4.6vw,4.1rem)] font-semibold text-[#17171B] tracking-tight leading-[1.06] mb-5">
            Building your vision.{' '}
            <span className="text-primary italic font-normal block">Creating your future.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#3b3b42] max-w-xl font-normal mb-8 leading-relaxed">
            Premier turnkey builders and engineering contractors. From architectural planning and
            structural engineering to bespoke interior execution, we shape resilient living
            environments grounded in multi-generational integrity and precision.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <button
              type="button"
              onClick={onExploreProjects}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#17171B] hover:bg-black text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] rounded shadow-xl transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>Explore Our Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex items-center justify-center px-7 py-4 rounded bg-primary-container hover:bg-primary text-on-primary-container hover:text-on-primary text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Get a Quote
            </button>
          </div>
        </div>

        {/* scroll captions (replace the headline as the lift progresses) */}
        <div className="pointer-events-none absolute left-4 sm:left-6 lg:left-12 top-28 md:top-1/3 max-w-sm">
          {CAPTIONS.map((c, i) => (
            <div
              key={c.title}
              ref={(el) => {
                capRefs.current[i] = el;
              }}
              className="absolute left-0 top-0 w-[min(22rem,86vw)] opacity-0"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="font-display text-primary text-sm tabular-nums">0{i + 1}</span>
                <span className="w-8 h-px bg-primary" aria-hidden="true" />
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-semibold text-[#17171B] leading-tight mb-2">{c.title}</h2>
              <p className="text-sm md:text-base text-[#3b3b42] leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>

        {/* metrics (existing content) */}
        <div ref={metricsRef} className="mt-auto pb-8 md:pb-10 hidden sm:block">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-black/10 rounded-xl overflow-hidden border border-black/10 shadow-xl backdrop-blur-xl">
            {HERO_METRICS.map((metric) => (
              <div key={metric.id} className="flex items-center gap-4 p-4 md:p-5 bg-[#17171B]/90">
                <div className="w-11 h-11 rounded bg-primary-container/20 flex items-center justify-center text-primary-fixed shrink-0">
                  {metric.icon === 'building' && <Building2 className="w-5 h-5" />}
                  {metric.icon === 'compass' && <Compass className="w-5 h-5" />}
                  {metric.icon === 'rupee' && <IndianRupee className="w-5 h-5" />}
                </div>
                <div className="flex flex-col">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display text-xl sm:text-2xl text-white font-bold tracking-tight tabular-nums">{metric.value}</span>
                    <span className="text-[11px] text-primary-fixed-dim uppercase tracking-wider font-medium">{metric.unit}</span>
                  </div>
                  <span className="text-xs text-inverse-on-surface/75 mt-0.5">{metric.description}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* scroll hint + progress */}
      <div ref={hintRef} className="absolute z-10 bottom-4 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-[#3b3b42] flex flex-col items-center gap-2 sm:hidden">
        Scroll
        <span className="w-px h-6 bg-primary animate-pulse" />
      </div>
      <div className="absolute z-10 left-0 right-0 bottom-0 h-[3px] bg-black/5">
        <div ref={barRef} className="h-full origin-left bg-primary-container scale-x-0" />
      </div>

      {/* hand-off into the next section */}
      <div ref={fadeRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 bg-surface opacity-0" />
    </section>
  );
}
