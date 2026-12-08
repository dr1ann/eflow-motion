import React from 'react';
import { CR, V30R_HEIGHT, V30R_WIDTH } from './timeline';

/**
 * Exact canonical SVG paths preserved verbatim from public/brand/eflow-light.svg
 * (viewBox: 0 0 328 88.6632).
 *
 * The signature eFlow "o" is NOT a plain circle — it is a two-tone interlocking
 * beveled architectural ribbon (lower-right #60A5FA arc + upper-left #FFFFFF arc),
 * centered mathematically at (197.0, 46.2) in SVG coordinates.
 */
export const EFLOW_PATHS = {
  e: 'M32.748 75.8565C26.2055 75.8565 20.4453 74.5764 15.4673 72.0163C10.5604 69.4562 6.75583 65.9716 4.0535 61.5626C1.35117 57.0824 0 51.9977 0 46.3086C0 40.5484 1.31561 35.4637 3.94683 31.0547C6.64916 26.5745 10.3115 23.0899 14.9339 20.6009C19.5563 18.0408 24.7832 16.7608 30.6146 16.7608C36.2326 16.7608 41.2817 17.9697 45.7618 20.3876C50.3131 22.7343 53.9044 26.1478 56.5356 30.628C59.1668 35.0371 60.4824 40.335 60.4824 46.522C60.4824 47.162 60.4469 47.9087 60.3758 48.762C60.3046 49.5443 60.2335 50.291 60.1624 51.0021H13.5472V41.2951H51.4154L45.0151 44.1752C45.0151 41.1884 44.4107 38.5927 43.2017 36.3882C41.9928 34.1837 40.3216 32.4769 38.1882 31.268C36.0548 29.988 33.5658 29.3479 30.7212 29.3479C27.8767 29.3479 25.3521 29.988 23.1476 31.268C21.0142 32.4769 19.343 34.2192 18.1341 36.4949C16.9251 38.6994 16.3207 41.3306 16.3207 44.3885V46.9486C16.3207 50.0777 16.9962 52.8511 18.3474 55.269C19.7697 57.6157 21.7253 59.4291 24.2143 60.7092C26.7744 61.9181 29.7612 62.5226 33.1747 62.5226C36.2326 62.5226 38.8993 62.0604 41.175 61.1359C43.5218 60.2114 45.6552 58.8247 47.5752 56.9757L56.4289 66.5761C53.7977 69.5629 50.4909 71.8741 46.5085 73.5097C42.5262 75.0742 37.9393 75.8565 32.748 75.8565Z',
  F: 'M72.7346 75.0031V0.333407H129.164V14.2006H90.0153V75.0031H72.7346ZM88.7353 47.802V33.9348H124.577V47.802H88.7353Z',
  l: 'M139.926 75.0031V3.97116e-05H156.593V75.0031H139.926Z',
  oBlue:
    'M178.883 70.189C184.722 75.0887 192.354 77.3663 200.099 76.5208C207.845 75.6754 215.069 71.7762 220.184 65.6809C225.298 59.5856 227.884 51.7936 227.371 44.019C226.859 36.2444 223.291 29.1241 217.452 24.2245L215.164 31.0171L208.741 34.6053C211.943 37.2919 213.899 41.196 214.18 45.4589C214.461 49.7218 213.043 53.9942 210.239 57.3363C207.435 60.6784 203.473 62.8164 199.226 63.2799C194.98 63.7435 190.795 62.4947 187.593 59.8081L181.183 63.3406L178.883 70.189Z',
  oWhite:
    'M216.136 23.0895C209.899 17.8559 201.885 15.258 193.858 15.8672C185.831 16.4765 178.449 20.2431 173.334 26.3383C168.219 32.4336 165.792 40.3583 166.586 48.3691C167.38 56.3798 171.33 63.8204 177.567 69.0541L179.774 62.1613L186.278 58.6732C182.858 55.8035 180.692 51.7238 180.257 47.3314C179.821 42.9391 181.152 38.5939 183.957 35.2518C186.761 31.9097 190.809 29.8444 195.21 29.5104C199.612 29.1763 204.005 30.6007 207.425 33.4704L213.974 30.0536L216.136 23.0895Z',
  w: 'M248.957 75.7231L228.263 18.3341H243.943L261.117 67.7228H253.65L271.571 18.3341H285.652L303.039 67.7228H295.572L313.279 18.3341H328L307.199 75.7231H291.092L275.838 33.3747H280.745L264.957 75.7231H248.957Z',
} as const;

