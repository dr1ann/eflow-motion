import React from 'react';
import { AbsoluteFill } from 'remotion';
import { B30, C30, GRID30, V30_HEIGHT, V30_WIDTH } from './timeline';
import { LEDIPO_PROJECT, LEDIPO_STAFF } from './data';
import { EASE_V4, lerp4, prog4, quadBezier4 } from '../v4/PageCam4K';
import { OpticalTitle, matchCutInsetClip } from '../v4/OpticalTitle';
import { EditorialCursor, EflowStatusPill, StaffAvatar } from './uiPrimitives';

/* -------------------------------------------------------------------------- */
/*  SCENE 1 (00:00–00:04, f0–f239): "What if complexity... became clarity?"   */
/*  Seamless match-loop entry from Scene 8's centered cobalt "o" ring!        */
/* -------------------------------------------------------------------------- */

const CHAOS_STREAMS = [
  { y: 210, dir: 1, items: ['Booth layout draft v3', 'MSME exhibitor list?', 'Venue schedule TBD', 'Proposal_FINAL_2.pdf'] },
  { y: 480, dir: -1, items: ['Unassigned tasks', 'Who owns promotions?', 'Waiting on approval', 'Scattered spreadsheets'] },
  { y: 1620, dir: 1, items: ['Monitoring checklist?', 'Manual copy-paste', 'Timeline misaligned', 'Missing subtasks'] },
  { y: 1890, dir: -1, items: ['Accomplishment report', 'Feedback forms TBD', 'Multiple email threads', 'Status unclear'] },
];

