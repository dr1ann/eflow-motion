import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BR, CR, GRIDR } from '../v30sRefined/timeline';
import { REFINED_STAFF } from '../v30sRefined/data';
import { EASE_V4, PageCam4K, lerp4, prog4, quadBezier4 } from '../v4/PageCam4K';
import {
  KineticHeading,
  RefinedCursor,
  VibeAvatarGroup,
  VibePortrait,
  VibeStatusCell,
} from '../v30sRefined/uiPrimitives';
import { AtmosphericStage, FlowRibbonLoopBridge } from './AtmosphericStage';

/* -------------------------------------------------------------------------- */
/*  SCENE 1 (00:00.0–00:03.5, f0–f209): "What if complexity... became clarity?"*/
/*  ZERO ISOLATED CIRCLES! Continuous horizontal flow ribbons enter directly  */
/*  from Scene 9 -> carry stratified kinetic "What if complexity..." ->       */
/*  converge magnetically into one clarity horizon + atmospheric daylight wipe*/
/* -------------------------------------------------------------------------- */

export const Scene1IntroFinal: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame > BR.s2Start + 22) return null;

  // Continuous C-infinity loop bridge completing from Scene 9 (k = 58 + frame)
  const bridgeK = 58 + frame;

  const complexInT = prog4(frame, 10, 44, EASE_V4.appleOut);
  const camPushT = prog4(frame, 0, BR.s1ClaritySnap + 12, EASE_V4.linear);
  const convergeT = prog4(frame, BR.s1ClaritySnap - 20, BR.s1ClaritySnap + 2, EASE_V4.morph);

  // Diagonal architectural daylight wipe synced to f98 piano accent
  const wipeT = prog4(frame, BR.s1ClaritySnap, BR.s1ClaritySnap + 28, EASE_V4.morph);
  const wipeEdge = lerp4(-18, 122, wipeT);
  const clarityClip = `polygon(${Math.max(0, wipeEdge - 14).toFixed(2)}% 0%, ${Math.min(
    100,
    wipeEdge,
  ).toFixed(2)}% 100%, 0% 100%, 0% 0%)`;

  const clarityCamT = prog4(frame, BR.s1ClaritySnap, BR.s2Start, EASE_V4.cam);
  const ruleT = prog4(frame, BR.s1ClaritySettle - 10, BR.s1ClaritySettle + 18, EASE_V4.appleOut);
  const exitToS2 = prog4(frame, BR.s2Start - 16, BR.s2Start + 14, EASE_V4.morph);

  // Complexity strata scatter -> magnetic snap into alignment on f98
  const scatter = 1 - convergeT;
  const complexTracking = lerp4(0.095, -0.028, convergeT * 0.65 + complexInT * 0.35);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#091026',
        opacity: 1 - exitToS2,
        overflow: 'hidden',
        perspective: '2600px',
      }}
    >
      <AtmosphericStage variant="midnight" />

      {/* Continuous Circle-Free Horizontal Flow Ribbons from Scene 9 -> become Complexity Alignment Rails */}
      <FlowRibbonLoopBridge k={bridgeK} converge={convergeT} fadeOut={1 - wipeT} />

      {/* Layer A: Expressive Spatial Complexity Chamber */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${lerp4(0.93, 1.05, camPushT).toFixed(4)}) rotateY(${lerp4(
            -8.0,
            -1.5,
            camPushT,
          ).toFixed(2)}deg) rotateX(${lerp4(2.4, 0, camPushT).toFixed(2)}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 28,
            opacity: complexInT * (1 - wipeT),
          }}
        >
          <div
            style={{
              overflow: 'hidden',
              padding: '0 28px 14px',
              transform: `translate3d(${(-210 * scatter).toFixed(1)}px, ${(-28 * scatter).toFixed(1)}px, 45px)`,
            }}
          >
            <div
              style={{
                fontSize: 168,
                fontWeight: 600,
                color: 'rgba(255, 255, 255, 0.94)',
                letterSpacing: `${lerp4(0.06, -0.03, complexInT).toFixed(4)}em`,
                lineHeight: 1.0,
                transform: `translate3d(0, ${lerp4(165, 0, complexInT).toFixed(1)}px, 0)`,
              }}
            >
              What if
            </div>
          </div>

          <div
            style={{
              overflow: 'hidden',
              padding: '0 36px 24px',
              transform: `translate3d(${(180 * scatter).toFixed(1)}px, ${(24 * scatter).toFixed(1)}px, 95px)`,
            }}
          >
            <div
              style={{
                fontSize: 242,
                fontWeight: 700,
                color: CR.cobaltBright,
                letterSpacing: `${complexTracking.toFixed(4)}em`,
                lineHeight: 1.0,
                transform: `translate3d(0, ${lerp4(230, 0, complexInT).toFixed(1)}px, 0)`,
              }}
            >
              complexity...
            </div>
          </div>
        </div>
      </div>

      {/* Layer B: Atmospheric Daylight Clarity Reveal */}
      {frame >= BR.s1ClaritySnap - 2 && (
        <AbsoluteFill
          style={{
            clipPath: clarityClip,
            WebkitClipPath: clarityClip,
            perspective: '2800px',
          }}
        >
          <AtmosphericStage variant="clarity" />

          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `translate3d(${lerp4(56, -24, clarityCamT).toFixed(1)}px, 0, 0) scale(${lerp4(
                0.96,
                1.03,
                clarityCamT,
              ).toFixed(4)}) rotateY(${lerp4(-5.0, 0, clarityCamT).toFixed(2)}deg)`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 58 }}>
              <KineticHeading
                words={[{ text: 'became', color: CR.text }]}
                frame={frame}
                startFrame={BR.s1ClaritySnap + 4}
                fontSize={238}
                trackStart={0.055}
                trackEnd={-0.04}
                duration={28}
              />
              <div style={{ position: 'relative', display: 'inline-block' }}>
                <KineticHeading
                  words={[{ text: 'clarity?', color: CR.cobalt }]}
                  frame={frame}
                  startFrame={BR.s1ClaritySnap + 10}
                  fontSize={238}
                  trackStart={0.07}
                  trackEnd={-0.04}
                  duration={28}
                />
                <div
                  style={{
                    position: 'absolute',
                    left: 6,
                    right: 26,
                    bottom: -24,
                    height: 11,
                    borderRadius: 99,
                    background: `linear-gradient(90deg, ${CR.navy} 0%, ${CR.cobalt} 100%)`,
                    transformOrigin: 'left center',
                    transform: `scaleX(${ruleT.toFixed(4)})`,
                  }}
                />
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  SCENE 2 (00:03.5–00:06.0, f210–f359): "Every plan." — MANDATORY V4 SHOT!  */
/*  Restores the exact 3-second oblique 3D PageCam4K Vibe table composition   */
/*  (diagonal perspective, cinematic camera tracking, controlled top DOF edge */
/*  blur, soft atmospheric lighting, Ormoc MSME Trade Fair, NO sidebar!)      */
/* -------------------------------------------------------------------------- */

