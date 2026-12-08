import { Easing, interpolate } from 'remotion';

/**
 * Studio-calibrated cubic-bezier easings (Apple Keynote / FOLD / Notion feel).
 * Strictly deterministic from frame number; never uses wall clock or CSS transitions.
 */
export const EASE = {
  /** Fast, confident departure with ultra-smooth luxury settle */
  appleOut: Easing.bezier(0.16, 1, 0.3, 1),
  /** Snappy FOLD-inspired product card arrival */
  snapOut: Easing.bezier(0.12, 1, 0.25, 1),
  /** Crisp whip-out right before a cut-on-motion */
  whipIn: Easing.bezier(0.76, 0, 0.9, 0),
  /** Dramatic S-curve spatial morph (container transform / layout shift) */
  morph: Easing.bezier(0.83, 0, 0.17, 1),
  /** Smooth editorial camera travel */
  camera: Easing.bezier(0.22, 1, 0.36, 1),
  /** Gentle organic settle with slight tactile overshoot */
  softBack: Easing.bezier(0.22, 1.18, 0.36, 1),
  /** Linear for subtle ambient camera drift */
  linear: (t: number) => t,
} as const;

export const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export function prog(
  frame: number,
  start: number,
  end: number,
  easing: (t: number) => number = EASE.appleOut,
): number {
  if (end <= start) return frame >= start ? 1 : 0;
  return interpolate(frame, [start, end], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Deterministic quadratic Bezier point evaluation for curved object motion */
export function quadBezier(
  p0: [number, number],
  ctrl: [number, number],
  p1: [number, number],
  t: number,
): [number, number] {
  const u = 1 - t;
  return [
    u * u * p0[0] + 2 * u * t * ctrl[0] + t * t * p1[0],
    u * u * p0[1] + 2 * u * t * ctrl[1] + t * t * p1[1],
  ];
}