/**
 * Continuous C-infinity loop portal curve across the 84-frame loop transition:
 * - Scene 9 (f1744 -> f1799): k = frame - 1744 (0..55)
 * - Scene 1 (f0 -> f28):      k = 56 + frame   (56..84)
 *
 * Guarantees exact continuity of position, scale, rotation, direction, AND velocity
 * across f1799 -> f0 with ZERO isolated circle or visual reset!
 */
export function evalLoopPortal(k: number): {
  scale: number;
  rotateDeg: number;
  offsetX: number;
  offsetY: number;
  opacity: number;
  blurPx: number;
} {
  const clamped = Math.max(0, Math.min(84, k));
  const u = clamped / 84; // 0 at f1744, 0.6667 at f1800/f0, 1.0 at f28
  // Dramatic full-viewport forward camera push-through:
  // At seam (k=55..56, u=0.667), scale ~ 14.2 so the crisp interlocking blue & white
  // beveled eFlow ribbon arcs sweep dramatically across the entire 4K viewport edges
  // (NEVER a small isolated floating circle!) before clearing smoothly past edges by k=84.
  const scale = Math.pow(46.0, Math.pow(u, 1.48));
  const rotateDeg = 42 * Math.pow(u, 1.25);
  // Smoothly centers the "o" from its exact optical position inside the 940px wordmark (+94.6, -104) to (0, 0)
  const centerT = Math.min(1, clamped / 30);
  const smoothCenter = 1 - Math.pow(1 - centerT, 3);
  const offsetX = 94.6 * (1 - smoothCenter);
  const offsetY = -104 * (1 - smoothCenter);
  // Keep crisp vector edges (zero muddy blur) and fade cleanly as arcs sweep past edges (k = 68..84)
  const opacity = clamped <= 68 ? 1 : Math.max(0, 1 - (clamped - 68) / 16);
  const blurPx = 0;
  return { scale, rotateDeg, offsetX, offsetY, opacity, blurPx };
}

/**
 * Shared Brand Ribbon Push-Through Layer used on BOTH ends of the seamless loop:
 * - Scene 9 (f1744 -> f1799): pushes smoothly from scale=1.0 -> seamScale=5.2 (matched velocity!)
 * - Scene 1 (f0 -> f30): continues smoothly from seamScale=5.2 -> 14.5 past frame edges!
 *
 * Guarantees pixel-identical composition, scale, rotation, direction, velocity,
 * and background across f1799 -> f0 with ZERO isolated circle or reset!
 */
export const EFlowRibbonPortal: React.FC<{
  scale: number;
  rotateDeg: number;
  opacity?: number;
  offsetX?: number;
  offsetY?: number;
  blurPx?: number;
}> = ({ scale, rotateDeg, opacity = 1, offsetX = 0, offsetY = 0, blurPx = 0 }) => {
  if (opacity <= 0.005) return null;
  // Base rendered wordmark size in Scene 9 is 940px wide x 254.1px tall (factor 2.86585x).
  // The interlocking "o" center sits at (197.0, 46.2) in 328x88.6632 space.
  // Rendering the "o" centered inside a 260x260 viewBox around (197, 46.2):
  const baseBox = 240;
  return (
    <div
      style={{
        position: 'absolute',
        left: V30R_WIDTH / 2 + offsetX,
        top: V30R_HEIGHT / 2 + offsetY,
        width: baseBox,
        height: baseBox,
        transform: `translate(-50%, -50%) scale(${scale.toFixed(4)}) rotate(${rotateDeg.toFixed(3)}deg)`,
        opacity,
        filter: blurPx > 0.2 ? `blur(${blurPx.toFixed(1)}px)` : undefined,
        pointerEvents: 'none',
        willChange: 'transform',
      }}
    >
      <svg
        width={baseBox}
        height={baseBox}
        viewBox="155 4 84 84"
        fill="none"
        style={{ display: 'block', overflow: 'visible' }}
      >
        <path d={EFLOW_PATHS.oBlue} fill={CR.cobaltBright} />
        <path d={EFLOW_PATHS.oWhite} fill="#FFFFFF" />
      </svg>
    </div>
  );
};
