/**
 * OpticalTitle & MatchCutPortal — Adapted from:
 *  - GovinduSasanka/opus-motion-library (MIT): blur-in-title.tsx & match-cut.tsx
 *  - Ding200602/video-shotcraft (Apache-2.0): deterministic seeded hash & easing
 */
import React from 'react';
import { EASE_V4, lerp4, prog4 } from './PageCam4K';

/** Deterministic [0, 1) hash matching opus-motion-library text-kit */
function hash01(index: number, seed: string): number {
  let h = 2166136261 ^ index;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 10000) / 10000;
}

export interface OpticalWord {
  text: string;
  color?: string;
  weight?: number;
}

/**
 * Per-character optical rack-focus & baseline kinetic typography for 4K cinema.
 * Supports both organic per-letter sharpen (blur-in-title) and crisp masked word rises.
 */
export const OpticalTitle: React.FC<{
  words: OpticalWord[];
  frame: number;
  startFrame: number;
  mode?: 'optical-chars' | 'masked-words';
  fontSize?: number;
  baseColor?: string;
  baseWeight?: number;
  letterSpacingEnd?: number;
  staggerFrames?: number;
  durationFrames?: number;
  align?: 'left' | 'center' | 'right';
  style?: React.CSSProperties;
}> = ({
  words,
  frame,
  startFrame,
  mode = 'masked-words',
  fontSize = 190,
  baseColor = '#161B35',
  baseWeight = 700,
  letterSpacingEnd = -0.036,
  staggerFrames = 4,
  durationFrames = 34,
  align = 'center',
  style,
}) => {
  const justify =
    align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start';

  if (mode === 'optical-chars') {
    let charIdx = 0;
    return (
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: justify,
          columnGap: `${Math.round(fontSize * 0.24)}px`,
          fontSize,
          lineHeight: 1.04,
          fontWeight: baseWeight,
          color: baseColor,
          ...style,
        }}
      >
        {words.map((word, wi) => {
          const chars = [...word.text];
          return (
            <span key={`${word.text}-${wi}`} style={{ display: 'inline-flex', whiteSpace: 'pre' }}>
              {chars.map((ch, ci) => {
                const idx = charIdx++;
                const delay = hash01(idx, word.text) * staggerFrames * 4.5 + wi * 3;
                const t = prog4(frame, startFrame + delay, startFrame + delay + durationFrames, EASE_V4.appleOut);
                const blur = lerp4(24, 0, Math.min(1, t * 1.25));
                const y = lerp4(fontSize * 0.18, 0, t);
                const scale = lerp4(1.06, 1.0, t);
                return (
                  <span
                    key={`${ci}-${ch}`}
                    style={{
                      display: 'inline-block',
                      color: word.color ?? baseColor,
                      fontWeight: word.weight ?? baseWeight,
                      letterSpacing: `${lerp4(0.035, letterSpacingEnd, t).toFixed(4)}em`,
                      opacity: Math.min(1, t * 1.6),
                      transform: `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`,
                      filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined,
                    }}
                  >
                    {ch}
                  </span>
                );
              })}
            </span>
          );
        })}
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: justify,
        columnGap: `${Math.round(fontSize * 0.24)}px`,
        rowGap: `${Math.round(fontSize * 0.06)}px`,
        fontSize,
        lineHeight: 1.04,
        fontWeight: baseWeight,
        color: baseColor,
        ...style,
      }}
    >
      {words.map((word, wi) => {
        const t = prog4(
          frame,
          startFrame + wi * staggerFrames,
          startFrame + wi * staggerFrames + durationFrames,
          EASE_V4.appleOut,
        );
        const y = lerp4(fontSize * 0.78, 0, t);
        const blur = lerp4(14, 0, Math.min(1, t * 1.4));
        const tracking = lerp4(0.02, letterSpacingEnd, t);

        return (
          <span
            key={`${word.text}-${wi}`}
            style={{
              display: 'inline-block',
              overflow: 'hidden',
              paddingBottom: `${Math.round(fontSize * 0.16)}px`,
              marginBottom: `-${Math.round(fontSize * 0.16)}px`,
              paddingTop: `${Math.round(fontSize * 0.05)}px`,
            }}
          >
            <span
              style={{
                display: 'inline-block',
                color: word.color ?? baseColor,
                fontWeight: word.weight ?? baseWeight,
                letterSpacing: `${tracking.toFixed(4)}em`,
                transform: `translate3d(0, ${y.toFixed(2)}px, 0)`,
                opacity: Math.min(1, t * 2.2),
                filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined,
              }}
            >
              {word.text}
            </span>
          </span>
        );
      })}
    </div>
  );
};

/**
 * Mathematical Clip-Path Match-Cut helper (MIT opus-motion-library match-cut.tsx).
 * Expands a shared geometric rounded rectangle from (x, y, w, h, r) to full 4K frame.
 */
export function matchCutInsetClip(
  from: { x: number; y: number; w: number; h: number; r: number },
  t: number,
  frameW = 3840,
  frameH = 2160,
): string {
  const top = Math.max(0, lerp4(from.y, 0, t));
  const left = Math.max(0, lerp4(from.x, 0, t));
  const right = Math.max(0, lerp4(frameW - (from.x + from.w), 0, t));
  const bottom = Math.max(0, lerp4(frameH - (from.y + from.h), 0, t));
  const radius = Math.max(0, lerp4(from.r, 0, t));
  return `inset(${top.toFixed(1)}px ${right.toFixed(1)}px ${bottom.toFixed(1)}px ${left.toFixed(1)}px round ${radius.toFixed(1)}px)`;
}
