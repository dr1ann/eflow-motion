import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BR, CR, GRIDR, V30R_HEIGHT, V30R_WIDTH } from './timeline';
import { REFINED_PROJECT, REFINED_STAFF } from './data';
import { EASE_V4, lerp4, prog4, quadBezier4 } from '../v4/PageCam4K';
import {
  KineticHeading,
  RefinedCursor,
  VibeAvatarGroup,
  VibePortrait,
  VibeStatusCell,
} from './uiPrimitives';
import { EFlowRibbonPortal, evalLoopPortal } from './BrandLoopGeometry';

/* -------------------------------------------------------------------------- */
/*  SCENE 1 (00:00.0–00:03.5, f0–f209): "What if complexity... became clarity?"*/
/*  Continuous push-through from Scene 9's official eFlow ribbon geometry ->  */
/*  expressive stratified kinetic type -> alignment snap + daylight wipe      */
/* -------------------------------------------------------------------------- */

export const Scene1IntroRefined: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame > BR.s2Start + 22) return null;

  // Continuous loop push-through completing from Scene 9 (k = 56..84 across f0..f28)
  const portal = evalLoopPortal(56 + frame);

  // Subtle spatial 3D camera push through "What if complexity..."
  const complexCamT = prog4(frame, 0, BR.s1ClaritySnap + 12, EASE_V4.linear);
  const complexInT = prog4(frame, BR.s1ComplexLock, BR.s1ComplexLock + 32, EASE_V4.appleOut);
  const snapAlignT = prog4(frame, BR.s1ClaritySnap - 18, BR.s1ClaritySnap + 2, EASE_V4.morph);

  // Diagonal architectural daylight wipe synced to f98 piano accent
  const wipeT = prog4(frame, BR.s1ClaritySnap, BR.s1ClaritySnap + 30, EASE_V4.morph);
  const wipeEdge = lerp4(-18, 122, wipeT);
  const clarityClip = `polygon(${Math.max(0, wipeEdge - 14).toFixed(2)}% 0%, ${Math.min(
    100,
    wipeEdge,
  ).toFixed(2)}% 100%, 0% 100%, 0% 0%)`;

  // Subtle camera straightening during "became clarity?"
  const clarityCamT = prog4(frame, BR.s1ClaritySnap, BR.s2Start, EASE_V4.cam);
  const clarityRuleT = prog4(frame, BR.s1ClaritySettle - 10, BR.s1ClaritySettle + 18, EASE_V4.appleOut);
  const exitToS2 = prog4(frame, BR.s2Start - 16, BR.s2Start + 14, EASE_V4.morph);

  // Animated tracking & stratified horizontal offsets that physically snap into alignment!
  const strataOffset = lerp4(1, 0, snapAlignT);
  const complexTrack = lerp4(0.085, -0.025, snapAlignT * 0.7 + complexInT * 0.3);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CR.midnight,
        opacity: 1 - exitToS2,
        overflow: 'hidden',
        perspective: '2600px',
      }}
    >
      {/* Layer A: Expressive Spatial Complexity Chamber (f0 -> f118) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${lerp4(0.92, 1.05, complexCamT).toFixed(4)}) rotateY(${lerp4(
            -7.5,
            -1.5,
            complexCamT,
          ).toFixed(2)}deg) rotateX(${lerp4(2.5, 0, complexCamT).toFixed(2)}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Minimal architectural alignment guides that converge onto one clean horizontal baseline */}
        {[-1, 0, 1].map((idx) => {
          const ySpread = idx * 290 * strataOffset;
          const xDrift = idx * 140 * strataOffset;
          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                width: 2400,
                height: 2,
                backgroundColor: 'rgba(96, 165, 250, 0.22)',
                transform: `translate3d(${xDrift.toFixed(1)}px, ${ySpread.toFixed(1)}px, -120px)`,
                opacity: complexInT * (1 - wipeT),
              }}
            />
          );
        })}

        {/* Stratified Oversized Kinetic Typography: "What if" + "complexity..." */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 26,
            opacity: complexInT,
          }}
        >
          <div
            style={{
              overflow: 'hidden',
              padding: '0 24px 12px',
              transform: `translate3d(${(-190 * strataOffset).toFixed(1)}px, 0, 40px)`,
            }}
          >
            <div
              style={{
                fontSize: 164,
                fontWeight: 600,
                color: 'rgba(255, 255, 255, 0.92)',
                letterSpacing: `${lerp4(0.06, -0.03, complexInT).toFixed(4)}em`,
                lineHeight: 1.0,
                transform: `translate3d(0, ${lerp4(160, 0, complexInT).toFixed(1)}px, 0)`,
              }}
            >
              What if
            </div>
          </div>

          <div
            style={{
              overflow: 'hidden',
              padding: '0 32px 24px',
              transform: `translate3d(${(160 * strataOffset).toFixed(1)}px, 0, 90px)`,
            }}
          >
            <div
              style={{
                fontSize: 238,
                fontWeight: 700,
                color: CR.cobaltBright,
                letterSpacing: `${complexTrack.toFixed(4)}em`,
                lineHeight: 1.0,
                transform: `translate3d(0, ${lerp4(220, 0, complexInT).toFixed(1)}px, 0)`,
              }}
            >
              complexity...
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Official eFlow Ribbon Push-Through from Scene 9 (f0 -> f28, zero jump!) */}
      {frame <= BR.s1PortalClear + 4 && (
        <EFlowRibbonPortal
          scale={portal.scale}
          rotateDeg={portal.rotateDeg}
          offsetX={portal.offsetX}
          offsetY={portal.offsetY}
          opacity={portal.opacity}
          blurPx={portal.blurPx}
        />
      )}

      {/* Layer B: Diagonal Daylight Architectural Wipe -> "became clarity?" */}
      {frame >= BR.s1ClaritySnap - 2 && (
        <AbsoluteFill
          style={{
            backgroundColor: CR.canvas,
            clipPath: clarityClip,
            WebkitClipPath: clarityClip,
            perspective: '2800px',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `translate3d(${lerp4(60, -30, clarityCamT).toFixed(1)}px, 0, 0) scale(${lerp4(
                0.96,
                1.03,
                clarityCamT,
              ).toFixed(4)}) rotateY(${lerp4(-5.5, 0, clarityCamT).toFixed(2)}deg)`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 58 }}>
              <KineticHeading
                words={[{ text: 'became', color: CR.text }]}
                frame={frame}
                startFrame={BR.s1ClaritySnap + 4}
                fontSize={234}
                trackStart={0.055}
                trackEnd={-0.04}
                duration={28}
              />
              <div style={{ position: 'relative', display: 'inline-block' }}>
                <KineticHeading
                  words={[{ text: 'clarity?', color: CR.cobalt }]}
                  frame={frame}
                  startFrame={BR.s1ClaritySnap + 10}
                  fontSize={234}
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
                    backgroundColor: CR.cobalt,
                    transformOrigin: 'left center',
                    transform: `scaleX(${clarityRuleT.toFixed(4)})`,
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
/*  SCENE 2 (00:03.5–00:06.0, f210–f359): "Every plan."                       */
/*  Ormoc MSME Trade Fair + 3 Clean eFlow Groups (NO badges / NO paragraphs!) */
/*  Subtle 3D perspective + smooth lateral camera truck across groups         */
/* -------------------------------------------------------------------------- */

export const Scene2EveryPlanRefined: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < BR.s2Start - 16 || frame > BR.s3Start + 20) return null;

  const enterT = prog4(frame, BR.s2Start - 8, BR.s2Start + 24, EASE_V4.appleOut);
  const camT = prog4(frame, BR.s2Start, BR.s3Start, EASE_V4.linear);
  const exitT = prog4(frame, BR.s3Start - 16, BR.s3Start + 14, EASE_V4.morph);

  // Subtle lateral camera truck & gentle 3D perspective across the 3 project groups
  const camYaw = lerp4(-8.0, 2.5, camT);
  const camPitch = lerp4(3.2, 1.0, camT);
  const camTruckX = lerp4(110, -55, camT);
  const camScale = lerp4(0.96, 1.02, camT);

  const groupFrames = [BR.s2Group1, BR.s2Group2, BR.s2Group3];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CR.canvas,
        opacity: enterT * (1 - exitT),
        overflow: 'hidden',
        perspective: '2800px',
      }}
    >
      {/* Centered 3D Spatial Stage */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `translate3d(${(camTruckX + lerp4(0, -140, exitT)).toFixed(1)}px, 0, 0) scale(${camScale.toFixed(
            4,
          )}) rotateY(${camYaw.toFixed(2)}deg) rotateX(${camPitch.toFixed(2)}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        <div
          style={{
            width: GRIDR.contentW,
            display: 'grid',
            gridTemplateColumns: '1120px 1fr',
            gap: 110,
            alignItems: 'center',
          }}
        >
          {/* Left Editorial Anchor — ZERO generic badges or supporting paragraphs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 38 }}>
            <KineticHeading
              words={[
                { text: 'Every', color: CR.text },
                { text: 'plan.', color: CR.cobalt },
              ]}
              frame={frame}
              startFrame={BR.s2Start}
              fontSize={202}
              align="left"
              stagger={4}
              duration={26}
            />
            <div
              style={{
                fontSize: 64,
                fontWeight: 600,
                color: CR.textSec,
                letterSpacing: '-0.02em',
                opacity: prog4(frame, BR.s2Start + 10, BR.s2Start + 32, EASE_V4.appleOut),
                transform: `translate3d(0, ${lerp4(
                  28,
                  0,
                  prog4(frame, BR.s2Start + 10, BR.s2Start + 32, EASE_V4.appleOut),
                ).toFixed(1)}px, 0)`,
              }}
            >
              {REFINED_PROJECT.name}
            </div>
          </div>

          {/* Right Stage: Three Clearly Organized Authentic eFlow Project Groups */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 42 }}>
            {REFINED_PROJECT.groups.map((group, idx) => {
              const gT = prog4(frame, groupFrames[idx], groupFrames[idx] + 26, EASE_V4.appleOut);
              const pulseT = prog4(frame, BR.s2ChordSettle + idx * 5, BR.s2ChordSettle + 16 + idx * 5, EASE_V4.snapOut);
              const pulseLift = Math.sin(pulseT * Math.PI) * -10;
              return (
                <div
                  key={group.id}
                  className="v30-elev-hero"
                  style={{
                    backgroundColor: CR.surface,
                    borderRadius: 28,
                    border: `2.5px solid ${CR.border}`,
                    borderLeft: `18px solid ${group.color}`,
                    padding: '54px 68px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    opacity: gT,
                    transform: `translate3d(${lerp4(110, 0, gT).toFixed(1)}px, ${pulseLift.toFixed(1)}px, ${(
                      (2 - idx) * 24
                    ).toFixed(0)}px)`,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 34 }}>
                    <span
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: 99,
                        backgroundColor: group.color,
                        flexShrink: 0,
                      }}
                    />
                    <span
                      style={{
                        fontSize: 66,
                        fontWeight: 700,
                        color: CR.text,
                        letterSpacing: '-0.02em',
                      }}
                    >
                      {group.title}
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: 46,
                      fontWeight: 600,
                      color: CR.textMuted,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {group.taskCount} tasks
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  SCENE 3 (00:06.0–00:09.0, f360–f539): "Every task."                       */
/*  PERFECT VERTICAL CENTERING · Multi-person Vibe Avatar Groups ·            */
/*  3D Angle -> Push Toward Hierarchy -> Smooth Straighten for Readability    */
/* -------------------------------------------------------------------------- */

export const Scene3EveryTaskRefined: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < BR.s3Start - 16 || frame > BR.s4Start + 20) return null;

  const enterT = prog4(frame, BR.s3Start - 8, BR.s3Start + 24, EASE_V4.appleOut);
  const subOpenT = prog4(frame, BR.s3SubtaskOpen, BR.s3SubtaskOpen + 34, EASE_V4.appleOut);
  const doneT = prog4(frame, BR.s3StatusShift, BR.s3StatusShift + 18, EASE_V4.snapOut);
  const exitT = prog4(frame, BR.s4Start - 16, BR.s4Start + 14, EASE_V4.morph);

  // Camera Choreography: subtle 3D angle -> push in -> straighten smoothly to 0deg!
  const straightenT = prog4(frame, BR.s3Start, BR.s3SubtaskOpen + 46, EASE_V4.cam);
  const camYaw = lerp4(8.5, 0, straightenT);
  const camPitch = lerp4(4.2, 0, straightenT);
  const camScale = lerp4(0.93, 1.0, straightenT);

  const subCompleted = frame >= BR.s3StatusShift;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CR.canvas,
        opacity: enterT * (1 - exitT),
        overflow: 'hidden',
        perspective: '2800px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Perfectly Vertically Centered Editorial Composition (ZERO excess bottom void!) */}
      <div
        style={{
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
        {/* Clean Headline Row — NO project badge, NO clutter */}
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

        {/* Enlarged Authentic eFlow Vibe Task & Nested Subtask Table */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          {/* Authentic Vibe Group Heading */}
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
            {/* Column Headers */}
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

            {/* Parent Task Row with 3 Overlapping Vibe Avatars (Lead + 2 Contributors) */}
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

              <div style={{ display: 'flex', justifyContent: 'center' }}>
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

            {/* Unfolding Nested Subtask Row with 2 Overlapping Vibe Avatars */}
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
                  <div style={{ display: 'flex', justifyContent: 'center' }}>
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
                      transform: subCompleted ? `scale(${lerp4(0.92, 1.0, doneT).toFixed(3)})` : 'none',
                    }}
                  >
                    <VibeStatusCell
                      status={subCompleted ? 'Completed' : 'To Do'}
                      height={78}
                      fontSize={42}
                      width={300}
                    />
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
/*  Clean 2-Candidate Staffing Cards -> Authentic eFlow "Assign lead" ->      */
/*  NO green Confirmed button · NO duplicate avatar · Curved flight + camera  */
/* -------------------------------------------------------------------------- */

export const Scene4EveryDecisionRefined: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < BR.s4Start - 16 || frame > BR.s5Start + 20) return null;

  const enterT = prog4(frame, BR.s4Start - 8, BR.s4Start + 24, EASE_V4.appleOut);
  const cardsT = prog4(frame, BR.s4CardsIn - 12, BR.s4CardsIn + 22, EASE_V4.appleOut);
  const selected = frame >= BR.s4SelectMaria;
  const selectPop = prog4(frame, BR.s4SelectMaria, BR.s4SelectMaria + 16, EASE_V4.snapOut);
  const assigned = frame >= BR.s4AssignClick;

  // Exact Layout Coordinates (inside camera stage):
  //   Grid container: left=220, width=3400, top=320, gap=104
  //   Row 1 (Title): h=220 -> y=320..540
  //   Row 2 (Cards): y=644..1244 (Maria portrait top-left inside Card 1: x=296, y=720, size=168)
  //   Row 3 (Task Bar): y=1348..1596, grid='1fr 820px 460px', gap=48, padding='0 64px', borderLeft=16
  //     -> Assign lead button center: x=3324, y=1472
  //     -> People cell left avatar top-left: x=2274, y=1428, size=88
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

  // Maria's portrait lifts cleanly out of Card 1 (ZERO duplicate!) and curves into People cell
  const flyT = prog4(frame, BR.s4AvatarFlight, BR.s4AvatarFlight + 34, EASE_V4.cam);
  const [avX, avY] = quadBezier4([296, 720], [1340, 1160], [2274, 1428], flyT);
  const avSize = lerp4(168, 88, flyT);
  const avatarInFlight = frame >= BR.s4AvatarFlight && flyT < 0.99;
  const avatarLanded = flyT >= 0.99;
  const avatarVacated = frame >= BR.s4AvatarFlight;

  // Smooth camera tracking following Maria's avatar down-right into the assignment cell!
  const trackT = prog4(frame, BR.s4AvatarFlight - 4, BR.s4AvatarFlight + 40, EASE_V4.cam);
  const camX = lerp4(0, -110, trackT);
  const camY = lerp4(0, -72, trackT);
  const camScale = lerp4(1.0, 1.05, trackT);
  const camYaw = lerp4(1.5, -3.2, trackT);

  const exitT = prog4(frame, BR.s5Start - 16, BR.s5Start + 14, EASE_V4.morph);
  const candidates = [REFINED_STAFF.maria, REFINED_STAFF.daniel];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CR.canvas,
        opacity: enterT * (1 - exitT),
        overflow: 'hidden',
        perspective: '2800px',
      }}
    >
      {/* Tracked 3D Camera Plane (contains cards, bar, flying avatar & cursor in unified coordinates!) */}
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
          {/* Top Alignment Row (explicit 220px height — clean typography, ZERO generic pills!) */}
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

          {/* Two Clean Vibe Staffing Recommendation Cards (explicit 600px height) */}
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
                      /* Clean subtle transferred slot — guarantees ZERO duplicate avatar! */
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
                    {/* Authentic eFlow Radio Selection Control */}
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

          {/* Task Assignment Row (explicit 248px height, NO generic green Confirmed button!) */}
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

            {/* Target People Cell (Maria lands beside contributor Daniel Reyes -> authentic 2-person Vibe group!) */}
            <div
              style={{
                boxSizing: 'border-box',
                width: 820,
                height: 140,
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                backgroundColor: avatarLanded ? '#F2F7FF' : CR.subtle,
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
                  <span style={{ fontSize: 44, fontWeight: 600, color: CR.textMuted }}>
                    Select task lead
                  </span>
                </div>
              )}
            </div>

            {/* Authentic eFlow Primary Action (NO green Confirmed pill or checkmark!) */}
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

        {/* Single Moving Portrait Avatar on Curved Decelerating Path (ZERO duplicate!) */}
        {avatarInFlight && (
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              transform: `translate3d(${avX.toFixed(1)}px, ${avY.toFixed(1)}px, 0)`,
              zIndex: 70,
              filter: 'drop-shadow(0 22px 34px rgba(0, 115, 234, 0.28))',
            }}
          >
            <VibePortrait memberId="maria" size={Math.round(avSize)} ringColor={CR.cobalt} ringWidth={5} />
          </div>
        )}

        {/* Natural Editorial Cursor */}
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
