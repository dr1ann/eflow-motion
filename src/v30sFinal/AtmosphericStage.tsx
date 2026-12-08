import React from 'react';
import { AbsoluteFill } from 'remotion';
import { V30R_HEIGHT, V30R_WIDTH } from '../v30sRefined/timeline';

export type AtmosphereVariant = 'clarity' | 'cobalt-wash' | 'warm-slate' | 'studio-horizon' | 'midnight';

/**
 * Officely & HowDo inspired restrained atmospheric studio backdrops.
 * Eliminates plain repetitive white backgrounds and cheesy glowing circles
 * in favor of diffused architectural lighting, soft blue color fields, and depth.
 */
export const AtmosphericStage: React.FC<{ variant: AtmosphereVariant }> = ({ variant }) => {
  if (variant === 'midnight') {
    return (
      <AbsoluteFill style={{ backgroundColor: '#091026', pointerEvents: 'none' }}>
        {/* Restrained diagonal upper-right architectural skylight wash — NOT a centered glowing circle! */}
        <AbsoluteFill
          style={{
            background:
              'linear-gradient(128deg, rgba(18, 36, 92, 0.42) 0%, rgba(9, 16, 38, 0) 48%, rgba(0, 115, 234, 0.14) 100%)',
          }}
        />
        {/* Subtle hairline architectural perspective grid */}
        <AbsoluteFill
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(148, 186, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 186, 255, 0.04) 1px, transparent 1px)',
            backgroundSize: '240px 240px',
          }}
        />
      </AbsoluteFill>
    );
  }

  if (variant === 'clarity') {
    return (
      <AbsoluteFill style={{ backgroundColor: '#F6F8FD', pointerEvents: 'none' }}>
        <AbsoluteFill
          style={{
            background:
              'linear-gradient(135deg, rgba(87, 155, 252, 0.11) 0%, rgba(246, 248, 253, 0) 46%, rgba(139, 107, 232, 0.06) 100%)',
          }}
        />
        <AbsoluteFill
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(22, 27, 53, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(22, 27, 53, 0.035) 1px, transparent 1px)',
            backgroundSize: '240px 240px',
          }}
        />
      </AbsoluteFill>
    );
  }

  if (variant === 'cobalt-wash') {
    return (
      <AbsoluteFill style={{ backgroundColor: '#EDF3FC', pointerEvents: 'none' }}>
        {/* Soft Officely-style airy blue studio field so crisp white Vibe cards float with natural dimension */}
        <AbsoluteFill
          style={{
            background:
              'linear-gradient(150deg, #E3EDFC 0%, #F2F6FE 48%, #E7EFFC 100%)',
          }}
        />
        <AbsoluteFill
          style={{
            background:
              'radial-gradient(78% 62% at 82% 16%, rgba(0, 115, 234, 0.09) 0%, rgba(0, 115, 234, 0) 70%)',
          }}
        />
      </AbsoluteFill>
    );
  }

  if (variant === 'warm-slate') {
    return (
      <AbsoluteFill style={{ backgroundColor: '#F2F4F9', pointerEvents: 'none' }}>
        <AbsoluteFill
          style={{
            background:
              'linear-gradient(162deg, #F8FAFE 0%, #EFF3FA 56%, #E8EEF9 100%)',
          }}
        />
        <AbsoluteFill
          style={{
            background:
              'radial-gradient(66% 58% at 14% 88%, rgba(87, 155, 252, 0.09) 0%, rgba(87, 155, 252, 0) 72%)',
          }}
        />
      </AbsoluteFill>
    );
  }

  // variant === 'studio-horizon' (Scene 8 Hardware Environment)
  return (
    <AbsoluteFill style={{ backgroundColor: '#EEF3FB', pointerEvents: 'none' }}>
      {/* Soft architectural upper sky wall */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, #F7F9FE 0%, #ECF2FC 60%, #E1E9F6 60.5%, #EAEFF8 100%)',
        }}
      />
      {/* Diffused directional upper-left studio key light */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(72% 56% at 24% 18%, rgba(255, 255, 255, 0.85) 0%, rgba(255, 255, 255, 0) 68%)',
        }}
      />
      {/* Subtle tabletop horizon line */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: '60.2%',
          height: 2,
          background:
            'linear-gradient(90deg, rgba(22,27,53,0) 0%, rgba(22,27,53,0.06) 50%, rgba(22,27,53,0) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * CIRCLE-FREE CONTINUOUS FLOW RIBBON LOOP BRIDGE (Scene 9 f1742 -> f1799 -> Scene 1 f0 -> f36)
 *
 * Replaces the generic expanding circle with 3 architectural horizontal cobalt-to-ice flow ribbons
 * sweeping continuously left-to-right at matched position, scale, and C-infinity velocity across
 * f1799 -> f0 on the exact same #091026 midnight architectural stage.
 *
 * In Scene 1, these exact 3 horizontal flow ribbons immediately become the 3 spatial alignment
 * rails carrying "What if complexity..." before converging into clarity on f98!
 */
export function evalFlowBridge(k: number): {
  /** 0 at f1742, 0.617 at f1800/f0, 1.0 at f36 */
  u: number;
  ribX: [number, number, number];
  ribW: [number, number, number];
  ribOp: number;
  sweepLightX: number;
} {
  const clamped = Math.max(0, Math.min(94, k));
  const u = clamped / 94;
  // Smooth continuous left-to-right architectural sweep with gentle ease-out at end into Scene 1 rails
  const smooth = 1 - Math.pow(1 - u, 1.75);
  // Three staggered horizontal flow rails sweeping across 3840px stage -> settling into centered x=0 at u=1
  const ribX: [number, number, number] = [
    -2600 + smooth * 2460, // Top rail lands at x = -140
    -3100 + smooth * 3100, // Center hero rail lands at x = 0
    -2300 + smooth * 2440, // Bottom rail lands at x = +140
  ];
  const ribW: [number, number, number] = [
    1500 + smooth * 900,
    1800 + smooth * 800,
    1400 + smooth * 1000,
  ];
  const ribOp = clamped < 16 ? clamped / 16 : 1;
  const sweepLightX = -1600 + u * 5400;
  return { u, ribX, ribW, ribOp, sweepLightX };
}

export const FlowRibbonLoopBridge: React.FC<{
  k: number;
  /** Optional convergence factor (0 = staggered complexity rails, 1 = snapped single clarity horizon) */
  converge?: number;
  fadeOut?: number;
}> = ({ k, converge = 0, fadeOut = 1 }) => {
  const { ribX, ribW, ribOp, sweepLightX } = evalFlowBridge(k);
  const opacity = ribOp * fadeOut;
  if (opacity <= 0.005) return null;

  const yBases = [790, 1080, 1370];
  const heights = [4, 7, 4];
  const colors = [
    'linear-gradient(90deg, rgba(96,165,250,0) 0%, rgba(96,165,250,0.68) 38%, rgba(255,255,255,0.88) 76%, rgba(96,165,250,0) 100%)',
    'linear-gradient(90deg, rgba(0,115,234,0) 0%, rgba(0,115,234,0.85) 30%, rgba(96,165,250,0.96) 68%, rgba(255,255,255,0.95) 88%, rgba(96,165,250,0) 100%)',
    'linear-gradient(90deg, rgba(96,165,250,0) 0%, rgba(96,165,250,0.62) 42%, rgba(255,255,255,0.78) 74%, rgba(96,165,250,0) 100%)',
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', opacity }}>
      {/* Soft diagonal atmospheric light pass gliding horizontally across loop boundary */}
      <div
        style={{
          position: 'absolute',
          top: -200,
          bottom: -200,
          left: 0,
          width: 1100,
          background:
            'linear-gradient(90deg, rgba(0,115,234,0) 0%, rgba(96,165,250,0.14) 50%, rgba(0,115,234,0) 100%)',
          transform: `translate3d(${sweepLightX.toFixed(1)}px, 0, 0) skewX(-16deg)`,
          opacity: 1 - converge,
        }}
      />

      {/* 3 Architectural Horizontal Flow Ribbons */}
      {[0, 1, 2].map((i) => {
        const y = V30R_HEIGHT / 2 + (yBases[i] - V30R_HEIGHT / 2) * (1 - converge);
        const x = ribX[i] * (1 - converge);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: V30R_WIDTH / 2,
              top: y,
              width: ribW[i],
              height: heights[i],
              borderRadius: 99,
              background: colors[i],
              transform: `translate3d(${(x - ribW[i] / 2).toFixed(1)}px, -50%, 0)`,
              boxShadow: i === 1 ? '0 0 28px rgba(96, 165, 250, 0.32)' : 'none',
            }}
          />
        );
      })}
    </div>
  );
};