export const Scene1Opening30s: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame > B30.s2Start + 24) return null;

  // Seamless loop continuity: exact same centered cobalt ring that ended Scene 8 at r=260px
  // continues expanding effortlessly from r=260 -> 2350px across f0..f44
  const loopExpandT = prog4(frame, 0, B30.loopRingClear, EASE_V4.appleOut);
  const loopRingR = lerp4(260, 2350, loopExpandT);
  const loopRingOpacity = lerp4(0.92, 0, prog4(frame, 8, B30.loopRingClear, EASE_V4.appleOut));

  // Daylight clarity aperture opens smoothly on f98 (1.63s piano accent)
  const openT = prog4(frame, B30.s1ClarityOpen, B30.s1ClarityOpen + 42, EASE_V4.morph);
  const ruleT = prog4(frame, B30.s1RuleDraw, B30.s1RuleDraw + 34, EASE_V4.appleOut);
  const driftT = prog4(frame, 0, B30.s1ClarityOpen + 28, EASE_V4.linear);
  const exitToS2 = prog4(frame, B30.s2Start - 16, B30.s2Start + 14, EASE_V4.morph);

  const apertureClip = matchCutInsetClip(
    { x: 460, y: V30_HEIGHT / 2 - 4, w: V30_WIDTH - 920, h: 8, r: 4 },
    openT,
    V30_WIDTH,
    V30_HEIGHT,
  );

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: C30.midnight }}>
      {/* Midnight Navy Stage (pixel-identical background gradient to Scene 8 finale!) */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(58% 54% at 50% 46%, #13204C 0%, #0A1028 62%, #060918 100%)',
          transform: `scale(${lerp4(1.0, 1.06, openT).toFixed(4)})`,
        }}
      >
        {/* Subtle atmospheric LEDIPO clutter streams */}
        {CHAOS_STREAMS.map((s, si) => {
          const shift = s.dir * lerp4(-180, 260, driftT);
          return (
            <div
              key={si}
              style={{
                position: 'absolute',
                top: s.y,
                left: -400,
                display: 'flex',
                gap: 88,
                whiteSpace: 'nowrap',
                transform: `translate3d(${shift.toFixed(1)}px, 0, 0)`,
                opacity: 0.10 * prog4(frame, 6, 32, EASE_V4.appleOut) * (1 - openT),
              }}
            >
              {[...s.items, ...s.items].map((txt, idx) => (
                <span
                  key={`${si}-${idx}`}
                  style={{
                    fontSize: 52,
                    fontWeight: 500,
                    color: '#C8DAFF',
                    padding: '16px 34px',
                    borderRadius: 16,
                    border: '1.5px solid rgba(180, 205, 255, 0.25)',
                  }}
                >
                  {txt}
                </span>
              ))}
            </div>
          );
        })}

        {/* Seamless Loop Continuation Ring (continuing motion from Scene 8 f1799!) */}
        {loopRingOpacity > 0.01 && (
          <svg
            width={V30_WIDTH}
            height={V30_HEIGHT}
            viewBox={`0 0 ${V30_WIDTH} ${V30_HEIGHT}`}
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
          >
            <circle
              cx={V30_WIDTH / 2}
              cy={V30_HEIGHT / 2}
              r={loopRingR}
              fill="none"
              stroke={C30.cobalt}
              strokeWidth={lerp4(18, 4, loopExpandT)}
              strokeOpacity={loopRingOpacity}
            />
          </svg>
        )}

        {/* Opening Hero Typography emerging cleanly through center */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `translate3d(0, ${lerp4(0, -120, openT).toFixed(1)}px, 0)`,
            opacity: 1 - prog4(frame, B30.s1ClarityOpen + 6, B30.s1ClarityOpen + 24, EASE_V4.linear),
          }}
        >
          <OpticalTitle
            words={[
              { text: 'What', color: '#FFFFFF' },
              { text: 'if', color: '#FFFFFF' },
              { text: 'complexity...', color: '#99C2FF' },
            ]}
            frame={frame}
            startFrame={4}
            mode="optical-chars"
            fontSize={214}
            staggerFrames={2}
            durationFrames={34}
          />
        </div>
      </AbsoluteFill>

      {/* Architectural Daylight World: "became clarity?" */}
      {frame >= B30.s1ClarityOpen && (
        <AbsoluteFill
          style={{
            backgroundColor: C30.canvas,
            clipPath: apertureClip,
            WebkitClipPath: apertureClip,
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
              transform: `translate3d(0, ${lerp4(0, -110, exitToS2).toFixed(1)}px, 0) scale(${lerp4(
                1.0,
                0.96,
                exitToS2,
              ).toFixed(4)})`,
              opacity: 1 - exitToS2,
            }}
          >
            <div style={{ position: 'relative' }}>
              <OpticalTitle
                words={[
                  { text: 'became', color: C30.text },
                  { text: 'clarity?', color: C30.cobalt },
                ]}
                frame={frame}
                startFrame={B30.s1ClarityOpen + 10}
                mode="masked-words"
                fontSize={238}
                letterSpacingEnd={-0.04}
                staggerFrames={6}
                durationFrames={34}
              />
              <div
                style={{
                  position: 'absolute',
                  right: 10,
                  bottom: -34,
                  height: 11,
                  width: 785,
                  borderRadius: 99,
                  background: `linear-gradient(90deg, ${C30.navy} 0%, ${C30.cobalt} 100%)`,
                  transformOrigin: 'left center',
                  transform: `scaleX(${ruleT.toFixed(4)})`,
                }}
              />
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  SCENE 2 (00:04–00:07, f240–f419): "Every plan."                           */
/*  Curated LEDIPO Proposal for Ormoc MSME Trade Fair (clean & TV-readable)   */
/* -------------------------------------------------------------------------- */

const PROPOSAL_PILLARS = [
  {
    num: '01',
    title: 'Event Planning',
    color: C30.groupBlue,
    summary: 'Requirements, participating MSMEs, venue & schedule',
  },
  {
    num: '02',
    title: 'Event Implementation',
    color: C30.groupViolet,
    summary: 'Exhibitor booths, promotional activities & monitoring',
  },
  {
    num: '03',
    title: 'Post-Event Evaluation',
    color: C30.groupEmerald,
    summary: 'Participant feedback & accomplishment report',
  },
];

export const Scene2EveryPlan30s: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < B30.s2Start - 16 || frame > B30.s3Start + 20) return null;

  const enterT = prog4(frame, B30.s2Start - 8, B30.s2Start + 26, EASE_V4.appleOut);
  const sweepT = prog4(frame, B30.s2PhaseSweep, B30.s2PhaseSweep + 48, EASE_V4.cam);
  const exitT = prog4(frame, B30.s3Start - 16, B30.s3Start + 14, EASE_V4.morph);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: C30.canvas,
        opacity: enterT * (1 - exitT),
        overflow: 'hidden',
      }}
    >
      {/* Shared TV-Safe Editorial Grid (x = 220..3620) */}
      <div
        style={{
          position: 'absolute',
          left: GRID30.marginX,
          right: GRID30.marginX,
          top: 0,
          bottom: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 130,
          transform: `translate3d(0, ${(lerp4(90, 0, enterT) + lerp4(0, -80, exitT)).toFixed(1)}px, 0)`,
        }}
      >
        {/* Left Editorial Anchor */}
        <div style={{ width: 1080, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 38 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 18,
              alignSelf: 'flex-start',
              backgroundColor: C30.selected,
              color: C30.navy,
              padding: '16px 34px',
              borderRadius: 99,
              fontSize: 40,
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}
          >
            LEDIPO Proposal
          </div>

          <OpticalTitle
            words={[
              { text: 'Every', color: C30.text },
              { text: 'plan.', color: C30.cobalt },
            ]}
            frame={frame}
            startFrame={B30.s2Start}
            fontSize={204}
            align="left"
            staggerFrames={5}
            durationFrames={28}
          />

          <div
            style={{
              fontSize: 54,
              lineHeight: 1.4,
              color: C30.textSec,
              fontWeight: 500,
              opacity: prog4(frame, B30.s2HeroChord, B30.s2HeroChord + 26, EASE_V4.appleOut),
            }}
          >
            From proposal to clear phases — ready for execution.
          </div>
        </div>

        {/* Right Curated Project Proposal Sheet */}
        <div
          className="v30-elev-hero"
          style={{
            flex: 1,
            backgroundColor: C30.surface,
            borderRadius: 42,
            border: `2.5px solid ${C30.border}`,
            padding: '74px 82px',
            display: 'flex',
            flexDirection: 'column',
            gap: 48,
            transform: `scale(${lerp4(0.95, 1.0, enterT).toFixed(4)})`,
          }}
        >
          {/* Proposal Title Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              paddingBottom: 40,
              borderBottom: `2.5px solid ${C30.borderSoft}`,
            }}
          >
            <div>
              <div style={{ fontSize: 40, fontWeight: 700, color: C30.cobalt, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                {LEDIPO_PROJECT.office}
              </div>
              <div style={{ fontSize: 78, fontWeight: 700, color: C30.text, marginTop: 10, letterSpacing: '-0.025em' }}>
                {LEDIPO_PROJECT.name}
              </div>
            </div>
            <div
              style={{
                backgroundColor: C30.subtle,
                border: `2px solid ${C30.border}`,
                color: C30.navy,
                fontSize: 42,
                fontWeight: 700,
                padding: '16px 34px',
                borderRadius: 18,
                whiteSpace: 'nowrap',
              }}
            >
              {LEDIPO_PROJECT.scheduleWindow}
            </div>
          </div>

          {/* 3 Clean Structured Proposal Pillars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            {PROPOSAL_PILLARS.map((pillar, idx) => {
              const pIn = prog4(frame, B30.s2HeroChord + idx * 10, B30.s2HeroChord + 34 + idx * 10, EASE_V4.appleOut);
              // Gentle highlight sweep across pillars on f323 piano chord
              const activeSweep = Math.max(0, 1 - Math.abs(sweepT * 2.4 - idx) * 1.4);
              return (
                <div
                  key={pillar.num}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 36,
                    padding: '34px 40px',
                    borderRadius: 24,
                    borderLeft: `14px solid ${pillar.color}`,
                    backgroundColor: activeSweep > 0.35 ? '#F3F7FF' : '#FAFBFD',
                    borderTop: `2px solid ${activeSweep > 0.35 ? pillar.color : C30.borderSoft}`,
                    borderRight: `2px solid ${activeSweep > 0.35 ? pillar.color : C30.borderSoft}`,
                    borderBottom: `2px solid ${activeSweep > 0.35 ? pillar.color : C30.borderSoft}`,
                    opacity: pIn,
                    transform: `translate3d(${lerp4(64, 0, pIn).toFixed(1)}px, 0, 0)`,
                  }}
                >
                  <span style={{ fontSize: 46, fontWeight: 800, color: pillar.color, width: 76, flexShrink: 0 }}>
                    {pillar.num}
                  </span>
                  <div>
                    <div style={{ fontSize: 60, fontWeight: 700, color: C30.text, letterSpacing: '-0.02em' }}>
                      {pillar.title}
                    </div>
                    <div style={{ fontSize: 44, fontWeight: 500, color: C30.textSec, marginTop: 6 }}>
                      {pillar.summary}
                    </div>
                  </div>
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
/*  SCENE 3 (00:07–00:10, f420–f599): "Every task."                           */
/*  Deliberate Alignment Grid + Enlarged Real eFlow Task & Subtask Hierarchy  */
/* -------------------------------------------------------------------------- */

export const Scene3EveryTask30s: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < B30.s3Start - 16 || frame > B30.s4Start + 20) return null;

  const enterT = prog4(frame, B30.s3Start - 8, B30.s3Start + 24, EASE_V4.appleOut);
  const rowInT = prog4(frame, B30.s3Start + 6, B30.s3Start + 36, EASE_V4.appleOut);
  const subOpenT = prog4(frame, B30.s3SubtaskOpen, B30.s3SubtaskOpen + 34, EASE_V4.appleOut);
  const doneT = prog4(frame, B30.s3StatusDone, B30.s3StatusDone + 18, EASE_V4.snapOut);
  const exitT = prog4(frame, B30.s4Start - 16, B30.s4Start + 14, EASE_V4.morph);

  const subCompleted = frame >= B30.s3StatusDone;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: C30.canvas,
        opacity: enterT * (1 - exitT),
        overflow: 'hidden',
      }}
    >
      {/* Shared Strict Alignment Container (x = 220, width = 3400px — ZERO clipping, ZERO sidebar!) */}
      <div
        style={{
          position: 'absolute',
          left: GRID30.marginX,
          width: GRID30.contentW,
          top: 195,
          display: 'flex',
          flexDirection: 'column',
          gap: 72,
          transform: `translate3d(0, ${(lerp4(70, 0, enterT) + lerp4(0, -70, exitT)).toFixed(1)}px, 0)`,
        }}
      >
        {/* Aligned Editorial Header Row */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <OpticalTitle
            words={[
              { text: 'Every', color: C30.text },
              { text: 'task.', color: C30.cobalt },
            ]}
            frame={frame}
            startFrame={B30.s3Start}
            fontSize={192}
            align="left"
            staggerFrames={5}
            durationFrames={26}
          />
          <div
            style={{
              backgroundColor: C30.surface,
              border: `2px solid ${C30.border}`,
              borderRadius: 99,
              padding: '20px 44px',
              fontSize: 48,
              fontWeight: 700,
              color: C30.navy,
              marginBottom: 16,
            }}
          >
            {LEDIPO_PROJECT.name}
          </div>
        </div>

        {/* Enlarged, Advertisement-Optimized Authentic eFlow Group & Task Hierarchy */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 28,
            opacity: rowInT,
            transform: `translate3d(0, ${lerp4(56, 0, rowInT).toFixed(1)}px, 0)`,
          }}
        >
          {/* Authentic .pt-group Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 22, paddingLeft: 10 }}>
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke={C30.groupBlue} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 9 6 6 6-6" />
            </svg>
            <span style={{ fontSize: 68, fontWeight: 700, color: C30.groupBlue, letterSpacing: '-0.02em' }}>
              Event Planning
            </span>
            <span style={{ fontSize: 44, fontWeight: 600, color: C30.textMuted, marginLeft: 12 }}>
              3 tasks · 1 subtask
            </span>
          </div>

          {/* Authentic Bordered eFlow Main Table Card (5px->16px left color bar scaled cleanly for 4K TV) */}
          <div
            className="v30-elev-hero"
            style={{
              backgroundColor: C30.surface,
              borderRadius: 28,
              border: `2.5px solid ${C30.border}`,
              borderLeft: `18px solid ${C30.groupBlue}`,
              overflow: 'hidden',
            }}
          >
            {/* Table Column Header */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 680px 440px',
                alignItems: 'center',
                padding: '32px 64px',
                backgroundColor: '#F8FAFE',
                borderBottom: `2.5px solid ${C30.border}`,
                fontSize: 44,
                fontWeight: 600,
                color: C30.textSec,
              }}
            >
              <div>Task</div>
              <div style={{ textAlign: 'center' }}>Owner</div>
              <div style={{ textAlign: 'center' }}>Status</div>
            </div>

            {/* Parent Task Row: Finalize event requirements */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 680px 440px',
                alignItems: 'center',
                padding: '50px 64px',
                borderBottom: `2.5px solid ${C30.borderSoft}`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 14,
                    backgroundColor: C30.subtle,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: `rotate(${lerp4(0, 90, subOpenT).toFixed(1)}deg)`,
                  }}
                >
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={C30.textSec} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </div>
                <span style={{ fontSize: 66, fontWeight: 700, color: C30.text, letterSpacing: '-0.02em' }}>
                  Finalize event requirements
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26 }}>
                <StaffAvatar memberId="maria" size={92} ringColor={C30.selected} />
                <span style={{ fontSize: 52, fontWeight: 600, color: C30.text }}>Maria Santos</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <EflowStatusPill status="In progress" height={88} fontSize={46} minWidth={330} />
              </div>
            </div>

            {/* Smoothly Unfolding Nested Subtask Row (Authentic .pt-subitems recess) */}
            <div
              style={{
                maxHeight: `${lerp4(0, 390, subOpenT).toFixed(1)}px`,
                opacity: subOpenT,
                overflow: 'hidden',
                backgroundColor: C30.subtle,
                padding: subOpenT > 0.05 ? '42px 64px 48px 136px' : 0,
              }}
            >
              <div
                style={{
                  backgroundColor: C30.surface,
                  borderRadius: 20,
                  border: `2px solid ${C30.border}`,
                  borderLeft: `12px solid ${C30.groupBlue}`,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 620px 410px',
                    alignItems: 'center',
                    padding: '22px 48px',
                    backgroundColor: '#FAFBFD',
                    borderBottom: `2px solid ${C30.borderSoft}`,
                    fontSize: 38,
                    fontWeight: 600,
                    color: C30.textMuted,
                  }}
                >
                  <div>Subtask</div>
                  <div style={{ textAlign: 'center' }}>Owner</div>
                  <div style={{ textAlign: 'center' }}>Status</div>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 620px 410px',
                    alignItems: 'center',
                    padding: '38px 48px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
                    <span style={{ fontSize: 54, color: C30.groupBlue, fontWeight: 700 }}>↳</span>
                    <span style={{ fontSize: 58, fontWeight: 600, color: C30.text }}>
                      Prepare venue checklist
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22 }}>
                    <StaffAvatar memberId="maria" size={74} ringColor={C30.selected} />
                    <span style={{ fontSize: 48, fontWeight: 500, color: C30.textSec }}>Maria Santos</span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      transform: subCompleted ? `scale(${lerp4(0.92, 1.0, doneT).toFixed(3)})` : 'none',
                    }}
                  >
                    <EflowStatusPill
                      status={subCompleted ? 'Completed' : 'To do'}
                      height={78}
                      fontSize={44}
                      minWidth={300}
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
/*  SCENE 4 (00:10–00:13, f600–f779): "Every decision."                       */
/*  Clean 2-Candidate Staffing Recommendation + Confirmation + Avatar Flight  */
/* -------------------------------------------------------------------------- */

