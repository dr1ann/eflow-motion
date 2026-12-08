import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import './v3.css';
import { BEATS, PALETTE, V3_DURATION } from './timeline';
import { Scene1Opening, Scene2ProductValue, Scene3MeetEFlow } from './ScenesPart1';
import { Scene4DecomposerToTable, Scene5ConnectedDevices, Scene6Finale } from './ScenesPart2';

export interface EFlowCommercialV3Props {
  includePlatformLine?: boolean;
}

/**
 * EFlowCommercialV3 — Complete 20-second (1,200 frames @ 60 fps, 1920x1080)
 * Editorial Daylight SaaS Commercial for eFlow.
 *
 * Music: Meaningful Love piano (public/audio/eflow-music-only.wav), no voiceover.
 * All motion, camera rigs, masks, and 3D hardware are strictly frame-driven and deterministic.
 */
export const EFlowCommercialV3: React.FC<EFlowCommercialV3Props> = ({ includePlatformLine = true }) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill className="v3-root" style={{ backgroundColor: PALETTE.canvas }}>
      {/* Master Soundtrack: Meaningful Love Piano (Zero Voiceover) */}
      <Audio
        src={staticFile('audio/eflow-music-only.wav')}
        volume={(f) =>
          interpolate(f, [0, 8, V3_DURATION - 28, V3_DURATION], [0.75, 0.96, 0.96, 0.0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        }
      />

      {/* Restrained Tactile Studio Micro-SFX synced to exact piano/UI hits */}
      <Sequence from={BEATS.clarityHit} durationInFrames={36}>
        <Audio src={staticFile('v3/sfx/soft-air.wav')} volume={0.14} />
      </Sequence>
      <Sequence from={BEATS.taskHit} durationInFrames={24}>
        <Audio src={staticFile('v3/sfx/soft-click.wav')} volume={0.15} />
      </Sequence>
      <Sequence from={BEATS.decisionHit + 26} durationInFrames={24}>
        <Audio src={staticFile('v3/sfx/soft-click.wav')} volume={0.13} />
      </Sequence>
      <Sequence from={BEATS.pdfDrop} durationInFrames={30}>
        <Audio src={staticFile('v3/sfx/soft-drop.wav')} volume={0.22} />
      </Sequence>
      <Sequence from={BEATS.pdfAttached} durationInFrames={24}>
        <Audio src={staticFile('v3/sfx/soft-click.wav')} volume={0.18} />
      </Sequence>
      <Sequence from={BEATS.group1Lock} durationInFrames={30}>
        <Audio src={staticFile('v3/sfx/soft-air.wav')} volume={0.11} />
      </Sequence>
      <Sequence from={BEATS.depSelect} durationInFrames={20}>
        <Audio src={staticFile('v3/sfx/soft-click.wav')} volume={0.17} />
      </Sequence>
      <Sequence from={BEATS.depSave} durationInFrames={24}>
        <Audio src={staticFile('v3/sfx/soft-drop.wav')} volume={0.16} />
      </Sequence>
      <Sequence from={BEATS.phoneEnter} durationInFrames={36}>
        <Audio src={staticFile('v3/sfx/soft-air.wav')} volume={0.13} />
      </Sequence>

      {/* Continuous Spatial Scene Stack (overlapping motivated handoffs, zero black gaps) */}
      <Scene1Opening frame={frame} />
      <Scene2ProductValue frame={frame} />
      <Scene3MeetEFlow frame={frame} />
      <Scene4DecomposerToTable frame={frame} />
      <Scene5ConnectedDevices frame={frame} />
      <Scene6Finale frame={frame} includePlatformLine={includePlatformLine} />
    </AbsoluteFill>
  );
};
