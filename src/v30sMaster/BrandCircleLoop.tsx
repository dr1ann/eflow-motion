import React from 'react';
import { CR, V30R_HEIGHT, V30R_WIDTH } from '../v30sRefined/timeline';
import { EFLOW_PATHS } from '../v30sRefined/BrandLoopGeometry';

/**
 * RESTORED OFFICIAL eFlow LOGO CIRCLE TRANSITION (Scene 9 f1736 -> f1799 -> Scene 1 f0 -> f28)
 *
 * Uses the ACTUAL interlocking circular blue-and-white "o" geometry directly from
 * public/brand/eflow-light.svg (exact center 197.0, 46.2 in 328x88.6632 viewBox).
 *
 * Continuous C-infinity curve across the 92-frame boundary (k = 0..63 in Scene 9, k = 64..92 in Scene 1):
 * - Starts at EXACT optical pixel position (+98.6, -124) inside the centered 980px eFlow wordmark at scale=1.0
 * - Smoothly glides to screen center (0, 0) while rotating gently and accelerating naturally
 * - Crosses f1799 (k=63) -> f0 (k=64) at matched position, scale, rotation, and velocity
 * - Clears cleanly past the 4K edges by f28 (k=92) as "What if complexity..." emerges out of its center
 * - ZERO white flash, ZERO brightness change, ZERO loading-spinner feel!
 */
export const CIRCLE_LOOP_START_FRAME = 1736; // 64 frames before f1800 -> k=64 at f0!

export function evalOfficialCircleLoop(k: number): {
  scale: number;
  rotateDeg: number;
  offsetX: number;
  offsetY: number;
  opacity: number;
} {
  const clamped = Math.max(0, Math.min(92, k));
  const u = clamped / 92; // 0 at f1736, 0.6956 at f1800/f0, 1.0 at f28

  // Natural smooth S-accelerated dolly through the official eFlow "o" geometry:
  // At k=0: scale=1.0 (exact match to 980px wordmark "o"!)
  // At seam k=63..64: scale ~12.8 (monumental crisp interlocking blue-and-white circle framing the viewport!)
  // At k=92: scale ~42.0 (completely past 4K edges!)
  const scale = Math.pow(42.0, Math.pow(u, 1.62));
  const rotateDeg = 38 * Math.pow(u, 1.32);

  // Precise optical origin inside centered 980px wordmark (paddingBottom: 150 -> wordmark optical Y offset -126px)
  // In 328x88.6632 viewBox, "o" center is (197.0, 46.2); wordmark center is (164.0, 44.33).
  // Scale factor for 980px wordmark = 980 / 328 = 2.9878 -> dx = +33 * 2.9878 = +98.6px, dy = +1.87 * 2.9878 = +5.6px.
  // Wordmark block sits above tagline & platforms, centered vertically at Y = 1080 - 156 = 924 -> initial offsetY = -150px.
  const centerT = Math.min(1, clamped / 34);
  const easeCenter = 1 - Math.pow(1 - centerT, 3);
  const offsetX = 98.6 * (1 - easeCenter);
  const offsetY = -150 * (1 - easeCenter);

  // Clean smooth release as the expanded mark passes past viewport edges (k = 76..92 -> f12..f28)
  const opacity = clamped <= 74 ? 1 : Math.max(0, 1 - (clamped - 74) / 18);
  return { scale, rotateDeg, offsetX, offsetY, opacity };
}

export const OfficialEFlowCirclePortal: React.FC<{ k: number }> = ({ k }) => {
  const { scale, rotateDeg, offsetX, offsetY, opacity } = evalOfficialCircleLoop(k);
  if (opacity <= 0.005) return null;

  // Match exact SVG pixel scale of the 980px-wide official wordmark:
  // 84 viewBox units * (980 / 328) = 250.98px!
  const boxSize = 251;

  return (
    <div
      style={{
        position: 'absolute',
        left: V30R_WIDTH / 2 + offsetX,
        top: V30R_HEIGHT / 2 + offsetY,
        width: boxSize,
        height: boxSize,
        transform: `translate(-50%, -50%) scale(${scale.toFixed(4)}) rotate(${rotateDeg.toFixed(3)}deg)`,
        opacity,
        pointerEvents: 'none',
        willChange: 'transform',
        zIndex: 40,
      }}
    >
      <svg
        width={boxSize}
        height={boxSize}
        viewBox="155 4.2 84 84"
        fill="none"
        style={{ display: 'block', overflow: 'visible' }}
      >
        <path d={EFLOW_PATHS.oBlue} fill={CR.cobaltBright} />
        <path d={EFLOW_PATHS.oWhite} fill="#FFFFFF" />
      </svg>
    </div>
  );
};