export const Scene4EveryDecision30s: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < B30.s4Start - 16 || frame > B30.s5Start + 20) return null;

  const enterT = prog4(frame, B30.s4Start - 8, B30.s4Start + 24, EASE_V4.appleOut);
  const cardsT = prog4(frame, B30.s4CardsIn - 12, B30.s4CardsIn + 22, EASE_V4.appleOut);
  const selected = frame >= B30.s4SelectMaria;
  const selectPop = prog4(frame, B30.s4SelectMaria, B30.s4SelectMaria + 18, EASE_V4.snapOut);
  const confirmed = frame >= B30.s4ConfirmClick;

  // Natural cursor glide: Enter -> Card 1 (Maria Santos) -> Confirm owner button
  // Exact grid math below:
  //   Row 1 (Title): top=320, height=220 -> y=320..540
  //   Gap=104 -> Row 2 (Cards): y=644..1244 (Maria avatar top-left: x=296, y=720, size=168)
  //   Gap=104 -> Row 3 (Bar): y=1348..1596 (Confirm owner center: x=3314, y=1472; Owner avatar top-left: x=2290, y=1426, size=92)
  const curToCardT = prog4(frame, B30.s4CardsIn + 14, B30.s4SelectMaria - 4, EASE_V4.cam);
  const curToBtnT = prog4(frame, B30.s4SelectMaria + 12, B30.s4ConfirmClick - 4, EASE_V4.cam);
  const curFadeOut = 1 - prog4(frame, B30.s4ConfirmClick + 14, B30.s4ConfirmClick + 28, EASE_V4.linear);

  const [c1x, c1y] = quadBezier4([2450, 1220], [1860, 960], [1260, 880], curToCardT);
  const [c2x, c2y] = quadBezier4([1260, 880], [2340, 1140], [3314, 1472], curToBtnT);
  const curX = frame < B30.s4SelectMaria + 12 ? c1x : c2x;
  const curY = frame < B30.s4SelectMaria + 12 ? c1y : c2y;
  const clickPress =
    (prog4(frame, B30.s4SelectMaria - 4, B30.s4SelectMaria, EASE_V4.snapOut) -
      prog4(frame, B30.s4SelectMaria, B30.s4SelectMaria + 7, EASE_V4.appleOut)) +
    (prog4(frame, B30.s4ConfirmClick - 4, B30.s4ConfirmClick, EASE_V4.snapOut) -
      prog4(frame, B30.s4ConfirmClick, B30.s4ConfirmClick + 7, EASE_V4.appleOut));

  // Maria Santos's circular avatar flies smoothly from Card 1 -> exact Owner cell slot!
  const flyT = prog4(frame, B30.s4AvatarFlight, B30.s4AvatarFlight + 32, EASE_V4.cam);
  const [avX, avY] = quadBezier4([296, 720], [1260, 1160], [2290, 1426], flyT);
  const avSize = lerp4(168, 92, flyT);
  const avatarLanded = flyT >= 0.99;

  const exitT = prog4(frame, B30.s5Start - 16, B30.s5Start + 14, EASE_V4.morph);

  const candidates = [LEDIPO_STAFF.maria, LEDIPO_STAFF.daniel];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: C30.canvas,
        opacity: enterT * (1 - exitT),
        overflow: 'hidden',
      }}
    >
      {/* Shared TV-Safe Editorial Grid (x = 220, width = 3400px, optically centered vertically) */}
      <div
        style={{
          position: 'absolute',
          left: GRID30.marginX,
          width: GRID30.contentW,
          top: 320,
          display: 'flex',
          flexDirection: 'column',
          gap: 104,
          transform: `translate3d(0, ${(lerp4(64, 0, enterT) + lerp4(0, -64, exitT)).toFixed(1)}px, 0)`,
        }}
      >
        {/* Top Alignment Row (explicit height: 220px) */}
        <div
          style={{
            height: 220,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
          }}
        >
          <OpticalTitle
            words={[
              { text: 'Every', color: C30.text },
              { text: 'decision.', color: C30.navy },
            ]}
            frame={frame}
            startFrame={B30.s4Start}
            fontSize={186}
            align="left"
            staggerFrames={5}
            durationFrames={26}
          />
          <div
            style={{
              backgroundColor: C30.selected,
              color: C30.navy,
              padding: '22px 44px',
              borderRadius: 99,
              fontSize: 44,
              fontWeight: 700,
              marginBottom: 14,
            }}
          >
            Recommend staff · Coordinate exhibitor booths
          </div>
        </div>

        {/* Two Large, Clean, Zero-Noise Candidate Cards (explicit height: 600px) */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 76 }}>
          {candidates.map((person, idx) => {
            const isSelected = idx === 0 && selected;
            const cIn = prog4(frame, B30.s4CardsIn - 10 + idx * 8, B30.s4CardsIn + 22 + idx * 8, EASE_V4.appleOut);
            return (
              <div
                key={person.id}
                className="v30-elev-hero"
                style={{
                  height: 600,
                  boxSizing: 'border-box',
                  backgroundColor: isSelected ? C30.selectedCard : C30.surface,
                  borderRadius: 38,
                  border: `${isSelected ? 5 : 2.5}px solid ${isSelected ? C30.cobalt : C30.border}`,
                  padding: '76px 76px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  opacity: cIn * (idx === 1 && selected ? 0.62 : 1),
                  transform: `translate3d(0, ${lerp4(60, 0, cIn).toFixed(1)}px, 0) scale(${
                    isSelected ? lerp4(1.0, 1.015, selectPop).toFixed(4) : '1'
                  })`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 42 }}>
                  <StaffAvatar
                    memberId={person.id}
                    size={168}
                    ringColor={isSelected ? C30.cobalt : '#FFFFFF'}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 66, fontWeight: 700, color: C30.text, letterSpacing: '-0.02em' }}>
                      {person.name}
                    </div>
                    <div style={{ fontSize: 48, fontWeight: 600, color: isSelected ? C30.navy : C30.textSec, marginTop: 8 }}>
                      {person.role}
                    </div>
                  </div>
                  {/* Authentic eFlow Radio Indicator */}
                  <div
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: 999,
                      border: `5px solid ${isSelected ? C30.cobalt : '#B8C5DF'}`,
                      backgroundColor: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {isSelected && (
                      <div style={{ width: 32, height: 32, borderRadius: 999, backgroundColor: C30.cobalt }} />
                    )}
                  </div>
                </div>

                {/* Single Concise Reason */}
                <div
                  style={{
                    fontSize: 52,
                    lineHeight: 1.4,
                    color: C30.text,
                    fontWeight: 500,
                    paddingTop: 36,
                    borderTop: `2px solid ${isSelected ? 'rgba(0, 115, 234, 0.22)' : C30.borderSoft}`,
                  }}
                >
                  {person.reason}
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean Task Owner Confirmation Bar (explicit height: 248px + mathematical grid columns) */}
        <div
          className="v30-elev-soft"
          style={{
            height: 248,
            boxSizing: 'border-box',
            backgroundColor: C30.surface,
            borderRadius: 30,
            border: `2.5px solid ${C30.border}`,
            borderLeft: `16px solid ${C30.groupViolet}`,
            padding: '0 64px',
            display: 'grid',
            gridTemplateColumns: '1fr 780px 480px',
            alignItems: 'center',
            gap: 48,
            opacity: cardsT,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
            <span style={{ fontSize: 58, fontWeight: 700, color: C30.text }}>
              Coordinate exhibitor booths
            </span>
          </div>

          {/* Target Owner Cell (x = 2245..3025; avatar top-left: x = 2290, y = 1426) */}
          <div
            style={{
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              gap: 28,
              backgroundColor: avatarLanded ? '#F2F7FF' : C30.subtle,
              border: `2.5px ${avatarLanded ? 'solid' : 'dashed'} ${avatarLanded ? C30.cobalt : '#BAC6DF'}`,
              borderRadius: 22,
              padding: '0 44px',
              width: 780,
              height: 140,
            }}
          >
            {avatarLanded ? (
              <>
                <StaffAvatar memberId="maria" size={92} ringColor={C30.cobalt} />
                <span style={{ fontSize: 52, fontWeight: 700, color: C30.text }}>Maria Santos</span>
              </>
            ) : (
              <span style={{ fontSize: 46, fontWeight: 600, color: C30.textMuted }}>
                Owner · Awaiting confirmation
              </span>
            )}
          </div>

          {/* Authentic Confirm Owner Primary Action (x = 3074..3554, center = [3314, 1472]) */}
          <div
            style={{
              boxSizing: 'border-box',
              width: 480,
              height: 124,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: confirmed ? C30.statusComplete : selected ? C30.navy : '#CBD5E1',
              color: '#FFFFFF',
              fontSize: 48,
              fontWeight: 700,
              borderRadius: 20,
              transform: `scale(${(1 - clickPress * 0.045).toFixed(4)})`,
              whiteSpace: 'nowrap',
            }}
          >
            {confirmed ? 'Confirmed ✓' : 'Confirm owner'}
          </div>
        </div>
      </div>

      {/* Flying Portrait Avatar moving physically from Card 1 -> Owner Cell */}
      {frame >= B30.s4AvatarFlight && !avatarLanded && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            transform: `translate3d(${avX.toFixed(1)}px, ${avY.toFixed(1)}px, 0)`,
            zIndex: 60,
          }}
        >
          <StaffAvatar memberId="maria" size={Math.round(avSize)} ringColor={C30.cobalt} />
        </div>
      )}

      {/* Smooth Editorial Cursor */}
      <EditorialCursor
        x={curX}
        y={curY}
        pressing={Math.max(0, clickPress)}
        opacity={prog4(frame, B30.s4CardsIn + 10, B30.s4CardsIn + 22, EASE_V4.linear) * curFadeOut}
      />
    </AbsoluteFill>
  );
};
