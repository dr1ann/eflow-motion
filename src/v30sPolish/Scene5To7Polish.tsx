import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { CR, GRIDR } from '../v30sRefined/timeline';
import { REFINED_PROJECT, type StaffId } from '../v30sRefined/data';
import { EASE_V4, lerp4, prog4, quadBezier4 } from '../v4/PageCam4K';
import {
  IntelligenceSparkle,
  RefinedCursor,
  VibeAvatarGroup,
  VibePriorityCell,
  VibeStatusCell,
  typedSlice,
} from '../v30sRefined/uiPrimitives';
import { AtmosphericStage } from '../v30sFinal/AtmosphericStage';
import { BP } from './timelinePolish';

interface MasterRowSpec {
  title: string;
  subtask?: { title: string; people: StaffId[]; status: 'To Do' | 'Scheduled' };
  people: StaffId[];
  status: 'To Do' | 'Scheduled';
  priority: 'High' | 'Medium';
  schedule: string;
  typeStart: number;
  subStart?: number;
  peopleStart: number;
  metaStart: number;
}

const CLICK_FRAME = BP.s6ClickFrame; // f950

const MASTER_GROUPS: Array<{
  title: string;
  color: string;
  openFrame: number;
  typeEnd: number;
  rows: MasterRowSpec[];
}> = [
  {
    title: 'Event Planning',
    color: CR.groupBlue,
    openFrame: 960,
    typeEnd: 978,
    rows: [
      {
        title: 'Finalize event requirements',
        subtask: { title: 'Prepare venue checklist', people: ['maria', 'marco'], status: 'To Do' },
        people: ['maria', 'daniel', 'elena'],
        status: 'To Do',
        priority: 'High',
        schedule: 'May 04',
        typeStart: 962,
        subStart: 1018,
        peopleStart: 1150,
        metaStart: 1172,
      },
      {
        title: 'Identify participating MSMEs',
        people: ['daniel', 'elena'],
        status: 'To Do',
        priority: 'High',
        schedule: 'May 09',
        typeStart: 980,
        peopleStart: 1160,
        metaStart: 1182,
      },
      {
        title: 'Confirm venue and schedule',
        people: ['maria', 'marco'],
        status: 'Scheduled',
        priority: 'Medium',
        schedule: 'May 12',
        typeStart: 998,
        peopleStart: 1170,
        metaStart: 1192,
      },
    ],
  },
  {
    title: 'Event Implementation',
    color: CR.groupViolet,
    openFrame: 1054,
    typeEnd: 1074,
    rows: [
      {
        title: 'Coordinate exhibitor booths',
        subtask: { title: 'Assign booth slots', people: ['maria', 'daniel'], status: 'To Do' },
        people: ['maria', 'daniel', 'elena'],
        status: 'To Do',
        priority: 'High',
        schedule: 'May 18',
        typeStart: 1066,
        subStart: 1110,
        peopleStart: 1180,
        metaStart: 1202,
      },
      {
        title: 'Organize promotional activities',
        people: ['elena', 'daniel'],
        status: 'Scheduled',
        priority: 'Medium',
        schedule: 'May 20',
        typeStart: 1082,
        peopleStart: 1190,
        metaStart: 1212,
      },
      {
        title: 'Conduct event monitoring',
        people: ['marco', 'maria'],
        status: 'Scheduled',
        priority: 'Medium',
        schedule: 'May 22',
        typeStart: 1098,
        peopleStart: 1200,
        metaStart: 1222,
      },
    ],
  },
  {
    title: 'Post-Event Evaluation',
    color: CR.groupEmerald,
    openFrame: 1136,
    typeEnd: 1156,
    rows: [
      {
        title: 'Collect participant feedback',
        people: ['daniel', 'elena'],
        status: 'Scheduled',
        priority: 'Medium',
        schedule: 'May 25',
        typeStart: 1148,
        peopleStart: 1210,
        metaStart: 1232,
      },
      {
        title: 'Prepare accomplishment report',
        people: ['marco', 'maria'],
        status: 'Scheduled',
        priority: 'High',
        schedule: 'May 28',
        typeStart: 1162,
        peopleStart: 1220,
        metaStart: 1242,
      },
    ],
  },
];

