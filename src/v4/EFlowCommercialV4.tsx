import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from 'remotion';
import './v4.css';
import { EFLOW_TOKENS } from './timeline';
import { Act1Opening, Act2ValueMontage, Act3MeetEFlow } from './Acts1to3';
import { Act4Transformation, Act5ConnectedDevices, Act6BrandFinale } from './Acts4to6';

export interface EFlowCommercialV4Props {
  includePlatformLine?: boolean;
  audioFile?: string;
}

/**
 * EFlowCommercialV4 — Native 4K (3840x2160), 60 fps, 1,200 frames (20.000s).
 *
 * Audio policy:
 *  - Solo piano soundtrack ONLY (public/audio/eflow-music-only.wav — note: public/audio/eflow-piano-clean.wav
 *    was not present in public/audio/ at build time).
 *  - Strict flat volume={1}: ZERO SFX, ZERO voiceover, ZERO artificial ending volume increase.
 *
 * External licensed resources incorporated:
 *  - Ding200602/video-shotcraft (Apache-2.0): layout-scale CSS zoom & optical DOF camera (PageCam4K.tsx)
 *  - GovinduSasanka/opus-motion-library (MIT): log-zoom dolly weighting, optical blur-in typography, clip-path match cuts
 *  - plinthmockups.com (free commercial use): photorealistic Silver MacBook Pro & Black iPhone 18 Pro frames
 *  - Authentic eFlow web & mobile UI rendered using verbatim CSS tokens/rules from references/web/src & references/mobile/src
 */
export const EFlowCommercialV4: React.FC<EFlowCommercialV4Props> = ({
  includePlatformLine = true,
  audioFile = 'audio/eflow-music-only.wav',
}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill className="v4-root" style={{ backgroundColor: EFLOW_TOKENS.midnight }}>
      {/* Strictly untouched soundtrack — natural dynamics preserved, zero SFX, zero ending boost */}
      <Audio src={staticFile(audioFile)} volume={1} />

      {/* Continuous 6-Act Cinematic Film Stack */}
      <Act1Opening frame={frame} />
      <Act2ValueMontage frame={frame} />
      <Act3MeetEFlow frame={frame} />
      <Act4Transformation frame={frame} />
      <Act5ConnectedDevices frame={frame} />
      <Act6BrandFinale frame={frame} includePlatformLine={includePlatformLine} />
    </AbsoluteFill>
  );
};