export const Scene2EveryPlanObliqueFinal: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < BR.s2Start - 14 || frame > BR.s3Start + 20) return null;

  const enterT = prog4(frame, BR.s2Start - 8, BR.s2Start + 18, EASE_V4.appleOut);
  const exitT = prog4(frame, BR.s3Start - 16, BR.s3Start + 14, EASE_V4.morph);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#EDF2FB',
        opacity: enterT * (1 - exitT),
        overflow: 'hidden',
      }}
    >
      {/* Full-Bleed Oblique 3D PageCam4K on Authentic 3200x2000 Ormoc MSME Trade Fair Vibe Table */}
      <PageCam4K
        src="v30s/screens/ormoc-main-table-vibe.png"
        pageW={1600}
        pageH={1000}
        frame={frame}
        background="#EDF2FB"
        dof={{ band: 'top', heightPx: 620, strength: 10 }}
        keys={[
          { frame: BR.s2Start - 8, cx: 690, cy: 465, zoom: 2.52, rotX: 19, rotY: -15, rotZ: -2.4, persp: 2400 },
          { frame: BR.s2ChordSettle, cx: 810, cy: 525, zoom: 2.72, rotX: 15.5, rotY: -11.5, rotZ: -1.7, persp: 2400 },
          { frame: BR.s3Start + 6, cx: 900, cy: 565, zoom: 2.86, rotX: 13.5, rotY: -9.5, rotZ: -1.2, persp: 2400 },
        ]}
      />

      {/* Soft Upper-Right Atmospheric Studio Light Veil */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(64% 48% at 88% 12%, rgba(255, 255, 255, 0.34) 0%, rgba(255, 255, 255, 0) 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Seamless Lower-Left Atmospheric Scrim holding the Hero Headline (exact V4 visual language!) */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(60% 56% at 14% 92%, rgba(244, 247, 253, 0.99) 0%, rgba(244, 247, 253, 0.92) 44%, rgba(244, 247, 253, 0) 78%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'absolute',
          left: 170,
          bottom: 160,
          transform: `translate3d(0, ${lerp4(0, -40, exitT).toFixed(1)}px, 0)`,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 22,
            marginBottom: 24,
            opacity: prog4(frame, BR.s2Start + 4, BR.s2Start + 24, EASE_V4.appleOut),
          }}
        >
          <span style={{ width: 64, height: 8, borderRadius: 99, backgroundColor: CR.groupBlue }} />
          <span
            style={{
              fontSize: 34,
              fontWeight: 700,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: CR.textSec,
            }}
          >
            Ormoc MSME Trade Fair
          </span>
        </div>
        <KineticHeading
          words={[
            { text: 'Every', color: CR.text },
            { text: 'plan.', color: CR.cobalt },
          ]}
          frame={frame}
          startFrame={BR.s2Start}
          fontSize={224}
          align="left"
          stagger={4}
          duration={26}
        />
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  SCENE 3 (00:06.0–00:09.0, f360–f539): "Every task."                       */
/*  Soft Officely Blue Atmosphere · Centered Composition · Purposeful Live    */
/*  Expansion, Staggered Avatar Groups & Rolling Native Vibe Status Cells     */
/* -------------------------------------------------------------------------- */

export const Scene3EveryTaskFinal: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < BR.s3Start - 16 || frame > BR.s4Start + 20) return null;

  const enterT = prog4(frame, BR.s3Start - 8, BR.s3Start + 24, EASE_V4.appleOut);
  const parentAvT = prog4(frame, BR.s3Start + 14, BR.s3Start + 38, EASE_V4.appleOut);
  const subOpenT = prog4(frame, BR.s3Start + 36, BR.s3Start + 72, EASE_V4.appleOut);
  const subAvT = prog4(frame, BR.s3Start + 52, BR.s3Start + 76, EASE_V4.appleOut);

  // Purposeful live status progression: To Do -> In Progress (f432) -> Completed (f477) with crisp vertical roll!
  const step1T = prog4(frame, 424, 442, EASE_V4.snapOut);
  const step2T = prog4(frame, BR.s3StatusShift, BR.s3StatusShift + 20, EASE_V4.snapOut);
  const exitT = prog4(frame, BR.s4Start - 16, BR.s4Start + 14, EASE_V4.morph);

  // Subtle 3D entry push -> straighten cleanly for TV readability
  const straightenT = prog4(frame, BR.s3Start, BR.s3SubtaskOpen + 40, EASE_V4.cam);
  const camYaw = lerp4(8.0, 0, straightenT);
  const camPitch = lerp4(3.8, 0, straightenT);
  const camScale = lerp4(0.94, 1.0, straightenT);

  const subStatus: 'To Do' | 'In Progress' | 'Completed' =
    frame >= BR.s3StatusShift ? 'Completed' : frame >= 424 ? 'In Progress' : 'To Do';
  const statusPop =
    frame >= BR.s3StatusShift
      ? lerp4(0.9, 1.0, step2T)
      : frame >= 424
        ? lerp4(0.92, 1.0, step1T)
        : 1;

  return (
    <AbsoluteFill
      style={{
        opacity: enterT * (1 - exitT),
        overflow: 'hidden',
        perspective: '2800px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <AtmosphericStage variant="cobalt-wash" />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: GRIDR.contentW,
          display: 'flex',
          flexDirection: 'column',
          gap: 78,
          transform: `translate3d(0, ${(lerp4(72, 0, enterT) + lerp4(0, -72, exitT)).toFixed(
            1,
          )}px, 0) scale(${camScale.toFixed(4)}) rotateY(${camYaw.toFixed(2)}deg) rotateX(${camPitch.toFixed(2)}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        <KineticHeading
          words={[
            { text: 'Every', color: CR.text },
            { text: 'task.', color: CR.cobalt },
          ]}
          frame={frame}
          startFrame={BR.s3Start}
          fontSize={196}
          align="left"
          stagger={4}
          duration={26}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22, paddingLeft: 10 }}>
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke={CR.groupBlue} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 9 6 6 6-6" />
            </svg>
            <span style={{ fontSize: 66, fontWeight: 700, color: CR.groupBlue, letterSpacing: '-0.02em' }}>
              Event Planning
            </span>
          </div>

          <div
            className="v30-elev-hero"
            style={{
              backgroundColor: CR.surface,
              borderRadius: 26,
              border: `2.5px solid ${CR.border}`,
              borderLeft: `18px solid ${CR.groupBlue}`,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 780px 440px',
                alignItems: 'center',
                padding: '32px 64px',
                backgroundColor: '#F8FAFE',
                borderBottom: `2.5px solid ${CR.border}`,
                fontSize: 44,
                fontWeight: 600,
                color: CR.textSec,
              }}
            >
              <div>Task</div>
              <div style={{ textAlign: 'center' }}>People</div>
              <div style={{ textAlign: 'center' }}>Status</div>
            </div>

            {/* Parent Task Row with Purposeful Animated Avatar Stack */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 780px 440px',
                alignItems: 'center',
                padding: '54px 64px',
                borderBottom: `2.5px solid ${CR.borderSoft}`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 12,
                    backgroundColor: CR.subtle,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: `rotate(${lerp4(0, 90, subOpenT).toFixed(1)}deg)`,
                  }}
                >
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={CR.textSec} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </div>
                <span style={{ fontSize: 66, fontWeight: 700, color: CR.text, letterSpacing: '-0.02em' }}>
                  Finalize event requirements
                </span>
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  opacity: parentAvT,
                  transform: `translate3d(${lerp4(-32, 0, parentAvT).toFixed(1)}px, 0, 0) scale(${lerp4(
                    0.92,
                    1.0,
                    parentAvT,
                  ).toFixed(3)})`,
                }}
              >
                <VibeAvatarGroup
                  members={['maria', 'daniel', 'elena']}
                  size={86}
                  overlap={24}
                  showLeadName
                  fontSize={46}
                  roleSuffix
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <VibeStatusCell status="In Progress" height={86} fontSize={44} width={330} />
              </div>
            </div>

            {/* Animated Expanding Nested Subtask Row */}
            <div
              style={{
                maxHeight: `${lerp4(0, 390, subOpenT).toFixed(1)}px`,
                opacity: subOpenT,
                overflow: 'hidden',
                backgroundColor: CR.subtle,
                padding: subOpenT > 0.05 ? '42px 64px 48px 132px' : 0,
              }}
            >
              <div
                style={{
                  backgroundColor: CR.surface,
                  borderRadius: 18,
                  border: `2px solid ${CR.border}`,
                  borderLeft: `12px solid ${CR.groupBlue}`,
                  overflow: 'hidden',
                  transform: `translate3d(0, ${lerp4(-28, 0, subOpenT).toFixed(1)}px, 0)`,
                }}
              >
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 720px 410px',
                    alignItems: 'center',
                    padding: '22px 48px',
                    backgroundColor: '#FAFBFD',
                    borderBottom: `2px solid ${CR.borderSoft}`,
                    fontSize: 38,
                    fontWeight: 600,
                    color: CR.textMuted,
                  }}
                >
                  <div>Subtask</div>
                  <div style={{ textAlign: 'center' }}>People</div>
                  <div style={{ textAlign: 'center' }}>Status</div>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 720px 410px',
                    alignItems: 'center',
                    padding: '40px 48px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
                    <span style={{ fontSize: 54, color: CR.groupBlue, fontWeight: 700 }}>↳</span>
                    <span style={{ fontSize: 58, fontWeight: 600, color: CR.text }}>
                      Prepare venue checklist
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      opacity: subAvT,
                      transform: `translate3d(${lerp4(-26, 0, subAvT).toFixed(1)}px, 0, 0)`,
                    }}
                  >
                    <VibeAvatarGroup
                      members={['maria', 'marco']}
                      size={74}
                      overlap={20}
                      showLeadName
                      fontSize={44}
                    />
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      transform: `scale(${statusPop.toFixed(3)})`,
                    }}
                  >
                    <VibeStatusCell status={subStatus} height={78} fontSize={42} width={300} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  SCENE 4 (00:09.0–00:12.0, f540–f719): "Every decision."                   */
/*  Refined Warm-Slate Atmosphere · Elevated Curved Avatar Arc with Spring    */
/*  Takeoff & Altitude Shadow · Zero Duplicate Avatars · Precision Landing    */
/* -------------------------------------------------------------------------- */

export const Scene4EveryDecisionFinal: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < BR.s4Start - 16 || frame > BR.s5Start + 20) return null;

  const enterT = prog4(frame, BR.s4Start - 8, BR.s4Start + 24, EASE_V4.appleOut);
  const cardsT = prog4(frame, BR.s4CardsIn - 12, BR.s4CardsIn + 22, EASE_V4.appleOut);
  const selected = frame >= BR.s4SelectMaria;
  const selectPop = prog4(frame, BR.s4SelectMaria, BR.s4SelectMaria + 16, EASE_V4.snapOut);
  const assigned = frame >= BR.s4AssignClick;

  const curToCardT = prog4(frame, BR.s4CardsIn + 8, BR.s4SelectMaria - 4, EASE_V4.cam);
  const curToBtnT = prog4(frame, BR.s4SelectMaria + 8, BR.s4AssignClick - 4, EASE_V4.cam);
  const curFadeOut = 1 - prog4(frame, BR.s4AssignClick + 10, BR.s4AssignClick + 24, EASE_V4.linear);

  const [c1x, c1y] = quadBezier4([2480, 1180], [1820, 920], [1260, 880], curToCardT);
  const [c2x, c2y] = quadBezier4([1260, 880], [2360, 1120], [3324, 1472], curToBtnT);
  const curX = frame < BR.s4SelectMaria + 8 ? c1x : c2x;
  const curY = frame < BR.s4SelectMaria + 8 ? c1y : c2y;

  const clickPress =
    (prog4(frame, BR.s4SelectMaria - 4, BR.s4SelectMaria, EASE_V4.snapOut) -
      prog4(frame, BR.s4SelectMaria, BR.s4SelectMaria + 7, EASE_V4.appleOut)) +
    (prog4(frame, BR.s4AssignClick - 4, BR.s4AssignClick, EASE_V4.snapOut) -
      prog4(frame, BR.s4AssignClick, BR.s4AssignClick + 7, EASE_V4.appleOut));

  // Elevated natural curved flight with gentle spring lift at mid-arc and exact landing center!
  const flyT = prog4(frame, BR.s4AvatarFlight, BR.s4AvatarFlight + 36, EASE_V4.cam);
  const [avX, avY] = quadBezier4([296, 720], [1420, 1020], [2274, 1428], flyT);
  const arcLift = Math.sin(flyT * Math.PI); // peaks cleanly at 0.5
  const avSize = lerp4(168, 88, flyT) * (1 + arcLift * 0.08);
  const avShadowY = 12 + arcLift * 36;
  const avShadowBlur = 18 + arcLift * 44;
  const avatarInFlight = frame >= BR.s4AvatarFlight && flyT < 0.99;
  const avatarLanded = flyT >= 0.99;
  const avatarVacated = frame >= BR.s4AvatarFlight;
  const landGlowT = prog4(frame, BR.s4AvatarFlight + 34, BR.s4AvatarFlight + 50, EASE_V4.appleOut);

  // Smooth camera tracking following Maria's portrait arc down-right
  const trackT = prog4(frame, BR.s4AvatarFlight - 4, BR.s4AvatarFlight + 42, EASE_V4.cam);
  const camX = lerp4(0, -110, trackT);
  const camY = lerp4(0, -72, trackT);
  const camScale = lerp4(1.0, 1.05, trackT);
  const camYaw = lerp4(1.5, -3.2, trackT);

  const exitT = prog4(frame, BR.s5Start - 16, BR.s5Start + 14, EASE_V4.morph);
  const candidates = [REFINED_STAFF.maria, REFINED_STAFF.daniel];

  return (
    <AbsoluteFill
      style={{
        opacity: enterT * (1 - exitT),
        overflow: 'hidden',
        perspective: '2800px',
      }}
    >
      <AtmosphericStage variant="warm-slate" />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate3d(${camX.toFixed(1)}px, ${(camY + lerp4(60, 0, enterT) + lerp4(0, -64, exitT)).toFixed(
            1,
          )}px, 0) scale(${camScale.toFixed(4)}) rotateY(${camYaw.toFixed(2)}deg)`,
          transformOrigin: '60% 58%',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: GRIDR.marginX,
            width: GRIDR.contentW,
            top: 320,
            display: 'flex',
            flexDirection: 'column',
            gap: 104,
          }}
        >
          <div style={{ height: 220, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <KineticHeading
              words={[
                { text: 'Every', color: CR.text },
                { text: 'decision.', color: CR.navy },
              ]}
              frame={frame}
              startFrame={BR.s4Start}
              fontSize={192}
              align="left"
              stagger={4}
              duration={26}
            />
            <div style={{ fontSize: 48, fontWeight: 600, color: CR.textSec, marginBottom: 18 }}>
              Recommended lead · Coordinate exhibitor booths
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 76 }}>
            {candidates.map((person, idx) => {
              const isSelected = idx === 0 && selected;
              const cIn = prog4(frame, BR.s4CardsIn - 10 + idx * 8, BR.s4CardsIn + 20 + idx * 8, EASE_V4.appleOut);
              const showPortraitInCard = !(idx === 0 && avatarVacated);
              return (
                <div
                  key={person.id}
                  className="v30-elev-hero"
                  style={{
                    height: 600,
                    boxSizing: 'border-box',
                    backgroundColor: isSelected ? CR.selectedCard : CR.surface,
                    borderRadius: 34,
                    border: `${isSelected ? 4.5 : 2.5}px solid ${isSelected ? CR.cobalt : CR.border}`,
                    padding: '76px 76px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    opacity: cIn * (idx === 1 && selected ? 0.54 : idx === 0 && avatarVacated ? 0.88 : 1),
                    transform: `translate3d(0, ${lerp4(56, 0, cIn).toFixed(1)}px, 0) scale(${
                      isSelected && !avatarVacated ? lerp4(1.0, 1.015, selectPop).toFixed(4) : '1'
                    })`,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 42 }}>
                    {showPortraitInCard ? (
                      <VibePortrait
                        memberId={person.id}
                        size={168}
                        ringColor={isSelected ? CR.cobalt : '#FFFFFF'}
                        ringWidth={5}
                      />
                    ) : (
                      <div
                        style={{
                          width: 168,
                          height: 168,
                          borderRadius: 999,
                          border: `3.5px dashed rgba(0, 115, 234, 0.36)`,
                          backgroundColor: 'rgba(0, 115, 234, 0.06)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: CR.cobalt,
                          fontSize: 42,
                          fontWeight: 700,
                          flexShrink: 0,
                        }}
                      >
                        →
                      </div>
                    )}
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 66, fontWeight: 700, color: CR.text, letterSpacing: '-0.02em' }}>
                        {person.name}
                      </div>
                      <div style={{ fontSize: 48, fontWeight: 600, color: isSelected ? CR.navy : CR.textSec, marginTop: 8 }}>
                        {person.role}
                      </div>
                    </div>
                    <div
                      style={{
                        width: 58,
                        height: 58,
                        borderRadius: 999,
                        border: `4.5px solid ${isSelected ? CR.cobalt : '#B8C5DF'}`,
                        backgroundColor: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {isSelected && (
                        <div style={{ width: 30, height: 30, borderRadius: 999, backgroundColor: CR.cobalt }} />
                      )}
                    </div>
                  </div>

                  <div
                    style={{
                      fontSize: 52,
                      lineHeight: 1.4,
                      color: CR.text,
                      fontWeight: 500,
                      paddingTop: 36,
                      borderTop: `2px solid ${isSelected ? 'rgba(0, 115, 234, 0.22)' : CR.borderSoft}`,
                    }}
                  >
                    {person.reason}
                  </div>
                </div>
              );
            })}
          </div>

          <div
            className="v30-elev-soft"
            style={{
              height: 248,
              boxSizing: 'border-box',
              backgroundColor: CR.surface,
              borderRadius: 28,
              border: `2.5px solid ${CR.border}`,
              borderLeft: `16px solid ${CR.groupViolet}`,
              padding: '0 64px',
              display: 'grid',
              gridTemplateColumns: '1fr 820px 460px',
              alignItems: 'center',
              gap: 48,
              opacity: cardsT,
            }}
          >
            <div style={{ fontSize: 58, fontWeight: 700, color: CR.text }}>
              Coordinate exhibitor booths
            </div>

            <div
              style={{
                boxSizing: 'border-box',
                width: 820,
                height: 140,
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                backgroundColor: avatarLanded ? '#EFF6FF' : CR.subtle,
                border: `2.5px ${avatarLanded ? 'solid' : 'dashed'} ${avatarLanded ? CR.cobalt : '#BAC6DF'}`,
                borderRadius: 18,
                padding: '0 40px',
                boxShadow: avatarLanded ? `0 0 0 ${lerp4(10, 0, landGlowT).toFixed(1)}px rgba(0,115,234,0.12)` : 'none',
              }}
            >
              {avatarLanded ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                  <VibePortrait memberId="maria" size={88} ringColor={CR.cobalt} ringWidth={4} />
                  <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
                    <span style={{ fontSize: 48, fontWeight: 700, color: CR.text }}>Maria Santos</span>
                    <span style={{ fontSize: 34, fontWeight: 600, color: CR.cobalt }}>Task lead</span>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
                  <div
                    style={{
                      width: 88,
                      height: 88,
                      borderRadius: 999,
                      border: '3px dashed #9EB0CF',
                      backgroundColor: '#FFFFFF',
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ fontSize: 44, fontWeight: 600, color: CR.textMuted }}>
                    Select task lead
                  </span>
                </div>
              )}
            </div>

            <div
              style={{
                boxSizing: 'border-box',
                width: 460,
                height: 120,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: assigned ? CR.selected : selected ? CR.navy : '#CBD5E1',
                color: assigned ? CR.navy : '#FFFFFF',
                border: assigned ? `2.5px solid ${CR.cobalt}` : 'none',
                fontSize: 46,
                fontWeight: 700,
                borderRadius: 16,
                transform: `scale(${(1 - clickPress * 0.045).toFixed(4)})`,
                whiteSpace: 'nowrap',
              }}
            >
              {assigned ? 'Lead assigned' : 'Assign lead'}
            </div>
          </div>
        </div>

        {/* Single Moving Portrait Avatar with Realistic Altitude Shadow */}
        {avatarInFlight && (
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              transform: `translate3d(${avX.toFixed(1)}px, ${avY.toFixed(1)}px, 0)`,
              zIndex: 70,
              filter: `drop-shadow(0 ${avShadowY.toFixed(1)}px ${avShadowBlur.toFixed(1)}px rgba(10, 16, 40, 0.28))`,
            }}
          >
            <VibePortrait memberId="maria" size={Math.round(avSize)} ringColor={CR.cobalt} ringWidth={5} />
          </div>
        )}

        <RefinedCursor
          x={curX}
          y={curY}
          pressing={Math.max(0, clickPress)}
          opacity={prog4(frame, BR.s4CardsIn + 4, BR.s4CardsIn + 14, EASE_V4.linear) * curFadeOut}
        />
      </div>
    </AbsoluteFill>
  );
};
