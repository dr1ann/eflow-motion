import React from 'react';
import { EASE, lerp, prog } from './easing';

interface WordSpec {
  text: string;
  color?: string;
  weight?: number;
}

/**
 * Editorial masked word-by-word kinetic reveal inspired by Apple Keynote,
 * Notion (2925), Authenticator (2924), and locomotion-pro staggered text patterns.
 * Combines clip-path baseline mask, vertical rise, micro-tracking tightening, and rack-focus blur.
 */
export const KineticHeadline: React.FC<{
  words: WordSpec[];
  frame: number;
  startFrame: number;
  exitStartFrame?: number;
  staggerFrames?: number;
  durationFrames?: number;
  fontSize?: number;
  lineHeight?: number;
  align?: 'left' | 'center' | 'right';
  baseColor?: string;
  baseWeight?: number;
  style?: React.CSSProperties;
}> = ({
  words,
  frame,
  startFrame,
  exitStartFrame,
  staggerFrames = 4,
  durationFrames = 38,
  fontSize = 96,
  lineHeight = 1.06,
  align = 'center',
  baseColor = '#0A1028',
  baseWeight = 700,
  style,
}) => {
  const exitT = exitStartFrame !== undefined ? prog(frame, exitStartFrame, exitStartFrame + 18, EASE.whipIn) : 0;

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start',
        columnGap: `${Math.round(fontSize * 0.24)}px`,
        rowGap: `${Math.round(fontSize * 0.08)}px`,
        fontSize,
        lineHeight,
        fontWeight: baseWeight,
        color: baseColor,
        ...style,
      }}
    >
      {words.map((w, i) => {
        const t = prog(frame, startFrame + i * staggerFrames, startFrame + i * staggerFrames + durationFrames, EASE.appleOut);
        const yIn = lerp(fontSize * 0.68, 0, t);
        const yOut = lerp(0, -fontSize * 0.42, exitT);
        const scale = lerp(0.95, 1, t) * lerp(1, 1.02, exitT);
        const tracking = lerp(0.015, -0.032, t);
        const blur = lerp(10, 0, Math.min(1, t * 1.45)) + lerp(0, 8, exitT);
        const opacity = Math.min(1, t * 2.2) * (1 - exitT);

        return (
          <span
            key={`${w.text}-${i}`}
            style={{
              display: 'inline-block',
              overflow: 'hidden',
              paddingBottom: `${Math.round(fontSize * 0.14)}px`,
              marginBottom: `-${Math.round(fontSize * 0.14)}px`,
              paddingTop: `${Math.round(fontSize * 0.06)}px`,
            }}
          >
            <span
              style={{
                display: 'inline-block',
                color: w.color ?? baseColor,
                fontWeight: w.weight ?? baseWeight,
                letterSpacing: `${tracking.toFixed(4)}em`,
                transform: `translate3d(0, ${(yIn + yOut).toFixed(2)}px, 0) scale(${scale.toFixed(4)})`,
                opacity,
                filter: blur > 0.25 ? `blur(${blur.toFixed(1)}px)` : 'none',
                willChange: 'transform, opacity',
              }}
            >
              {w.text}
            </span>
          </span>
        );
      })}
    </div>
  );
};

/**
 * Clean baseline mask reveal for eyebrow / caption / metadata copy.
 */
export const MaskedCaption: React.FC<{
  children: React.ReactNode;
  frame: number;
  startFrame: number;
  durationFrames?: number;
  style?: React.CSSProperties;
}> = ({ children, frame, startFrame, durationFrames = 26, style }) => {
  const t = prog(frame, startFrame, startFrame + durationFrames, EASE.appleOut);
  return (
    <div style={{ overflow: 'hidden', ...style }}>
      <div
        style={{
          transform: `translate3d(0, ${lerp(28, 0, t).toFixed(2)}px, 0)`,
          opacity: Math.min(1, t * 1.8),
        }}
      >
        {children}
      </div>
    </div>
  );
};
