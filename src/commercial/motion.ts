import { Easing, interpolate } from 'remotion';

export const settle = Easing.bezier(0.18, 0.73, 0.26, 1);
export const travel = Easing.bezier(0.48, 0.04, 0.24, 1);
export const depart = Easing.bezier(0.48, 0.04, 0.80, 0.42);

export function progress(frame: number, a: number, b: number, easing = settle) {
  return interpolate(frame, [a, b], [0, 1], {
    easing, extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
}

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export function outlineWipe(amount: number) {
  // The angled edge of the source page stays parallel throughout the move.
  const x = mix(-14, 100, amount);
  return `polygon(0 0, ${x + 14}% 0, ${x}% 100%, 0 100%)`;
}
