import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { EFLOW_TOKENS, V4_BEATS, V4_HEIGHT, V4_WIDTH } from './timeline';
import { EASE_V4, PageCam4K, lerp4, prog4 } from './PageCam4K';
import { OpticalTitle, matchCutInsetClip } from './OpticalTitle';

/* -------------------------------------------------------------------------- */
/*  ACT IV (9.40–15.07s): Signature Transformation                            */
/*  Proposal -> Real eFlow Main Table + Authentic Recommend Staff Confirm     */
/* -------------------------------------------------------------------------- */

export const Act4Transformation: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < V4_BEATS.transformStart - 4 || frame > V4_BEATS.devicesStart + 18) return null;

  // Match-cut container expansion from the exact Act III Import PDF modal rect
  const expandT = prog4(frame, V4_BEATS.transformStart, V4_BEATS.transformStart + 28, EASE_V4.morph);
  const clip = matchCutInsetClip({ x: 850, y: 420, w: 2140, h: 1180, r: 34 }, expandT, V4_WIDTH, V4_HEIGHT);

  // Authentic Recommend Staff modal lifecycle (f745 -> f810)
  const staffIn = prog4(frame, V4_BEATS.staffingOpen, V4_BEATS.staffingOpen + 24, EASE_V4.appleOut);
  const staffOut = prog4(frame, V4_BEATS.staffingConfirm + 8, V4_BEATS.staffingConfirm + 26, EASE_V4.morph);
  const staffVis = staffIn * (1 - staffOut);

  // Tactile Confirm owner press right on f798 HUGE CHORD (rms=0.341)
  const confirmHighlight = prog4(frame, V4_BEATS.staffingConfirm - 14, V4_BEATS.staffingConfirm - 2, EASE_V4.appleOut);
  const confirmPress =
    prog4(frame, V4_BEATS.staffingConfirm - 3, V4_BEATS.staffingConfirm + 2, EASE_V4.snapOut) -
    prog4(frame, V4_BEATS.staffingConfirm + 2, V4_BEATS.staffingConfirm + 9, EASE_V4.appleOut);

  // Seamless pixel-matched state transition: Imported (Unassigned) -> Staffed & In Progress!
  const staffedMix = prog4(frame, V4_BEATS.staffingConfirm + 6, V4_BEATS.staffingConfirm + 24, EASE_V4.appleOut);

  // Subtle green/blue confirmation highlight sweep across the newly staffed row (f808 -> f860)
  const confirmGlow =
    prog4(frame, V4_BEATS.staffingConfirm + 12, V4_BEATS.staffingConfirm + 28, EASE_V4.appleOut) *
    (1 - prog4(frame, V4_BEATS.staffingConfirm + 40, V4_BEATS.staffingConfirm + 70, EASE_V4.appleOut));

  // Subtle handoff into Act V (Plinth MacBook Pro)
  const exitToDevices = prog4(frame, V4_BEATS.devicesStart - 10, V4_BEATS.devicesStart + 12, EASE_V4.morph);

  return (
    <AbsoluteFill
      style={{
        clipPath: clip,
        WebkitClipPath: clip,
        opacity: 1 - exitToDevices,
        overflow: 'hidden',
        backgroundColor: EFLOW_TOKENS.canvas,
      }}
    >
      {/* REAL Captured eFlow Main Table driven by 4K Layout-Scale PageCam4K */}
      <PageCam4K
        src="v4/ui/desktop-table-imported.png"
        secondarySrc="v4/ui/desktop-table-staffed.png"
        secondaryOpacity={staffedMix}
        pageW={1600}
        pageH={1000}
        frame={frame}
        background={EFLOW_TOKENS.surface}
        blur={lerp4(0, 12, staffVis)}
        dof={
          frame < V4_BEATS.group2Focus
            ? {
                band: 'top',
                heightPx: 420,
                strength: lerp4(9, 0, prog4(frame, V4_BEATS.transformStart + 10, V4_BEATS.group2Focus, EASE_V4.cam)),
              }
            : undefined
        }
        keys={[
          // Arrive in oblique shallow 3D macro across Group 1 (Plan the pilot)
          { frame: V4_BEATS.transformStart, cx: 790, cy: 360, zoom: 2.65, rotX: 10, rotY: -6, rotZ: -1.0, persp: 2800 },
          // Glide cleanly across Group 1 & nested subtask table into straight architectural clarity
          { frame: V4_BEATS.group2Focus, cx: 880, cy: 520, zoom: 2.38, rotX: 0, rotY: 0, rotZ: 0, persp: 2800 },
          // Push smoothly into Group 2 (Prepare launch -> Schedule the build, Unassigned)
          { frame: V4_BEATS.staffingOpen, cx: 860, cy: 670, zoom: 2.85, rotX: 0, rotY: 0, rotZ: 0, persp: 2800 },
          // Hold macro on Schedule the build during staffing confirmation
          { frame: V4_BEATS.staffingConfirm + 16, cx: 860, cy: 670, zoom: 2.85, rotX: 0, rotY: 0, rotZ: 0, persp: 2800 },
          // Triumphant pull-back across the full living Main Table (Plan the pilot In progress + Prepare launch Build Lead!)
          { frame: V4_BEATS.devicesStart + 4, cx: 800, cy: 485, zoom: 2.26, rotX: 0, rotY: 0, rotZ: 0, persp: 2800 },
        ]}
      >
        {/* Sequential clean curtain reveal for Group 2 ("Prepare launch") as proposal builds down the table */}
        {frame < V4_BEATS.group2Focus + 10 && (
          <div
            style={{
              position: 'absolute',
              left: 292,
              right: 24,
              top: 530,
              height: 360,
              backgroundColor: EFLOW_TOKENS.surface,
              opacity: 1 - prog4(frame, V4_BEATS.tableSweep + 14, V4_BEATS.tableSweep + 48, EASE_V4.appleOut),
              pointerEvents: 'none',
            }}
          />
        )}

        {/* Subtle Cobalt Confirmation Shimmer directly over the real Owner cell of "Schedule the build" */}
        {confirmGlow > 0.01 && (
          <div
            style={{
              position: 'absolute',
              left: 718,
              top: 632,
              width: 170,
              height: 46,
              borderRadius: 8,
              border: `2.5px solid ${EFLOW_TOKENS.cobalt}`,
              backgroundColor: 'rgba(0, 115, 234, 0.10)',
              opacity: confirmGlow,
              pointerEvents: 'none',
            }}
          />
        )}
      </PageCam4K>

      {/* Soft Architectural Scrim + REAL Captured Recommend Staff Dialog (f745 -> f810) */}
      {staffVis > 0.01 && (
        <AbsoluteFill
          style={{
            backgroundColor: `rgba(10, 16, 40, ${(0.24 * staffVis).toFixed(3)})`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 20,
          }}
        >
          <div
            className="v4-modal-elevation"
            style={{
              width: 2320,
              borderRadius: 36,
              overflow: 'hidden',
              border: `2px solid ${EFLOW_TOKENS.border}`,
              backgroundColor: '#FFFFFF',
              position: 'relative',
              opacity: staffVis,
              transform: `translate3d(0, ${lerp4(90, 0, staffIn) + lerp4(0, -50, staffOut)}px, 0) scale(${(
                lerp4(0.93, 1.0, staffIn) * lerp4(1.0, 0.96, staffOut)
              ).toFixed(4)})`,
            }}
          >
            <Img
              src={staticFile('v4/ui/staffing-dialog-real.png')}
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />

            {/* Crisp Tactile Highlight & Press Feedback over the real "Confirm owner" button */}
            {confirmHighlight > 0.01 && (
              <div
                style={{
                  position: 'absolute',
                  right: 60,
                  bottom: 30,
                  width: 328,
                  height: 98,
                  borderRadius: 20,
                  border: `5px solid ${EFLOW_TOKENS.cobaltBright}`,
                  boxShadow: `0 0 0 ${lerp4(0, 14, confirmHighlight).toFixed(1)}px rgba(0, 115, 234, ${(
                    0.22 * confirmHighlight
                  ).toFixed(3)})`,
                  transform: `scale(${(1 - confirmPress * 0.05).toFixed(4)})`,
                  opacity: confirmHighlight,
                  pointerEvents: 'none',
                }}
              />
            )}
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  ACT V (15.07–17.97s): "Your work. Wherever you go."                       */
/*  Photorealistic Plinth Mockups (MacBook Pro + iPhone 18 Pro)               */
/* -------------------------------------------------------------------------- */

export const Act5ConnectedDevices: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < V4_BEATS.devicesStart - 12 || frame > V4_BEATS.finaleStart + 26) return null;

  const enterT = prog4(frame, V4_BEATS.devicesStart - 8, V4_BEATS.devicesStart + 18, EASE_V4.appleOut);
  const pullbackT = prog4(frame, V4_BEATS.devicesStart, V4_BEATS.devicesLock, EASE_V4.cam);
  const phoneInT = prog4(frame, V4_BEATS.phoneGlide, V4_BEATS.devicesLock + 12, EASE_V4.appleOut);
  const driftT = prog4(frame, V4_BEATS.devicesStart, V4_BEATS.finaleStart + 10, EASE_V4.linear);

  // MacBook starts zoomed toward screen continuity from Act IV, then settles cleanly left-of-center
  const mbScale = lerp4(1.22, 1.0, pullbackT) * lerp4(1.0, 1.02, driftT);
  const mbX = lerp4(0, -455, pullbackT);
  const mbY = lerp4(120, 210, pullbackT);
  const mbRotY = lerp4(0, 7.5, pullbackT);

  // Plinth iPhone 18 Pro glides smoothly into foreground right with authentic studio depth
  const phX = lerp4(1820, 1140, phoneInT);
  const phY = lerp4(880, 250, phoneInT) + Math.sin(driftT * Math.PI) * -14;
  const phScale = lerp4(0.92, 1.0, phoneInT);
  const phRotY = lerp4(-18, -9, phoneInT);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#EFF2F8',
        opacity: enterT,
        overflow: 'hidden',
      }}
    >
      {/* Subtle Studio Architectural Daylight Backdrop (zero harsh horizon line, zero loud gradients) */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(82% 72% at 50% 24%, #FFFFFF 0%, #F4F6FB 56%, #E8EDF6 100%)',
        }}
      />

      {/* Generous Upper Sky Band: "Your work. Wherever you go." (Zero Hardware Overlap) */}
      <div
        style={{
          position: 'absolute',
          top: 122,
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
          zIndex: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 38 }}>
          <OpticalTitle
            words={[
              { text: 'Your', color: EFLOW_TOKENS.text },
              { text: 'work.', color: EFLOW_TOKENS.text },
            ]}
            frame={frame}
            startFrame={V4_BEATS.devicesStart + 4}
            fontSize={132}
            staggerFrames={4}
            durationFrames={26}
          />
          <OpticalTitle
            words={[
              { text: 'Wherever', color: EFLOW_TOKENS.cobalt },
              { text: 'you', color: EFLOW_TOKENS.cobalt },
              { text: 'go.', color: EFLOW_TOKENS.cobalt },
            ]}
            frame={frame}
            startFrame={V4_BEATS.phoneGlide - 2}
            fontSize={132}
            staggerFrames={4}
            durationFrames={26}
          />
        </div>
        <div
          style={{
            fontSize: 38,
            fontWeight: 500,
            color: EFLOW_TOKENS.textSecondary,
            opacity: prog4(frame, V4_BEATS.phoneGlide + 14, V4_BEATS.phoneGlide + 34, EASE_V4.appleOut),
          }}
        >
          Desktop clarity. Native mobile momentum.
        </div>
      </div>

      {/* Studio 3D Hardware Stage (Plinth Mockups Transparent High-Res PNGs) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          perspective: '4200px',
        }}
      >
        {/* Photorealistic Plinth MacBook Pro (Silver, Front, 3136x2091) */}
        <div
          style={{
            position: 'absolute',
            width: 2420,
            transform: `translate3d(${mbX.toFixed(1)}px, ${mbY.toFixed(1)}px, 0) scale(${mbScale.toFixed(
              4,
            )}) rotateY(${mbRotY.toFixed(2)}deg)`,
            filter: 'drop-shadow(0 54px 86px rgba(10, 16, 40, 0.16))',
          }}
        >
          <Img
            src={staticFile('v4/devices/plinth-macbook.png')}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>

        {/* Photorealistic Plinth iPhone 18 Pro (Black Titanium, Portrait, 2091x3136) */}
        <div
          style={{
            position: 'absolute',
            width: 960,
            transform: `translate3d(${phX.toFixed(1)}px, ${phY.toFixed(1)}px, 120px) scale(${phScale.toFixed(
              4,
            )}) rotateY(${phRotY.toFixed(2)}deg)`,
            opacity: prog4(frame, V4_BEATS.phoneGlide - 2, V4_BEATS.phoneGlide + 14, EASE_V4.linear),
            filter: 'drop-shadow(0 64px 96px rgba(10, 16, 40, 0.22))',
          }}
        >
          <Img
            src={staticFile('v4/devices/plinth-iphone.png')}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  ACT VI (17.97–20.00s): Brand Finale — Confident Midnight Navy Bookend     */
