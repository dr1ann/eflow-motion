/**
 * PageCam4K — Adapted from:
 *  - Ding200602/video-shotcraft (Apache-2.0): assets/lib/PageCam.tsx (layout-scale CSS zoom + oblique 3D + screen-space DOF)
 *  - GovinduSasanka/opus-motion-library (MIT): src/motions/camera/board-camera.tsx (log-zoom dolly weighting)
 *
 * Upgraded to native 3840x2160 (4K) viewport coordinates so real captured UI plates
 * remain razor-sharp under oblique 3D tilts and deep macro zooms without GPU upscaling blur.
 */
import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, staticFile } from 'remotion';
import { V4_HEIGHT, V4_WIDTH } from './timeline';

export interface Cam4KKey {
  frame: number;
  /** Focal point X in source-page CSS pixels */
  cx: number;
  /** Focal point Y in source-page CSS pixels */
  cy: number;
  /** Zoom factor (1 = 1 page CSS px -> 1 4K viewport px) */
  zoom: number;
  rotX?: number;
  rotY?: number;
  rotZ?: number;
  persp?: number;
}

export const EASE_V4 = {
  cam: Easing.bezier(0.33, 0, 0.15, 1),
  appleOut: Easing.bezier(0.16, 1, 0.3, 1),
  snapOut: Easing.bezier(0.12, 1, 0.25, 1),
  morph: Easing.bezier(0.83, 0, 0.17, 1),
  expoOut: (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  linear: (t: number) => t,
} as const;

export function prog4(
  frame: number,
  start: number,
  end: number,
  easing: (t: number) => number = EASE_V4.appleOut,
): number {
  if (end <= start) return frame >= start ? 1 : 0;
  return interpolate(frame, [start, end], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });
}

export function lerp4(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function quadBezier4(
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

export function evaluateCam4K(
  frame: number,
  keys: Cam4KKey[],
  ease: (t: number) => number = EASE_V4.cam,
) {
  let a = keys[0];
  let b = keys[keys.length - 1];
  for (let i = 0; i < keys.length - 1; i++) {
    if (frame >= keys[i].frame && frame <= keys[i + 1].frame) {
      a = keys[i];
      b = keys[i + 1];
      break;
    }
  }
  const t =
    a.frame === b.frame
      ? 1
      : interpolate(frame, [a.frame, b.frame], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: ease,
        });

  // Log-zoom dolly weighting (MIT opus-motion-library board-camera.tsx):
  // keeps focal screen midpoint steady during deep macro zooms.
  const zoom = Math.exp(Math.log(a.zoom) + (Math.log(b.zoom) - Math.log(a.zoom)) * t);
  const den = 1 / a.zoom - 1 / b.zoom;
  const wgt = Math.abs(den) < 1e-6 ? t : (1 / a.zoom - 1 / zoom) / den;

  return {
    cx: lerp4(a.cx, b.cx, wgt),
    cy: lerp4(a.cy, b.cy, wgt),
    zoom,
    rotX: lerp4(a.rotX ?? 0, b.rotX ?? 0, t),
    rotY: lerp4(a.rotY ?? 0, b.rotY ?? 0, t),
    rotZ: lerp4(a.rotZ ?? 0, b.rotZ ?? 0, t),
    persp: lerp4(a.persp ?? 2800, b.persp ?? 2800, t),
  };
}

export const PageCam4K: React.FC<{
  src: string;
  secondarySrc?: string;
  secondaryOpacity?: number;
  pageW: number;
  pageH: number;
  keys: Cam4KKey[];
  frame: number;
  background?: string;
  ease?: (t: number) => number;
  dof?: {
    band: 'top' | 'bottom';
    heightPx: number;
    strength: number;
  };
  blur?: number;
  children?: React.ReactNode;
}> = ({
  src,
  secondarySrc,
  secondaryOpacity = 0,
  pageW,
  pageH,
  keys,
  frame,
  background = '#F5F7FC',
  ease = EASE_V4.cam,
  dof,
  blur = 0,
  children,
}) => {
  const cam = evaluateCam4K(frame, keys, ease);
  const halfW = V4_WIDTH / 2;
  const halfH = V4_HEIGHT / 2;

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: background }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          perspective: `${(cam.persp * cam.zoom).toFixed(1)}px`,
          perspectiveOrigin: `${halfW}px ${halfH}px`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            width: pageW,
            height: pageH,
            zoom: cam.zoom,
            transform: `translate(${(halfW / cam.zoom - cam.cx).toFixed(2)}px, ${(
              halfH / cam.zoom -
              cam.cy
            ).toFixed(2)}px) rotateY(${cam.rotY.toFixed(3)}deg) rotateX(${cam.rotX.toFixed(
              3,
            )}deg) rotateZ(${cam.rotZ.toFixed(3)}deg)`,
            transformOrigin: `${cam.cx}px ${cam.cy}px`,
            transformStyle: 'preserve-3d',
            filter: blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : undefined,
          }}
        >
          <Img
            src={staticFile(src)}
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: pageW,
              height: pageH,
              display: 'block',
            }}
          />
          {secondarySrc && secondaryOpacity > 0.005 && (
            <Img
              src={staticFile(secondarySrc)}
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                width: pageW,
                height: pageH,
                display: 'block',
                opacity: secondaryOpacity,
              }}
            />
          )}
          {children}
        </div>
      </div>

      {/* Screen-space optical depth-of-field gradient mask (Apache-2.0 video-shotcraft) */}
      {dof && dof.strength > 0.3 && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: dof.band === 'top' ? 0 : undefined,
            bottom: dof.band === 'bottom' ? 0 : undefined,
            height: dof.heightPx,
            backdropFilter: `blur(${dof.strength}px)`,
            WebkitBackdropFilter: `blur(${dof.strength}px)`,
            maskImage:
              dof.band === 'top'
                ? 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 38%, rgba(0,0,0,0) 100%)'
                : 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 38%, rgba(0,0,0,0) 100%)',
            WebkitMaskImage:
              dof.band === 'top'
                ? 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 38%, rgba(0,0,0,0) 100%)'
                : 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 38%, rgba(0,0,0,0) 100%)',
            pointerEvents: 'none',
          }}
        />
      )}
    </AbsoluteFill>
  );
};
