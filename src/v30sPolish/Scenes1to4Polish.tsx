import React from 'react';
import { AbsoluteFill } from 'remotion';
import { CR, GRIDR } from '../v30sRefined/timeline';
import { REFINED_STAFF } from '../v30sRefined/data';
import { EASE_V4, PageCam4K, lerp4, prog4, quadBezier4 } from '../v4/PageCam4K';
import {
  KineticHeading,
  RefinedCursor,
  VibeAvatarGroup,
  VibePortrait,
  VibeStatusCell,
} from '../v30sRefined/uiPrimitives';
import { AtmosphericStage } from '../v30sFinal/AtmosphericStage';
import { OfficialEFlowCirclePortal } from '../v30sMaster/BrandCircleLoop';
import { BP } from './timelinePolish';

function lerpColor(hexA: string, hexB: string, t: number): string {
  const c = Math.max(0, Math.min(1, t));
  const a = parseInt(hexA.slice(1), 16);
  const b = parseInt(hexB.slice(1), 16);
  const r = Math.round(((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * c);
  const g = Math.round(((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * c);
  const bl = Math.round((a & 255) + ((b & 255) - (a & 255)) * c);
  return `rgb(${r}, ${g}, ${bl})`;
}

/* -------------------------------------------------------------------------- */
/*  SCENE 1 (00:00.0–00:03.6, f0–f215): "What if complexity... became clarity?"*/
/*  - Official eFlow circle portal clears smoothly from Scene 9 (f0–f30)      */
/*  - "What if" stays SPATIALLY STABLE (gentle opacity + subtle tracking)     */
/*  - Smooth dark-to-light ambient cross-dissolve (NO flash, NO rapid slide)  */
/*  - "complexity..." transforms gracefully into "became clarity?" on the     */
/*    same centered visual anchor so both halves read as one sentence         */
/* -------------------------------------------------------------------------- */

export const Scene1IntroPolish: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame > BP.s2Start + 28) return null;

  // Preserved official eFlow circle portal finishing its continuous push from Scene 9 (k = 64..96)
  const circleK = 64 + frame;

  // Spatially stable gentle entrance of "What if" + "complexity..."
  const whatIfIn = prog4(frame, 14, 48, EASE_V4.appleOut);
  const complexIn = prog4(frame, 24, 58, EASE_V4.appleOut);

  // Gradual dark -> light ambient shift (f96 -> f146, 0.83s, zero flash or abrupt jump)
  const lightShiftT = prog4(frame, BP.s1TransformStart, BP.s1TransformEnd, EASE_V4.cam);

  // Smooth typographic transformation on the exact same vertical anchor:
  // "What if" stays 100% spatially stable and gently dissolves out as "became clarity?" takes focus
  const whatIfHoldOut = prog4(frame, BP.s1TransformStart + 8, BP.s1TransformEnd, EASE_V4.cam);
  const complexOutT = prog4(frame, BP.s1TransformStart - 4, BP.s1TransformStart + 26, EASE_V4.cam);
  const clarityInT = prog4(frame, BP.s1TransformStart + 14, BP.s1TransformEnd + 6, EASE_V4.appleOut);
  const ruleT = prog4(frame, BP.s1TransformEnd - 8, BP.s1TransformEnd + 24, EASE_V4.appleOut);

  // Subtle calm micro-breath scale across the entire sentence (NO aggressive camera slide!)
  const breatheScale = lerp4(0.985, 1.015, prog4(frame, 12, BP.s2Start, EASE_V4.linear));
  // Gentle cross-dissolve into Scene 2
  const exitToS2 = prog4(frame, BP.s2Start - 12, BP.s2Start + 16, EASE_V4.cam);

  const whatIfColor = lerpColor('#E8EFFD', '#505C77', lightShiftT);
  const whatIfOpacity = whatIfIn * 0.94 * (1 - whatIfHoldOut);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#091026',
        overflow: 'hidden',
      }}
    >
      {/* Base Dark Midnight Stage */}
      <AtmosphericStage variant="midnight" />

      {/* Gradual Daylight Cross-Dissolve Layer (zero sudden exposure jump, zero flash!) */}
      <AbsoluteFill style={{ opacity: lightShiftT }}>
        <AtmosphericStage variant="clarity" />
      </AbsoluteFill>

      {/* Consistent Visual Anchor for the Complete Sentence */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${(breatheScale * lerp4(1.0, 0.975, exitToS2)).toFixed(4)})`,
          opacity: 1 - exitToS2,
        }}
      >
        {/* Row 1: Spatially Stable "What if" (NO horizontal slide, NO scatter!) */}
        <div
          style={{
            height: 150,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 18,
            opacity: whatIfOpacity,
          }}
        >
          <span
            style={{
              fontSize: 146,
              fontWeight: 500,
              color: whatIfColor,
              letterSpacing: `${lerp4(0.032, -0.018, whatIfIn).toFixed(4)}em`,
              lineHeight: 1.0,
            }}
          >
            What if
          </span>
        </div>

        {/* Row 2: Anchored Slot where "complexity..." smoothly gives way to "became clarity?" */}
        <div
          style={{
            position: 'relative',
            width: 2800,
            height: 290,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Outgoing phrase: "complexity..." gently dissolves + masks upward without rushing */}
          {complexOutT < 0.995 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: complexIn * (1 - complexOutT),
                transform: `translate3d(0, ${lerp4(0, -28, complexOutT).toFixed(1)}px, 0) scale(${lerp4(
                  0.985,
                  1.0,
                  complexIn,
                ).toFixed(4)})`,
                filter: complexOutT > 0.05 ? `blur(${(complexOutT * 6).toFixed(2)}px)` : undefined,
              }}
            >
              <span
                style={{
                  fontSize: 234,
                  fontWeight: 700,
                  color: lerpColor(CR.cobaltBright, '#5E7296', complexOutT),
                  letterSpacing: `${(lerp4(0.035, -0.028, complexIn) + lerp4(0, 0.015, complexOutT)).toFixed(4)}em`,
                  lineHeight: 1.0,
                }}
              >
                complexity...
              </span>
            </div>
          )}

          {/* Incoming phrase: "became clarity?" rises gently into the exact same visual anchor */}
          {clarityInT > 0.005 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 54,
                opacity: clarityInT,
                transform: `translate3d(0, ${lerp4(26, 0, clarityInT).toFixed(1)}px, 0)`,
                filter: clarityInT < 0.92 ? `blur(${((1 - clarityInT) * 5).toFixed(2)}px)` : undefined,
              }}
            >
              <span
                style={{
                  fontSize: 232,
                  fontWeight: 700,
                  color: CR.text,
                  letterSpacing: `${lerp4(0.015, -0.036, clarityInT).toFixed(4)}em`,
                  lineHeight: 1.0,
                }}
              >
                became
              </span>
              <span style={{ position: 'relative', display: 'inline-block' }}>
                <span
                  style={{
                    fontSize: 232,
                    fontWeight: 700,
                    color: CR.cobalt,
                    letterSpacing: `${lerp4(0.025, -0.036, clarityInT).toFixed(4)}em`,
                    lineHeight: 1.0,
                  }}
                >
                  clarity?
                </span>
                <div
                  style={{
                    position: 'absolute',
                    left: 6,
                    right: 24,
                    bottom: -24,
                    height: 10,
                    borderRadius: 99,
                    background: `linear-gradient(90deg, ${CR.navy} 0%, ${CR.cobalt} 100%)`,
                    transformOrigin: 'left center',
                    transform: `scaleX(${ruleT.toFixed(4)})`,
                  }}
                />
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Preserved Official eFlow Logo Circle completing loop from Scene 9 (f0 -> f32) */}
      {frame <= 32 && <OfficialEFlowCirclePortal k={circleK} />}
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  SCENE 2 (00:03.6–00:06.1, f216–f365): Restored "Every plan."              */
/*  - Gentle cross-dissolve entry (NO diagonal wipe!)                         */
/*  - Preserves angled 3D Ormoc MSME Trade Fair Vibe Main Table               */
/*  - Restores "Every plan." cleanly aligned in top-left with crisp contrast  */
/*    over the soft top-edge DOF band without obscuring any task rows!        */
/* -------------------------------------------------------------------------- */

export const Scene2AngledPlanPolish: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < BP.s2Start - 16 || frame > BP.s3Start + 26) return null;

  const enterT = prog4(frame, BP.s2Start - 12, BP.s2Start + 18, EASE_V4.cam);
  const exitT = prog4(frame, BP.s3Start - 10, BP.s3Start + 16, EASE_V4.cam);
  const headInT = prog4(frame, BP.s2Start + 2, BP.s2Start + 32, EASE_V4.appleOut);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#EDF2FB',
        opacity: enterT * (1 - exitT),
        overflow: 'hidden',
      }}
    >
      {/* Angled 3D PageCam4K shifted slightly downward (cy 430 -> 510) so top-left breathes cleanly for "Every plan." */}
      <PageCam4K
        src="v30s/screens/ormoc-main-table-vibe.png"
        pageW={1600}
        pageH={1000}
        frame={frame}
        background="#EDF2FB"
        dof={{ band: 'top', heightPx: 410, strength: 5.2 }}
        keys={[
          { frame: BP.s2Start - 12, cx: 705, cy: 430, zoom: 2.48, rotX: 17.5, rotY: -13.5, rotZ: -2.0, persp: 2400 },
          { frame: BP.s2ChordSettle, cx: 805, cy: 482, zoom: 2.64, rotX: 14.5, rotY: -10.5, rotZ: -1.4, persp: 2400 },
          { frame: BP.s3Start + 16, cx: 860, cy: 508, zoom: 2.72, rotX: 13.0, rotY: -9.0, rotZ: -1.0, persp: 2400 },
        ]}
      />

      {/* Soft Upper Atmospheric Veil — guarantees crisp legibility for "Every plan." with zero ghost text behind it */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(46% 24% at 18% 9%, rgba(244, 247, 253, 0.98) 0%, rgba(244, 247, 253, 0.88) 52%, rgba(244, 247, 253, 0) 100%), linear-gradient(180deg, rgba(244, 247, 253, 0.96) 0%, rgba(244, 247, 253, 0.78) 14%, rgba(244, 247, 253, 0.0) 29%)',
          pointerEvents: 'none',
        }}
      />

      {/* Restored Headline: "Every plan." — Deliberate top-left alignment, crisp contrast, zero overlap on tasks */}
      <div
        style={{
          position: 'absolute',
          top: 96,
          left: GRIDR.marginX,
          zIndex: 10,
          opacity: headInT,
          transform: `translate3d(0, ${lerp4(24, 0, headInT).toFixed(1)}px, 0)`,
        }}
      >
        <KineticHeading
          words={[
            { text: 'Every', color: CR.text },
            { text: 'plan.', color: CR.cobalt },
          ]}
          frame={frame}
          startFrame={BP.s2Start + 2}
          fontSize={164}
          align="left"
          stagger={4}
          duration={26}
        />
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  SCENE 3 (00:06.1–00:08.8, f366–f527): "Every task."                       */
/*  - Gentle cross-dissolve + subtle vertical settle (NO diagonal slash!)     */
/*  - Centered authentic Vibe table gridlines, unfolding subtask & avatars    */
/* -------------------------------------------------------------------------- */

export const Scene3EveryTaskPolish: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < BP.s3Start - 14 || frame > BP.s4Start + 24) return null;

  const enterT = prog4(frame, BP.s3Start - 10, BP.s3Start + 16, EASE_V4.cam);
  const exitT = prog4(frame, BP.s4Start - 10, BP.s4Start + 16, EASE_V4.cam);

  const parentAvT = prog4(frame, BP.s3Start + 12, BP.s3Start + 36, EASE_V4.appleOut);
  const subOpenT = prog4(frame, BP.s3Start + 30, BP.s3Start + 64, EASE_V4.appleOut);
  const subAvT = prog4(frame, BP.s3Start + 44, BP.s3Start + 68, EASE_V4.appleOut);
  const step1T = prog4(frame, BP.s3Start + 62, BP.s3Start + 80, EASE_V4.snapOut);
  const step2T = prog4(frame, BP.s3StatusShift, BP.s3StatusShift + 20, EASE_V4.snapOut);

  const straightenT = prog4(frame, BP.s3Start, BP.s3SubtaskOpen + 34, EASE_V4.cam);
  const camYaw = lerp4(4.5, 0, straightenT);
  const camPitch = lerp4(2.2, 0, straightenT);
  const camScale = lerp4(0.97, 1.0, straightenT) * lerp4(1.0, 0.98, exitT);

  const subStatus: 'To Do' | 'In Progress' | 'Completed' =
    frame >= BP.s3StatusShift ? 'Completed' : frame >= BP.s3Start + 62 ? 'In Progress' : 'To Do';
  const statusPop =
    frame >= BP.s3StatusShift
      ? lerp4(0.92, 1.0, step2T)
      : frame >= BP.s3Start + 62
        ? lerp4(0.94, 1.0, step1T)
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
          transform: `translate3d(${lerp4(0, -64, exitT).toFixed(1)}px, ${lerp4(28, 0, enterT).toFixed(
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
          startFrame={BP.s3Start + 2}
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
                gridTemplateColumns: '1fr 780px 480px',
                alignItems: 'stretch',
                height: 106,
                backgroundColor: '#F8FAFE',
                borderBottom: `2.5px solid ${CR.border}`,
                fontSize: 44,
                fontWeight: 600,
                color: CR.textSec,
              }}
            >
              <div style={{ padding: '0 64px', borderRight: `2px solid ${CR.borderSoft}`, display: 'flex', alignItems: 'center' }}>
                Task
              </div>
              <div style={{ borderRight: `2px solid ${CR.borderSoft}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                People
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                Status
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 780px 480px',
                alignItems: 'stretch',
                minHeight: 196,
                borderBottom: `2.5px solid ${CR.borderSoft}`,
              }}
            >
              <div style={{ padding: '44px 64px', borderRight: `2px solid ${CR.borderSoft}`, display: 'flex', alignItems: 'center', gap: 30 }}>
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
                  borderRight: `2px solid ${CR.borderSoft}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: parentAvT,
                  transform: `translate3d(${lerp4(-26, 0, parentAvT).toFixed(1)}px, 0, 0) scale(${lerp4(
                    0.94,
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

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <VibeStatusCell status="In Progress" height={86} fontSize={44} width={330} />
              </div>
            </div>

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
                  transform: `translate3d(0, ${lerp4(-24, 0, subOpenT).toFixed(1)}px, 0)`,
                }}
              >
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 720px 440px',
                    alignItems: 'stretch',
                    height: 82,
                    backgroundColor: '#FAFBFD',
                    borderBottom: `2px solid ${CR.borderSoft}`,
                    fontSize: 38,
                    fontWeight: 600,
                    color: CR.textMuted,
                  }}
                >
                  <div style={{ padding: '0 48px', borderRight: `2px solid ${CR.borderSoft}`, display: 'flex', alignItems: 'center' }}>
                    Subtask
                  </div>
                  <div style={{ borderRight: `2px solid ${CR.borderSoft}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    People
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    Status
                  </div>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 720px 440px',
                    alignItems: 'stretch',
                    minHeight: 158,
                  }}
                >
                  <div style={{ padding: '32px 48px', borderRight: `2px solid ${CR.borderSoft}`, display: 'flex', alignItems: 'center', gap: 22 }}>
                    <span style={{ fontSize: 54, color: CR.groupBlue, fontWeight: 700 }}>↳</span>
                    <span style={{ fontSize: 58, fontWeight: 600, color: CR.text }}>
                      Prepare venue checklist
                    </span>
                  </div>
                  <div
                    style={{
                      borderRight: `2px solid ${CR.borderSoft}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      opacity: subAvT,
                      transform: `translate3d(${lerp4(-22, 0, subAvT).toFixed(1)}px, 0, 0)`,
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
                      alignItems: 'center',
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
/*  SCENE 4 (00:08.8–00:11.6, f528–f695): "Every decision."                   */
/*  - Gentle cross-dissolve + subtle horizontal drift (NO rapid slide/slash!) */
/*  - Simplified staffing cards, authentic "Assign lead", curved avatar arc   */
/* -------------------------------------------------------------------------- */

export const Scene4EveryDecisionPolish: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < BP.s4Start - 14 || frame > BP.s5Start + 24) return null;

  const enterT = prog4(frame, BP.s4Start - 10, BP.s4Start + 16, EASE_V4.cam);
  const exitT = prog4(frame, BP.s5Start - 10, BP.s5Start + 16, EASE_V4.cam);

  const cardsT = prog4(frame, BP.s4CardsIn - 12, BP.s4CardsIn + 20, EASE_V4.appleOut);
  const selected = frame >= BP.s4SelectMaria;
  const selectPop = prog4(frame, BP.s4SelectMaria, BP.s4SelectMaria + 16, EASE_V4.snapOut);
  const assigned = frame >= BP.s4AssignClick;

  const curToCardT = prog4(frame, BP.s4CardsIn + 6, BP.s4SelectMaria - 4, EASE_V4.cam);
  const curToBtnT = prog4(frame, BP.s4SelectMaria + 6, BP.s4AssignClick - 4, EASE_V4.cam);
  const curFadeOut = 1 - prog4(frame, BP.s4AssignClick + 10, BP.s4AssignClick + 24, EASE_V4.linear);

  const [c1x, c1y] = quadBezier4([2480, 1180], [1820, 920], [1260, 880], curToCardT);
  const [c2x, c2y] = quadBezier4([1260, 880], [2360, 1120], [3324, 1472], curToBtnT);
  const curX = frame < BP.s4SelectMaria + 6 ? c1x : c2x;
  const curY = frame < BP.s4SelectMaria + 6 ? c1y : c2y;

  const clickPress =
    (prog4(frame, BP.s4SelectMaria - 4, BP.s4SelectMaria, EASE_V4.snapOut) -
      prog4(frame, BP.s4SelectMaria, BP.s4SelectMaria + 7, EASE_V4.appleOut)) +
    (prog4(frame, BP.s4AssignClick - 4, BP.s4AssignClick, EASE_V4.snapOut) -
      prog4(frame, BP.s4AssignClick, BP.s4AssignClick + 7, EASE_V4.appleOut));

  const flyT = prog4(frame, BP.s4AvatarFlight, BP.s4AvatarFlight + 34, EASE_V4.cam);
  const [avX, avY] = quadBezier4([296, 720], [1420, 1020], [2274, 1428], flyT);
  const arcLift = Math.sin(flyT * Math.PI);
  const avSize = lerp4(168, 88, flyT) * (1 + arcLift * 0.08);
  const avShadowY = 12 + arcLift * 36;
  const avShadowBlur = 18 + arcLift * 44;
  const avatarInFlight = frame >= BP.s4AvatarFlight && flyT < 0.99;
  const avatarLanded = flyT >= 0.99;
  const avatarVacated = frame >= BP.s4AvatarFlight;

  const trackT = prog4(frame, BP.s4AvatarFlight - 4, BP.s4AvatarFlight + 40, EASE_V4.cam);
  const camX = lerp4(56, 0, enterT) + lerp4(0, -84, trackT);
  const camY = lerp4(0, -56, trackT);
  const camScale = lerp4(0.985, 1.0, enterT) * lerp4(1.0, 1.035, trackT) * lerp4(1.0, 0.98, exitT);
  const camYaw = lerp4(0.8, -2.4, trackT);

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
          transform: `translate3d(${camX.toFixed(1)}px, ${camY.toFixed(1)}px, 0) scale(${camScale.toFixed(
            4,
          )}) rotateY(${camYaw.toFixed(2)}deg)`,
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
              startFrame={BP.s4Start + 2}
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
              const cIn = prog4(frame, BP.s4CardsIn - 10 + idx * 8, BP.s4CardsIn + 18 + idx * 8, EASE_V4.appleOut);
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
                    transform: `translate3d(0, ${lerp4(42, 0, cIn).toFixed(1)}px, 0) scale(${
                      isSelected && !avatarVacated ? lerp4(1.0, 1.014, selectPop).toFixed(4) : '1'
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
                  <span style={{ fontSize: 44, fontWeight: 500, color: CR.textMuted }}>
                    Select task lead
                  </span>
                </div>
              )}
            </div>

            <div
              style={{
                width: 460,
                height: 120,
                borderRadius: 18,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: assigned ? '#E6EEFF' : selected ? CR.navy : '#CBD5E1',
                color: assigned ? CR.navy : '#FFFFFF',
                border: assigned ? `2.5px solid #B5CEFF` : 'none',
                fontSize: 46,
                fontWeight: 700,
                transform: `scale(${(1 - clickPress * 0.04).toFixed(4)})`,
                whiteSpace: 'nowrap',
              }}
            >
              {assigned ? 'Lead assigned' : 'Assign lead'}
            </div>
          </div>
        </div>

        {/* Single continuous curved portrait flight */}
        {avatarInFlight && (
          <div
            style={{
              position: 'absolute',
              left: avX,
              top: avY,
              zIndex: 60,
              filter: `drop-shadow(0 ${avShadowY.toFixed(1)}px ${avShadowBlur.toFixed(1)}px rgba(0, 56, 168, 0.28))`,
            }}
          >
            <VibePortrait memberId="maria" size={avSize} ringColor={CR.cobalt} ringWidth={6} />
          </div>
        )}

        {curFadeOut > 0.01 && (
          <RefinedCursor
            x={curX}
            y={curY}
            scale={1 - clickPress * 0.14}
            opacity={curFadeOut * cardsT}
          />
        )}
      </div>
    </AbsoluteFill>
  );
};
