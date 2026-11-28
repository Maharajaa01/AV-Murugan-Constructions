/**
 * Shared, mutable animation state for the 3D hero.
 * GSAP ScrollTrigger writes into this object; the R3F scene reads it every frame.
 * (A plain object, not React state, so scrolling never triggers React re-renders.)
 */
export interface HeroState {
  /** Overall timeline position, 0 → 6 (one unit per "scroll beat"). */
  p: number;
  /** World Y of the hook's rigging point. */
  rigY: number;
  /** World X of the crane trolley (hook travels with it). */
  trolleyX: number;
  /** 0 = slings dangling free, 1 = slings fixed to the pallet corners. */
  attach: number;
  /** 0 = panels stacked on pallet, 1 = panels spread into the final deck layout. */
  spread: number;
  camX: number;
  camY: number;
  camZ: number;
  lookX: number;
  lookY: number;
  lookZ: number;
  fov: number;
  /** Camera distance multiplier (>1 pulls back, used on narrow screens). */
  zoom: number;
  /** Horizontal / vertical frame shift as a fraction of the viewport. */
  shiftX: number;
  shiftY: number;
}

export const createHeroState = (): HeroState => ({
  p: 0,
  rigY: 6.2,
  trolleyX: -5.8,
  attach: 0,
  spread: 0,
  camX: -1.0,
  camY: 5.2,
  camZ: 12.5,
  lookX: -5.4,
  lookY: 4.1,
  lookZ: 0,
  fov: 36,
  zoom: 1,
  shiftX: 0,
  shiftY: 0,
});

/** Scene constants shared by the timeline and the scene. */
export const YARD_X = -5.8;
export const ROOF_Y = 3.6;
/** Rigging-point height above the pallet when the slings are taut. */
export const RIG_H = 2.1;
export const JIB_Y = 10.2;
export const TOWER_X = 5.5;
