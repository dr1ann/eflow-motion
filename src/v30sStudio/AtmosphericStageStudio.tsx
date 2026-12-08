import React from 'react';
import { AbsoluteFill } from 'remotion';
import type { AtmosphereVariant } from '../v30sFinal/AtmosphericStage';

/**
 * Studio-grade environmental backdrops inspired by Officely & HowDo:
 * Subtle architectural key lighting, diffused atmospheric blue color fields,
 * and restrained edge depth that seat interfaces in a physical studio space
 * without artificial glow, glass gimmicks, or visual noise.
 */
export const AtmosphericStageStudio: React.FC<{ variant: AtmosphereVariant }> = ({ variant }) => {
  if (variant === 'midnight') {
    return (
      <AbsoluteFill style={{ backgroundColor: '#091026', pointerEvents: 'none' }}>
        {/* Architectural directional studio key + subtle lower-right depth field */}
        <AbsoluteFill
          style={{
            background:
              'linear-gradient(128deg, rgba(20, 42, 106, 0.46) 0%, rgba(9, 16, 38, 0) 48%, rgba(0, 115, 234, 0.16) 100%)',
          }}
        />
        <AbsoluteFill
          style={{
            background:
              'radial-gradient(88% 76% at 50% 44%, rgba(255, 255, 255, 0) 46%, rgba(4, 8, 22, 0.42) 100%)',
          }}
        />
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
      <AbsoluteFill style={{ backgroundColor: '#F3F6FD', pointerEvents: 'none' }}>
        <AbsoluteFill
          style={{
            background:
              'linear-gradient(138deg, rgba(87, 155, 252, 0.13) 0%, rgba(246, 248, 253, 0.2) 48%, rgba(139, 107, 232, 0.07) 100%)',
          }}
        />
        {/* Soft studio overhead key light */}
        <AbsoluteFill
          style={{
            background:
              'radial-gradient(72% 58% at 50% 18%, rgba(255, 255, 255, 0.72) 0%, rgba(255, 255, 255, 0) 70%)',
          }}
        />
        <AbsoluteFill
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(22, 27, 53, 0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(22, 27, 53, 0.032) 1px, transparent 1px)',
            backgroundSize: '240px 240px',
          }}
        />
      </AbsoluteFill>
    );
  }

  if (variant === 'cobalt-wash') {
    return (
      <AbsoluteFill style={{ backgroundColor: '#E9F0FC', pointerEvents: 'none' }}>
        {/* Diffused atmospheric blue studio field with gentle directional light falloff */}
        <AbsoluteFill
          style={{
            background: 'linear-gradient(148deg, #DDE9FB 0%, #EFF4FE 46%, #E2ECFB 100%)',
          }}
        />
        <AbsoluteFill
          style={{
            background:
              'radial-gradient(74% 58% at 22% 14%, rgba(255, 255, 255, 0.75) 0%, rgba(255, 255, 255, 0) 68%), radial-gradient(66% 54% at 84% 82%, rgba(0, 115, 234, 0.10) 0%, rgba(0, 115, 234, 0) 72%)',
          }}
        />
        {/* Subtle studio edge grounding */}
        <AbsoluteFill
          style={{
            background:
              'radial-gradient(96% 90% at 50% 48%, rgba(10, 18, 46, 0) 58%, rgba(10, 18, 46, 0.045) 100%)',
          }}
        />
      </AbsoluteFill>
    );
  }

  if (variant === 'warm-slate') {
    return (
      <AbsoluteFill style={{ backgroundColor: '#EEF2FA', pointerEvents: 'none' }}>
        <AbsoluteFill
          style={{
            background: 'linear-gradient(158deg, #F6F9FE 0%, #ECF1FA 52%, #E2EAF8 100%)',
          }}
        />
        <AbsoluteFill
          style={{
            background:
              'radial-gradient(68% 54% at 82% 14%, rgba(255, 255, 255, 0.72) 0%, rgba(255, 255, 255, 0) 68%), radial-gradient(62% 52% at 14% 88%, rgba(87, 155, 252, 0.11) 0%, rgba(87, 155, 252, 0) 72%)',
          }}
        />
      </AbsoluteFill>
    );
  }

  // variant === 'studio-horizon' (Scene 8 Physical Product Studio)
  return (
    <AbsoluteFill style={{ backgroundColor: '#EBF1FB', pointerEvents: 'none' }}>
      {/* Soft architectural studio cyclorama wall -> matte tabletop surface */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, #F4F7FE 0%, #E7EFFC 62.5%, #DCE6F7 63.1%, #E7EEF9 100%)',
        }}
      />
      {/* Diffused directional upper-left studio softbox key + gentle ambient blue bounce */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(70% 56% at 22% 16%, rgba(255, 255, 255, 0.88) 0%, rgba(255, 255, 255, 0) 68%), radial-gradient(56% 42% at 84% 72%, rgba(87, 155, 252, 0.09) 0%, rgba(87, 155, 252, 0) 72%)',
        }}
      />
      {/* Subtle architectural tabletop horizon */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: '62.8%',
          height: 2,
          background:
            'linear-gradient(90deg, rgba(22,27,53,0) 0%, rgba(22,27,53,0.065) 50%, rgba(22,27,53,0) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};