/**
 * UNIFIED CONTINUOUS COMPONENT (Scenes 5, 6, 7):
 *   - Scene 5 (f696–f779): "Meet eFlow" (NO period) centered -> glides smoothly up
 *   - Scene 6 (f780–f971): ONE continuous 1.45-second shared-element PDF upload:
 *       1) File enters naturally with subtle rotation (-7.5° -> 0°) guided by cursor
 *       2) Drop zone responds subtly on approach
 *       3) File decelerates smoothly into exact drop-zone center (NO snap/teleport!)
 *       4) THE SAME FILE CONTAINER expands horizontally (680px -> 1940px) while its
 *          PDF icon and text stay 100% undistorted and smoothly reposition into the
 *          attached-document layout as the dashed border transitions to solid!
 *       5) "Generate work plan" activates smoothly and cursor clicks at f950
 *   - Scene 7 (f972–f1325): Preserved anchored transformation into living 3-group
 *       Vibe work plan, then recedes smoothly into spatial depth for Scene 8 (NO wipe!)
 */
export const Scene5To7Polish: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < BP.s5Start - 14 || frame > BP.s8Start + 42) return null;

  // Calm cross-dissolve entrance from Scene 4 (NO diagonal wipe!)
  const enterT = prog4(frame, BP.s5Start - 10, BP.s5Start + 16, EASE_V4.cam);

  // Scene 5: "Meet eFlow" centered alone -> smoothly glides upward as Intelligence emerges
  const brandInT = prog4(frame, BP.s5Start, BP.s5Start + 28, EASE_V4.appleOut);
  const brandDolly = lerp4(0.95, 1.0, prog4(frame, BP.s5Start, BP.s5RiseStart, EASE_V4.cam));
  const riseT = prog4(frame, BP.s5RiseStart, BP.s6Start, EASE_V4.cam);
  const meetExitT = prog4(frame, CLICK_FRAME + 2, CLICK_FRAME + 26, EASE_V4.appleOut);

  const titleY = lerp4(935, 215, riseT) + lerp4(0, -140, meetExitT);
  const titleScale = lerp4(1.0, 0.76, riseT) * brandDolly;

  // Scene 6: eFlow Intelligence emerges smoothly underneath
  const uiInT = prog4(frame, BP.s5RiseStart + 6, BP.s6Start + 8, EASE_V4.appleOut);

  // === ONE CONTINUOUS 1.45-SECOND SHARED-ELEMENT PDF UPLOAD (f808 -> f895) ===
  // Exact drop-zone center in 4K stage coordinates:
  // Card center X = 1920; Card top = 520; paddingTop = 68; header minHeight = 144 -> bottom = 732;
  // uploadZone marginTop = 46 -> top = 778; uploadZone height = 330 -> exact center Y = 778 + 165 = 943!
  // Exact drop-zone vertical center inside the Intelligence composer card:
  const DROP_CX = 1920;
  const DROP_CY = 964;

  // Phase A (f808 -> f856, 0.80s): Curved approach + smooth deceleration + rotation -7.5° -> 0°
  const approachT = prog4(frame, BP.s6DragStart, BP.s6CenterArrive, EASE_V4.cam);
  const [fileCX, fileCY] = quadBezier4([3080, 390], [2620, 740], [DROP_CX, DROP_CY], approachT);
  const fileRot = lerp4(-7.5, 0, prog4(frame, BP.s6DragStart, BP.s6CenterArrive - 4, EASE_V4.appleOut));
  const fileOpacity = prog4(frame, BP.s6DragStart - 2, BP.s6DragStart + 14, EASE_V4.linear);

  // Drop-zone subtle magnetic response as document approaches (f830 -> f858)
  const zoneApproachT = prog4(frame, BP.s6DragStart + 22, BP.s6CenterArrive + 2, EASE_V4.appleOut);

  // Phase B (f856 -> f895, 0.65s): SAME container smoothly expands horizontally into attached layout!
  // NO scaleX stretching — container width/height/padding animate cleanly so text & icon NEVER distort!
  const expandT = prog4(frame, BP.s6CenterArrive, BP.s6ExpandDone, EASE_V4.cam);
  const fileWidth = lerp4(840, 1948, expandT); // Generous right padding on approach -> full inner drop-zone width
  const fileHeight = lerp4(204, 214, expandT);
  const filePadX = lerp4(36, 50, expandT);
  const fileRadius = lerp4(24, 22, expandT);

  // Shadow smoothly flattens as the floating card settles into the upload container
  const shadowY = lerp4(48, 8, approachT * 0.72 + expandT * 0.28);
  const shadowBlur = lerp4(88, 22, approachT * 0.72 + expandT * 0.28);
  const shadowAlpha = lerp4(0.2, 0.08, approachT * 0.65 + expandT * 0.35);

  // Internal copy cross-dissolve (undistorted!) from "PDF Document" -> "Document ready for planning" + "Ready"
  const settledCopyT = prog4(frame, BP.s6CenterArrive + 10, BP.s6ExpandDone - 4, EASE_V4.appleOut);
  const buttonActiveT = prog4(frame, BP.s6ExpandDone - 8, BP.s6ExpandDone + 12, EASE_V4.appleOut);
  const dropHintFade = 1 - prog4(frame, BP.s6DragStart + 18, BP.s6CenterArrive - 6, EASE_V4.appleOut);

  // Cursor guides the file gently to drop-zone center, releases as file expands, then glides to "Generate work plan"
  const curToBtnT = prog4(frame, BP.s6ExpandDone - 4, CLICK_FRAME - 6, EASE_V4.cam);
  const [curBtnX, curBtnY] = quadBezier4([DROP_CX + 140, DROP_CY + 46], [2380, 1090], [2690, 1218], curToBtnT);
  const curX = frame < BP.s6ExpandDone - 4 ? fileCX + 140 : curBtnX;
  const curY = frame < BP.s6ExpandDone - 4 ? fileCY + 46 : curBtnY;
  const curOpacity =
    prog4(frame, BP.s6DragStart - 6, BP.s6DragStart + 10, EASE_V4.linear) *
    (1 - prog4(frame, CLICK_FRAME + 6, CLICK_FRAME + 18, EASE_V4.linear));

  const clicked = frame >= CLICK_FRAME;
  const btnPress =
    prog4(frame, CLICK_FRAME - 4, CLICK_FRAME + 1, EASE_V4.snapOut) -
    prog4(frame, CLICK_FRAME + 1, CLICK_FRAME + 8, EASE_V4.appleOut);

  // === PRESERVED ANCHORED INTELLIGENCE -> WORK PLAN TRANSFORMATION (f950 -> f1325) ===
  const morphT = prog4(frame, CLICK_FRAME + 2, CLICK_FRAME + 56, EASE_V4.morph);
  const uploadCollapseT = prog4(frame, CLICK_FRAME + 4, CLICK_FRAME + 34, EASE_V4.appleOut);
  const teamNoteT = prog4(frame, 1200, 1234, EASE_V4.appleOut);

  // Slight cinematic diagonal perspective during generation -> gradual pull-back & straighten on f1296!
  const angleInT = prog4(frame, CLICK_FRAME + 10, 1036, EASE_V4.cam);
  const glideT = prog4(frame, 970, 1200, EASE_V4.linear);
  const straightenT = prog4(frame, 1238, BP.s7StraightenLock + 4, EASE_V4.cam);

  const camPitch = lerp4(0, 5.0, angleInT) * (1 - straightenT);
  const camYaw = lerp4(0, lerp4(-5.8, 2.6, glideT), angleInT) * (1 - straightenT);
  const pullBackScale = lerp4(1.0, 0.89, prog4(frame, 1050, BP.s7StraightenLock + 4, EASE_V4.cam));

  // === CINEMATIC SPATIAL RECESSION INTO SCENE 8 (NO slash, NO abrupt wipe!) ===
  // Generated work plan pulls back calmly into spatial depth as the studio horizon & devices emerge
  const recedeToS8 = prog4(frame, BP.s8Start - 16, BP.s8Start + 28, EASE_V4.cam);

  const cardWidth = lerp4(2220, GRIDR.contentW, morphT);
  const cardTop = lerp4(520, 148, morphT);
  const colGrid = '1fr 560px 350px 250px 250px';

  // Solid border cross-fades cleanly over dashed border during expansion (no sudden jump!)
  const solidBorderOpacity = expandT;
  const headerAnchored = frame >= CLICK_FRAME + 8;

  return (
    <AbsoluteFill
      style={{
        opacity: enterT * (1 - recedeToS8),
        overflow: 'hidden',
        perspective: '3000px',
      }}
    >
      <AtmosphericStage variant="cobalt-wash" />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate3d(0, ${lerp4(0, -68, recedeToS8).toFixed(1)}px, 0) scale(${lerp4(
            1.0,
            0.84,
            recedeToS8,
          ).toFixed(4)})`,
          filter: recedeToS8 > 0.08 ? `blur(${(recedeToS8 * 5.5).toFixed(2)}px)` : undefined,
        }}
      >
        {/* Scene 5 Brand Introduction: "Meet eFlow" (NO period!) */}
        {meetExitT < 0.99 && (
          <div
            style={{
              position: 'absolute',
              top: titleY,
              left: 0,
              right: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 48,
              transform: `scale(${titleScale.toFixed(4)})`,
              opacity: 1 - meetExitT,
            }}
          >
            <span style={{ display: 'inline-block', overflow: 'hidden', paddingBottom: 18 }}>
              <span
                style={{
                  display: 'inline-block',
                  fontSize: 204,
                  fontWeight: 700,
                  letterSpacing: `${lerp4(0.05, -0.038, brandInT).toFixed(4)}em`,
                  color: CR.text,
                  lineHeight: 1,
                  transform: `translate3d(0, ${lerp4(190, 0, brandInT).toFixed(1)}px, 0)`,
                }}
              >
                Meet
              </span>
            </span>
            <span style={{ display: 'inline-block', overflow: 'hidden', paddingBottom: 18 }}>
              <span
                style={{
                  display: 'inline-block',
                  transform: `translate3d(0, ${lerp4(
                    190,
                    0,
                    prog4(frame, BP.s5Start + 2, BP.s5Start + 32, EASE_V4.appleOut),
                  ).toFixed(1)}px, 0)`,
                }}
              >
                <Img
                  src={staticFile('brand/eflow-navy.svg')}
                  style={{ height: 176, width: 'auto', transform: 'translateY(8px)', display: 'block' }}
                />
              </span>
            </span>
          </div>
        )}

        {/* UNIFIED LIVING INTERFACE: eFlow Intelligence -> Continuously Morphs into 3-Group Work Plan */}
        {uiInT > 0.01 && (
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: cardTop,
              width: cardWidth,
              transformOrigin: 'top center',
              transform: `translate3d(-50%, ${lerp4(210, 0, uiInT).toFixed(1)}px, 0) scale(${(
                lerp4(0.95, 1.0, uiInT) * pullBackScale
              ).toFixed(4)}) rotateX(${(lerp4(6.0, 0, uiInT) + camPitch).toFixed(2)}deg) rotateY(${camYaw.toFixed(
                2,
              )}deg)`,
              transformStyle: 'preserve-3d',
              opacity: uiInT,
              display: 'flex',
              flexDirection: 'column',
              gap: morphT > 0.2 ? 32 : 0,
            }}
          >
            {/* Shared Header / Intelligence Composer Card */}
            <div
              className="v30-elev-hero"
              style={{
                backgroundColor: CR.surface,
                borderRadius: lerp4(38, 24, morphT),
                border: `2.5px solid ${zoneApproachT > 0.25 ? '#96C2FA' : CR.border}`,
                padding: `${lerp4(68, 34, morphT).toFixed(0)}px ${lerp4(80, 54, morphT).toFixed(0)}px ${lerp4(
                  72,
                  34,
                  morphT,
                ).toFixed(0)}px`,
                boxSizing: 'border-box',
              }}
            >
              {/* Top Row */}
              <div
                style={{
                  minHeight: lerp4(144, 96, morphT),
                  boxSizing: 'border-box',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: lerp4(38, 0, morphT),
                  borderBottom: morphT < 0.85 ? `2px solid ${CR.borderSoft}` : 'none',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
                  <div
                    style={{
                      width: lerp4(100, 76, morphT),
                      height: lerp4(100, 76, morphT),
                      borderRadius: lerp4(24, 18, morphT),
                      backgroundColor: clicked ? CR.navy : CR.selected,
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {headerAnchored ? (
                      <span style={{ fontSize: 28, fontWeight: 800, letterSpacing: '0.04em' }}>PDF</span>
                    ) : (
                      <IntelligenceSparkle size={56} color={CR.cobalt} />
                    )}
                  </div>

                  <div>
                    <div
                      style={{
                        fontSize: lerp4(66, 62, morphT),
                        fontWeight: 700,
                        color: CR.text,
                        letterSpacing: '-0.025em',
                        lineHeight: 1.08,
                      }}
                    >
                      {headerAnchored ? REFINED_PROJECT.name : 'eFlow Intelligence'}
                    </div>
                    <div style={{ fontSize: lerp4(42, 36, morphT), fontWeight: 500, color: CR.textSec, marginTop: 6 }}>
                      {headerAnchored
                        ? `${REFINED_PROJECT.pdfName} · Work plan generated with eFlow Intelligence`
                        : 'Intelligent planning. Effortless execution.'}
                    </div>
                  </div>
                </div>

                {headerAnchored && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 16,
                      fontSize: 38,
                      fontWeight: 600,
                      color: teamNoteT > 0.5 ? CR.navy : CR.cobalt,
                    }}
                  >
                    <IntelligenceSparkle size={34} color={CR.cobalt} />
                    <span>{teamNoteT > 0.5 ? 'Suggested team · Ready to confirm' : 'eFlow Intelligence'}</span>
                  </div>
                )}
              </div>

              {/* Compact Upload Zone & Action Row — Collapses cleanly after Generate click */}
              {uploadCollapseT < 0.99 && (
                <div
                  style={{
                    maxHeight: `${lerp4(550, 0, uploadCollapseT).toFixed(1)}px`,
                    opacity: 1 - uploadCollapseT,
                    overflow: 'hidden',
                  }}
                >
                  {/* Drop Target Container — Subtle continuous border & background transition */}
                  <div
                    style={{
                      position: 'relative',
                      marginTop: 46,
                      height: 330,
                      boxSizing: 'border-box',
                      borderRadius: 26,
                      backgroundColor:
                        expandT > 0.01
                          ? '#F2F8FF'
                          : zoneApproachT > 0.1
                            ? '#F4F9FF'
                            : '#FAFBFD',
                      boxShadow:
                        zoneApproachT > 0.1 && expandT < 0.95
                          ? `0 0 0 ${(zoneApproachT * (1 - expandT * 0.5) * 9).toFixed(1)}px rgba(0, 115, 234, 0.09)`
                          : 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '0 56px',
                      transform: `scale(${lerp4(1.0, 1.01, zoneApproachT * (1 - expandT)).toFixed(4)})`,
                    }}
                  >
                    {/* Dashed Border Layer (fades smoothly out as file expands into attached state) */}
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: 26,
                        border: `3.5px dashed ${zoneApproachT > 0.25 ? CR.cobalt : '#8EA2C4'}`,
                        opacity: 1 - solidBorderOpacity,
                        pointerEvents: 'none',
                      }}
                    />
                    {/* Solid Border Layer (fades smoothly in to complete attached state) */}
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: 26,
                        border: `3px solid ${CR.cobalt}`,
                        opacity: solidBorderOpacity,
                        pointerEvents: 'none',
                      }}
                    />

                    {/* Upload prompt fades gently as the document arrives */}
                    {dropHintFade > 0.01 && (
                      <div style={{ textAlign: 'center', opacity: dropHintFade }}>
                        <div style={{ fontSize: 56, fontWeight: 700, color: CR.text }}>Upload a document</div>
                        <div style={{ fontSize: 40, fontWeight: 500, color: CR.textSec, marginTop: 10 }}>
                          Drag and drop your PDF.
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Action Row: "Generate work plan" activates smoothly as attached state settles */}
                  <div
                    style={{
                      marginTop: 52,
                      height: 116,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 18,
                        fontSize: 40,
                        fontWeight: 500,
                        color: CR.textMuted,
                      }}
                    >
                      <IntelligenceSparkle size={34} color={CR.cobalt} />
                      <span>Structures groups, tasks, subtasks, and staffing suggestions</span>
                    </div>

                    <div
                      style={{
                        position: 'relative',
                        width: 520,
                        height: 116,
                        borderRadius: 18,
                        overflow: 'hidden',
                        transform: `scale(${(1 - btnPress * 0.04).toFixed(4)})`,
                      }}
                    >
                      {/* Inactive state */}
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          backgroundColor: '#CBD5E1',
                        }}
                      />
                      {/* Active navy state smoothly fades in when file settles */}
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          backgroundColor: clicked ? CR.cobalt : CR.navy,
                          opacity: buttonActiveT,
                        }}
                      />
                      <div
                        style={{
                          position: 'relative',
                          zIndex: 1,
                          width: '100%',
                          height: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: 18,
                          color: '#FFFFFF',
                          fontSize: 46,
                          fontWeight: 700,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        <IntelligenceSparkle size={34} color="#FFFFFF" />
                        <span>Generate work plan</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* LIVE SIMULTANEOUS WORK PLAN GROUPS (Preserved from Master!) */}
            {MASTER_GROUPS.map((group) => {
              const gOpen = prog4(frame, group.openFrame, group.openFrame + 20, EASE_V4.appleOut);
              const gType = prog4(frame, group.openFrame, group.typeEnd, EASE_V4.linear);
              if (gOpen <= 0.01) return null;

              return (
                <div
                  key={group.title}
                  style={{
                    opacity: gOpen,
                    transform: `translate3d(0, ${lerp4(36, 0, gOpen).toFixed(1)}px, 0)`,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 14,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 18, paddingLeft: 8 }}>
                    <span style={{ width: 20, height: 20, borderRadius: 99, backgroundColor: group.color }} />
                    <span style={{ fontSize: 54, fontWeight: 700, color: group.color, letterSpacing: '-0.02em' }}>
                      {typedSlice(group.title, gType)}
                    </span>
                    <span style={{ fontSize: 38, fontWeight: 600, color: CR.textMuted, opacity: gType >= 0.9 ? 1 : 0 }}>
                      {group.rows.length} tasks
                    </span>
                  </div>

                  <div
                    className="v30-elev-soft"
                    style={{
                      backgroundColor: CR.surface,
                      borderRadius: 22,
                      border: `2px solid ${CR.border}`,
                      borderLeft: `16px solid ${group.color}`,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: colGrid,
                        alignItems: 'stretch',
                        height: 74,
                        backgroundColor: '#F8FAFE',
                        borderBottom: `2px solid ${CR.borderSoft}`,
                        fontSize: 34,
                        fontWeight: 600,
                        color: CR.textMuted,
                      }}
                    >
                      <div style={{ padding: '0 46px', borderRight: `2px solid ${CR.borderSoft}`, display: 'flex', alignItems: 'center' }}>
                        Task
                      </div>
                      <div style={{ borderRight: `2px solid ${CR.borderSoft}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        People
                      </div>
                      <div style={{ borderRight: `2px solid ${CR.borderSoft}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        Status
                      </div>
                      <div style={{ borderRight: `2px solid ${CR.borderSoft}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        Priority
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        Schedule
                      </div>
                    </div>

                    {group.rows.map((row, rIdx) => {
                      const rowIn = prog4(frame, row.typeStart - 4, row.typeStart + 10, EASE_V4.appleOut);
                      if (rowIn <= 0.02) return null;
                      const rowType = prog4(frame, row.typeStart, row.typeStart + 22, EASE_V4.linear);
                      const subT = row.subStart ? prog4(frame, row.subStart, row.subStart + 22, EASE_V4.appleOut) : 0;
                      const avT = prog4(frame, row.peopleStart, row.peopleStart + 22, EASE_V4.appleOut);
                      const metaT = prog4(frame, row.metaStart, row.metaStart + 18, EASE_V4.snapOut);
                      const nextRowVisible =
                        rIdx < group.rows.length - 1 &&
                        prog4(
                          frame,
                          group.rows[rIdx + 1].typeStart - 4,
                          group.rows[rIdx + 1].typeStart + 10,
                          EASE_V4.appleOut,
                        ) > 0.02;

                      return (
                        <React.Fragment key={row.title}>
                          <div
                            style={{
                              display: 'grid',
                              gridTemplateColumns: colGrid,
                              alignItems: 'stretch',
                              minHeight: 106,
                              borderBottom:
                                nextRowVisible || (row.subtask && subT > 0.05)
                                  ? `2px solid ${CR.borderSoft}`
                                  : 'none',
                              opacity: rowIn,
                            }}
                          >
                            <div
                              style={{
                                padding: '20px 46px',
                                borderRight: `2px solid ${CR.borderSoft}`,
                                display: 'flex',
                                alignItems: 'center',
                                fontSize: 48,
                                fontWeight: 600,
                                color: CR.text,
                                letterSpacing: '-0.015em',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {typedSlice(row.title, rowType)}
                            </div>

                            <div
                              style={{
                                borderRight: `2px solid ${CR.borderSoft}`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                opacity: avT,
                                transform: `translate3d(${lerp4(-40, 0, avT).toFixed(1)}px, 0, 0) scale(${lerp4(
                                  0.88,
                                  1.0,
                                  avT,
                                ).toFixed(3)})`,
                              }}
                            >
                              <VibeAvatarGroup members={row.people} size={64} overlap={20} showLeadName fontSize={36} />
                            </div>

                            <div
                              style={{
                                borderRight: `2px solid ${CR.borderSoft}`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                opacity: metaT,
                                transform: `scale(${lerp4(0.92, 1.0, metaT).toFixed(3)})`,
                              }}
                            >
                              <VibeStatusCell status={row.status} height={58} fontSize={34} width={232} />
                            </div>

                            <div
                              style={{
                                borderRight: `2px solid ${CR.borderSoft}`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                opacity: metaT,
                              }}
                            >
                              <VibePriorityCell priority={row.priority} fontSize={34} />
                            </div>

                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: 38,
                                fontWeight: 600,
                                color: CR.textSec,
                                opacity: metaT,
                              }}
                            >
                              {row.schedule}
                            </div>
                          </div>

                          {row.subtask && subT > 0.01 && (
                            <div
                              style={{
                                maxHeight: `${lerp4(0, 92, subT).toFixed(1)}px`,
                                opacity: subT,
                                overflow: 'hidden',
                                backgroundColor: '#F7F9FD',
                                borderBottom: nextRowVisible ? `2px solid ${CR.borderSoft}` : 'none',
                              }}
                            >
                              <div
                                style={{
                                  display: 'grid',
                                  gridTemplateColumns: colGrid,
                                  alignItems: 'stretch',
                                  minHeight: 86,
                                }}
                              >
                                <div
                                  style={{
                                    padding: '14px 46px 14px 104px',
                                    borderRight: `2px solid ${CR.borderSoft}`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 18,
                                  }}
                                >
                                  <span style={{ fontSize: 42, fontWeight: 700, color: group.color }}>↳</span>
                                  <span style={{ fontSize: 42, fontWeight: 500, color: CR.textSec }}>
                                    {row.subtask.title}
                                  </span>
                                </div>
                                <div
                                  style={{
                                    borderRight: `2px solid ${CR.borderSoft}`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    opacity: avT,
                                  }}
                                >
                                  <VibeAvatarGroup
                                    members={row.subtask.people}
                                    size={50}
                                    overlap={16}
                                    showLeadName
                                    fontSize={32}
                                  />
                                </div>
                                <div
                                  style={{
                                    borderRight: `2px solid ${CR.borderSoft}`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    opacity: metaT,
                                  }}
                                >
                                  <VibeStatusCell status={row.subtask.status} height={48} fontSize={30} width={202} />
                                </div>
                                <div style={{ borderRight: `2px solid ${CR.borderSoft}` }} />
                                <div />
                              </div>
                            </div>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* SINGLE CONTINUOUS SHARED-ELEMENT PDF COMPONENT (f808 -> f984) */}
        {/* Never teleports, never duplicates, never stretches text or PDF icon! */}
        {frame >= BP.s6DragStart - 2 && uploadCollapseT < 0.96 && (
          <div
            style={{
              position: 'absolute',
              left: fileCX - fileWidth / 2,
              top: fileCY - fileHeight / 2 - lerp4(0, 120, uploadCollapseT),
              width: fileWidth,
              height: fileHeight,
              borderRadius: fileRadius,
              backgroundColor: CR.surface,
              border: `2.5px solid ${expandT > 0.35 ? '#B5D4FC' : '#B7D4FB'}`,
              padding: `0 ${filePadX.toFixed(1)}px`,
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 32,
              transform: `rotate(${fileRot.toFixed(2)}deg)`,
              boxShadow: `0 ${shadowY.toFixed(1)}px ${shadowBlur.toFixed(1)}px rgba(10, 16, 40, ${shadowAlpha.toFixed(
                3,
              )})`,
              opacity: fileOpacity * (1 - uploadCollapseT),
              overflow: 'hidden',
              zIndex: 55,
            }}
          >
            {/* Left group: Undistorted PDF Badge + File Name + Cross-fading Subtitle */}
            <div style={{ display: 'flex', alignItems: 'center', gap: lerp4(28, 34, expandT), minWidth: 0 }}>
              <div
                style={{
                  width: lerp4(90, 96, expandT),
                  height: lerp4(104, 108, expandT),
                  borderRadius: 16,
                  backgroundColor: CR.navy,
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 34,
                  fontWeight: 800,
                  letterSpacing: '0.04em',
                  flexShrink: 0,
                }}
              >
                PDF
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 }}>
                <div
                  style={{
                    fontSize: lerp4(46, 56, expandT),
                    fontWeight: 700,
                    color: CR.text,
                    lineHeight: 1.12,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {REFINED_PROJECT.pdfName}
                </div>
                <div style={{ position: 'relative', height: 50 }}>
                  <span
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      fontSize: 36,
                      fontWeight: 500,
                      color: CR.textMuted,
                      whiteSpace: 'nowrap',
                      opacity: 1 - settledCopyT,
                    }}
                  >
                    PDF Document
                  </span>
                  <span
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      fontSize: 40,
                      fontWeight: 500,
                      color: CR.textSec,
                      whiteSpace: 'nowrap',
                      opacity: settledCopyT,
                    }}
                  >
                    Document ready for planning
                  </span>
                </div>
              </div>
            </div>

            {/* Right indicator: smoothly appears as container widens into attached layout */}
            <div
              style={{
                fontSize: 42,
                fontWeight: 700,
                color: CR.cobalt,
                whiteSpace: 'nowrap',
                opacity: settledCopyT,
                transform: `translate3d(${lerp4(24, 0, settledCopyT).toFixed(1)}px, 0, 0)`,
                flexShrink: 0,
              }}
            >
              Ready
            </div>
          </div>
        )}

        {curOpacity > 0.01 && (
          <RefinedCursor x={curX} y={curY} scale={1 - btnPress * 0.14} opacity={curOpacity} />
        )}
      </div>
    </AbsoluteFill>
  );
};