/* -------------------------------------------------------------------------- */

export const Act6BrandFinale: React.FC<{ frame: number; includePlatformLine?: boolean }> = ({
  frame,
  includePlatformLine = true,
}) => {
  if (frame < V4_BEATS.finaleStart - 4) return null;

  // Dramatic circular match-cut portal expanding into Midnight Navy (bookending Frame 0!)
  const portalT = prog4(frame, V4_BEATS.finaleStart, V4_BEATS.finaleStart + 28, EASE_V4.morph);
  const radius = lerp4(0, Math.hypot(V4_WIDTH, V4_HEIGHT) * 0.56, portalT);
  const circleClip = `circle(${radius.toFixed(1)}px at 50% 50%)`;

  const logoT = prog4(frame, V4_BEATS.finaleStart + 10, V4_BEATS.finaleStart + 46, EASE_V4.appleOut);
  const ruleT = prog4(frame, V4_BEATS.taglineHit - 14, V4_BEATS.taglineHit + 10, EASE_V4.appleOut);
  const platformT = prog4(frame, V4_BEATS.platformResolve - 14, V4_BEATS.platformResolve + 18, EASE_V4.appleOut);
  const breatheT = prog4(frame, V4_BEATS.finaleStart, V4_BEATS.end, EASE_V4.linear);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: EFLOW_TOKENS.midnight,
        clipPath: circleClip,
        WebkitClipPath: circleClip,
        overflow: 'hidden',
      }}
    >
      {/* Subtle Architectural Midnight Atmosphere (restrained, zero neon/glow) */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(58% 54% at 50% 46%, #13204C 0%, #0A1028 62%, #060918 100%)',
          transform: `scale(${lerp4(0.96, 1.03, breatheT).toFixed(4)})`,
        }}
      />

      {/* Monumental Center Brand Lockup */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${lerp4(0.985, 1.01, breatheT).toFixed(4)})`,
        }}
      >
        {/* Official eFlow Light Wordmark (exact paths preserved from public/brand/eflow-light.svg) */}
        <div style={{ overflow: 'hidden', padding: '24px 16px' }}>
          <div
            style={{
              transform: `translate3d(0, ${lerp4(120, 0, logoT).toFixed(1)}px, 0) scale(${lerp4(
                0.94,
                1.0,
                logoT,
              ).toFixed(4)})`,
              opacity: Math.min(1, logoT * 2),
              filter: logoT < 0.72 ? `blur(${lerp4(16, 0, logoT / 0.72).toFixed(1)}px)` : undefined,
            }}
          >
            <Img
              src={staticFile('brand/eflow-light.svg')}
              style={{
                height: 224,
                width: 'auto',
                display: 'block',
              }}
            />
          </div>
        </div>

        {/* Crisp Architectural Hairline Divider */}
        <div
          style={{
            marginTop: 64,
            marginBottom: 56,
            height: 3,
            width: 150,
            borderRadius: 99,
            backgroundColor: 'rgba(148, 186, 255, 0.34)',
            transform: `scaleX(${ruleT.toFixed(4)})`,
          }}
        />

        {/* "Make everything flow." landing right on f1131 STRONG CHORD */}
        <OpticalTitle
          words={[
            { text: 'Make', color: '#FFFFFF' },
            { text: 'everything', color: '#FFFFFF' },
            { text: 'flow.', color: EFLOW_TOKENS.cobaltBright },
          ]}
          frame={frame}
          startFrame={V4_BEATS.taglineHit - 4}
          mode="masked-words"
          fontSize={122}
          baseWeight={600}
          staggerFrames={4}
          durationFrames={30}
        />

        {/* Readable Platform Line (Internal concept copy until per-platform release evidence is verified) */}
        {includePlatformLine && (
          <div
            style={{
              position: 'absolute',
              bottom: 162,
              fontSize: 42,
              fontWeight: 600,
              letterSpacing: '0.18em',
              color: '#C8DAFF',
              opacity: platformT,
              transform: `translate3d(0, ${lerp4(28, 0, platformT).toFixed(1)}px, 0)`,
            }}
          >
            Web &nbsp;·&nbsp; Android &nbsp;·&nbsp; iOS
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
