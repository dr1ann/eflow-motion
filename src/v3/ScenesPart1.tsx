import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { BEATS, PALETTE } from './timeline';
import { EASE, lerp, prog, quadBezier } from './easing';
import { KineticHeadline, MaskedCaption } from './KineticType';

/* -------------------------------------------------------------------------- */
/*  SCENE 1 (0.00–3.32s): "What if complexity... became clarity?"             */
/* -------------------------------------------------------------------------- */

interface ChaosChip {
  label: string;
  tag: string;
  x: number;
  y: number;
  rot: number;
  blur: number;
  exitX: number;
  exitY: number;
  scale: number;
}

const CHAOS_CHIPS: ChaosChip[] = [
  {
    label: 'Proposal_v4_FINAL_edit2.pdf',
    tag: 'Unstructured',
    x: 150,
    y: 170,
    rot: -4.2,
    blur: 2.2,
    exitX: -480,
    exitY: -220,
    scale: 0.96,
  },
  {
    label: '14 unassigned tasks',
    tag: 'Pending',
    x: 1350,
    y: 195,
    rot: 3.6,
    blur: 1.8,
    exitX: 520,
    exitY: -180,
    scale: 0.98,
  },
  {
    label: 'Who owns site walkthrough?',
    tag: 'Thread · 18 replies',
    x: 185,
    y: 780,
    rot: 2.8,
    blur: 2.6,
    exitX: -520,
    exitY: 260,
    scale: 0.94,
  },
  {
    label: 'Waiting for prerequisite check',
    tag: 'Blocked',
    x: 1295,
    y: 775,
    rot: -3.1,
    blur: 2.0,
    exitX: 540,
    exitY: 240,
    scale: 0.96,
  },
];

export const Scene1Opening: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame > BEATS.s2Start + 20) return null;

  const clarityT = prog(frame, BEATS.clarityHit, BEATS.clarityHit + 36, EASE.appleOut);
  const chaosExitT = prog(frame, BEATS.clarityHit - 4, BEATS.clarityHit + 24, EASE.whipIn);
  const ruleT = prog(frame, BEATS.underlineDraw, BEATS.underlineDraw + 32, EASE.appleOut);
  const exitToS2 = prog(frame, BEATS.s2Start - 16, BEATS.s2Start + 14, EASE.morph);

  // Subtle ambient daylight drift
  const driftT = prog(frame, 0, BEATS.s2Start, EASE.linear);

  // Subtle architectural daylight sky wash (Notion 2925 editorial restraint)
  const skyOpacity = lerp(0.32, 0.52, clarityT) * (1 - exitToS2 * 0.6);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.canvas,
        overflow: 'hidden',
        opacity: 1 - prog(frame, BEATS.s2Start + 2, BEATS.s2Start + 18, EASE.linear),
      }}
    >
      {/* Subtle Architectural Daylight Atmosphere */}
      <div
        style={{
          position: 'absolute',
          inset: -120,
          background:
            'radial-gradient(62% 58% at 74% 24%, rgba(0, 115, 234, 0.085) 0%, rgba(123, 97, 255, 0.03) 42%, rgba(245, 245, 242, 0) 76%)',
          opacity: skyOpacity,
          transform: `translate3d(${lerp(0, -45, driftT)}px, ${lerp(0, 20, driftT)}px, 0)`,
        }}
      />

      {/* Faint Architectural Hairline Grid that crystallizes on clarityHit */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(to right, rgba(10, 16, 40, 0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(10, 16, 40, 0.032) 1px, transparent 1px)',
          backgroundSize: '120px 120px',
          opacity: lerp(0, 0.72, clarityT) * (1 - exitToS2),
          transform: `scale(${lerp(1.04, 1.0, clarityT)})`,
        }}
      />

      {/* Peripheral Work-Complexity Fragments (whip-clear on BEATS.clarityHit) */}
      {CHAOS_CHIPS.map((chip, i) => {
        const enterT = prog(frame, 6 + i * 7, 42 + i * 7, EASE.appleOut);
        const floatY = Math.sin(driftT * Math.PI * 2 + i * 1.6) * 9;
        const floatX = Math.cos(driftT * Math.PI * 1.5 + i * 1.1) * 7;
        const tx = chip.x + floatX + lerp(0, chip.exitX, chaosExitT);
        const ty = chip.y + lerp(36, 0, enterT) + floatY + lerp(0, chip.exitY, chaosExitT);
        const op = lerp(0, 0.82, enterT) * (1 - chaosExitT);
        const blur = chip.blur + lerp(0, 10, chaosExitT);

        return (
          <div
            key={chip.label}
            className="v3-shadow-card"
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${(
                chip.rot + lerp(0, chip.rot * 2.2, chaosExitT)
              ).toFixed(2)}deg) scale(${chip.scale})`,
              opacity: op,
              filter: `blur(${blur.toFixed(1)}px)`,
              backgroundColor: '#FFFFFF',
              border: `1px solid ${PALETTE.border}`,
              borderRadius: 14,
              padding: '14px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              whiteSpace: 'nowrap',
            }}
          >
            <div
              style={{
                width: 9,
                height: 9,
                borderRadius: 99,
                backgroundColor: i % 2 === 0 ? '#D97706' : '#94A3B8',
              }}
            />
            <span style={{ fontSize: 19, fontWeight: 600, color: PALETTE.inkBody }}>{chip.label}</span>
            <span
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: PALETTE.inkMuted,
                backgroundColor: '#F1F5F9',
                borderRadius: 99,
                padding: '4px 10px',
              }}
            >
              {chip.tag}
            </span>
          </div>
        );
      })}

      {/* Editorial Kinetic Centerpiece */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `translate3d(${lerp(0, -140, exitToS2).toFixed(1)}px, ${lerp(0, -24, exitToS2).toFixed(1)}px, 0) scale(${lerp(1, 0.94, exitToS2).toFixed(4)})`,
        }}
      >
        {/* Line 1: "What if complexity..." */}
        <div
          style={{
            transform: `translate3d(0, ${lerp(42, -12, clarityT).toFixed(1)}px, 0)`,
          }}
        >
          <KineticHeadline
            words={[
              { text: 'What' },
              { text: 'if' },
              { text: 'complexity...', color: lerp(0, 1, clarityT) > 0.5 ? '#475569' : PALETTE.ink },
            ]}
            frame={frame}
            startFrame={10}
            staggerFrames={6}
            durationFrames={40}
            fontSize={106}
            baseColor={PALETTE.ink}
            baseWeight={700}
          />
        </div>

        {/* Line 2: "became clarity?" */}
        <div style={{ marginTop: 14, position: 'relative' }}>
          <KineticHeadline
            words={[
              { text: 'became', color: PALETTE.ink },
              { text: 'clarity?', color: PALETTE.cobalt },
            ]}
            frame={frame}
            startFrame={BEATS.clarityHit}
            staggerFrames={6}
            durationFrames={34}
            fontSize={114}
            baseWeight={700}
          />

          {/* Crisp Cobalt Architectural Rule drawing on BEATS.underlineDraw */}
          <div
            style={{
              position: 'absolute',
              right: 4,
              bottom: -16,
              height: 6,
              width: 382,
              borderRadius: 99,
              backgroundColor: PALETTE.cobalt,
              transformOrigin: 'left center',
              transform: `scaleX(${ruleT.toFixed(4)})`,
              opacity: ruleT > 0.01 ? 1 : 0,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  SCENE 2 (3.32–6.88s): "Every plan. Every task. Every decision."           */
/* -------------------------------------------------------------------------- */

export const Scene2ProductValue: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < BEATS.s2Start - 16 || frame > BEATS.s3Start + 22) return null;

  const enterT = prog(frame, BEATS.s2Start - 14, BEATS.s2Start + 22, EASE.appleOut);
  const beat2T = prog(frame, BEATS.taskHit, BEATS.taskHit + 30, EASE.snapOut);
  const beat3T = prog(frame, BEATS.decisionHit, BEATS.decisionHit + 32, EASE.snapOut);
  const exitToS3 = prog(frame, BEATS.s3Start - 18, BEATS.s3Start + 18, EASE.morph);

  // Beat 1 internal timeline animation
  const planBar1 = prog(frame, BEATS.s2Start + 10, BEATS.s2Start + 52, EASE.appleOut);
  const planBar2 = prog(frame, BEATS.s2Start + 22, BEATS.s2Start + 64, EASE.appleOut);

  // Beat 2 internal subtask expansion
  const subtaskUnfold = prog(frame, BEATS.taskHit + 12, BEATS.taskHit + 34, EASE.appleOut);

  // Beat 3 internal dependency selection + confirmation
  const checkClickT = prog(frame, BEATS.decisionHit + 26, BEATS.decisionHit + 42, EASE.snapOut);
  const saveClickT = prog(frame, BEATS.decisionHit + 50, BEATS.decisionHit + 64, EASE.snapOut);
  const savePress =
    prog(frame, BEATS.decisionHit + 46, BEATS.decisionHit + 52, EASE.snapOut) -
    prog(frame, BEATS.decisionHit + 52, BEATS.decisionHit + 59, EASE.appleOut);

  // Which phase is active (0: plan, 1: task, 2: decision)
  const activeStep = frame >= BEATS.decisionHit ? 2 : frame >= BEATS.taskHit ? 1 : 0;

  // Vertical carousel track inside the right-hand macro studio viewport
  const trackOffsetY = lerp(0, -560, beat2T) + lerp(0, -560, beat3T);

  const stageOpacity =
    prog(frame, BEATS.s2Start - 12, BEATS.s2Start + 4, EASE.linear) *
    (1 - prog(frame, BEATS.s3Start + 2, BEATS.s3Start + 18, EASE.linear));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.canvas,
        opacity: stageOpacity,
        overflow: 'hidden',
      }}
    >
      {/* Subtle architectural cobalt/violet ambient shift */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(58% 60% at ${lerp(76, 68, beat3T)}% 50%, rgba(0, 115, 234, 0.065) 0%, rgba(245, 245, 242, 0) 72%)`,
        }}
      />

      {/* Asymmetric 2-Column Editorial Composition */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          padding: '0 112px',
          gap: 88,
          transform: `translate3d(${lerp(90, 0, enterT) + lerp(0, -90, exitToS3)}px, 0, 0) scale(${lerp(1, 0.94, exitToS3).toFixed(4)})`,
        }}
      >
        {/* LEFT COLUMN: Rhythmic Kinetic Phrases */}
        <div style={{ width: 650, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 36 }}>
          {/* Progress Accent Rail (physically continues from Scene 1's cobalt rule) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {[0, 1, 2].map((idx) => {
              const isActive = activeStep === idx;
              const isPast = activeStep > idx;
              return (
                <div
                  key={idx}
                  style={{
                    height: 5,
                    width: isActive ? 54 : 18,
                    borderRadius: 99,
                    backgroundColor: isActive
                      ? idx === 2
                        ? PALETTE.navy
                        : idx === 1
                          ? PALETTE.violet
                          : PALETTE.cobalt
                      : isPast
                        ? '#94A3B8'
                        : '#D6DEED',
                  }}
                />
              );
            })}
            <span
              style={{
                marginLeft: 8,
                fontSize: 15,
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: PALETTE.inkMuted,
              }}
            >
              {activeStep === 0 ? '01 · Structure' : activeStep === 1 ? '02 · Ownership' : '03 · Alignment'}
            </span>
          </div>

          {/* Stacked Typographic Ladder */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {/* "Every plan." */}
            <div
              style={{
                opacity: activeStep === 0 ? 1 : 0.24,
                transform: `translate3d(${activeStep === 0 ? 0 : -8}px, 0, 0)`,
              }}
            >
              <KineticHeadline
                words={[
                  { text: 'Every', color: PALETTE.ink },
                  { text: 'plan.', color: PALETTE.cobalt },
                ]}
                frame={frame}
                startFrame={BEATS.s2Start}
                staggerFrames={5}
                durationFrames={30}
                fontSize={86}
                align="left"
              />
            </div>

            {/* "Every task." */}
            <div
              style={{
                opacity: frame < BEATS.taskHit ? 0 : activeStep === 1 ? 1 : 0.24,
                transform: `translate3d(${activeStep === 1 ? 0 : -8}px, 0, 0)`,
              }}
            >
              <KineticHeadline
                words={[
                  { text: 'Every', color: PALETTE.ink },
                  { text: 'task.', color: PALETTE.violet },
                ]}
                frame={frame}
                startFrame={BEATS.taskHit}
                staggerFrames={4}
                durationFrames={26}
                fontSize={86}
                align="left"
              />
            </div>

            {/* "Every decision." */}
            <div
              style={{
                opacity: frame < BEATS.decisionHit ? 0 : activeStep === 2 ? 1 : 0.24,
                transform: `translate3d(${activeStep === 2 ? 0 : -8}px, 0, 0)`,
              }}
            >
              <KineticHeadline
                words={[
                  { text: 'Every', color: PALETTE.ink },
                  { text: 'decision.', color: PALETTE.navy },
                ]}
                frame={frame}
                startFrame={BEATS.decisionHit}
                staggerFrames={4}
                durationFrames={28}
                fontSize={86}
                align="left"
              />
            </div>
          </div>

          {/* Subtle Editorial Sub-note */}
          <MaskedCaption
            frame={frame}
            startFrame={BEATS.s2Start + 14}
            style={{ fontSize: 22, lineHeight: 1.45, color: PALETTE.inkMuted, maxWidth: 460, fontWeight: 500 }}
          >
            Working together, in one crisp operational rhythm.
          </MaskedCaption>
        </div>

        {/* RIGHT COLUMN: Oversized Macro Product Stage (Continuous Vertical Morph) */}
        <div
          style={{
            flex: 1,
            height: 540,
            overflow: 'hidden',
            position: 'relative',
            borderRadius: 28,
            backgroundColor: '#EDF1F8',
            border: `1px solid ${PALETTE.border}`,
            padding: 36,
          }}
          className="v3-shadow-hero"
        >
          <div
            style={{
              transform: `translate3d(0, ${trackOffsetY.toFixed(1)}px, 0)`,
              display: 'flex',
              flexDirection: 'column',
              gap: 92,
            }}
          >
            {/* ---- ARTIFACT 1: EVERY PLAN (Phase Structure & Schedule) ---- */}
            <div
              style={{
                height: 468,
                backgroundColor: '#FFFFFF',
                borderRadius: 22,
                border: `1px solid ${PALETTE.border}`,
                padding: '34px 36px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
              className="v3-shadow-card"
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: PALETTE.inkMuted, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                    Project Phases
                  </div>
                  <div style={{ fontSize: 30, fontWeight: 700, color: PALETTE.ink, marginTop: 4 }}>
                    Community Garden Pilot
                  </div>
                </div>
                <div
                  style={{
                    fontSize: 15,
                    fontWeight: 600,
                    color: PALETTE.navy,
                    backgroundColor: PALETTE.cobaltSoft,
                    padding: '8px 16px',
                    borderRadius: 99,
                  }}
                >
                  2 phases · 4 items
                </div>
              </div>

              {/* Phase 1 Bar */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                <div
                  style={{
                    borderLeft: `6px solid ${PALETTE.cobalt}`,
                    backgroundColor: '#F8FAFF',
                    borderRadius: '0 14px 14px 0',
                    padding: '20px 24px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <span style={{ fontSize: 22, fontWeight: 700, color: PALETTE.cobalt }}>Plan the pilot</span>
                    <span style={{ fontSize: 15, fontWeight: 600, color: PALETTE.inkMuted }}>Jan 10, 2027</span>
                  </div>
                  <div style={{ height: 10, backgroundColor: '#E2EAF6', borderRadius: 99, overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        width: `${(planBar1 * 62).toFixed(1)}%`,
                        backgroundColor: PALETTE.cobalt,
                        borderRadius: 99,
                      }}
                    />
                  </div>
                </div>

                {/* Phase 2 Bar */}
                <div
                  style={{
                    borderLeft: `6px solid ${PALETTE.violet}`,
                    backgroundColor: '#FAF8FF',
                    borderRadius: '0 14px 14px 0',
                    padding: '20px 24px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <span style={{ fontSize: 22, fontWeight: 700, color: PALETTE.violet }}>Prepare launch</span>
                    <span style={{ fontSize: 15, fontWeight: 600, color: PALETTE.inkMuted }}>Jan 16, 2027</span>
                  </div>
                  <div style={{ height: 10, backgroundColor: '#EAE4FB', borderRadius: 99, overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        marginLeft: '32%',
                        width: `${(planBar2 * 64).toFixed(1)}%`,
                        backgroundColor: PALETTE.violet,
                        borderRadius: 99,
                      }}
                    />
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: PALETTE.inkMuted, fontWeight: 600 }}>
                <span>Schedule starts 01/11/2027</span>
                <span>Synced to Main table & Gantt</span>
              </div>
            </div>

            {/* ---- ARTIFACT 2: EVERY TASK (Macro Row + Live Expanding Subtask) ---- */}
            <div
              style={{
                height: 468,
                backgroundColor: '#FFFFFF',
                borderRadius: 22,
                border: `1px solid ${PALETTE.border}`,
                padding: '34px 36px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: 20,
              }}
              className="v3-shadow-card"
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: PALETTE.cobalt }} />
                <span style={{ fontSize: 20, fontWeight: 700, color: PALETTE.cobalt }}>Plan the pilot</span>
              </div>

              {/* Oversized Macro Task Card */}
              <div
                style={{
                  border: `1.5px solid ${PALETTE.border}`,
                  borderLeft: `7px solid ${PALETTE.cobalt}`,
                  borderRadius: 16,
                  overflow: 'hidden',
                  backgroundColor: '#FFFFFF',
                }}
              >
                <div
                  style={{
                    padding: '26px 28px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderBottom: `1px solid ${PALETTE.borderSoft}`,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 9,
                        backgroundColor: PALETTE.cobaltSoft,
                        color: PALETTE.cobalt,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transform: `rotate(${lerp(0, 90, subtaskUnfold).toFixed(1)}deg)`,
                      }}
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M5 3L9.5 7L5 11" stroke="#0073EA" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div>
                      <div style={{ fontSize: 27, fontWeight: 700, color: PALETTE.ink }}>Confirm site scope</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8 }}>
                        <span
                          style={{
                            width: 28,
                            height: 28,
                            borderRadius: 99,
                            backgroundColor: '#E3ECFF',
                            color: PALETTE.navy,
                            fontSize: 12,
                            fontWeight: 700,
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          SC
                        </span>
                        <span style={{ fontSize: 17, fontWeight: 600, color: PALETTE.inkBody }}>Site Coordinator</span>
                        <span style={{ fontSize: 16, color: PALETTE.inkMuted }}>· Jan 10, 2027</span>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span
                      style={{
                        backgroundColor: PALETTE.cobaltSoft,
                        color: PALETTE.cobalt,
                        fontSize: 16,
                        fontWeight: 700,
                        padding: '8px 16px',
                        borderRadius: 99,
                      }}
                    >
                      To do
                    </span>
                    <span
                      style={{
                        backgroundColor: PALETTE.highBg,
                        color: PALETTE.highText,
                        fontSize: 16,
                        fontWeight: 700,
                        padding: '8px 16px',
                        borderRadius: 99,
                        transform: `scale(${lerp(0.84, 1, subtaskUnfold).toFixed(3)})`,
                      }}
                    >
                      High
                    </span>
                  </div>
                </div>

                {/* Live Unfolding Nested Subtask */}
                <div
                  style={{
                    maxHeight: `${lerp(0, 96, subtaskUnfold).toFixed(1)}px`,
                    opacity: subtaskUnfold,
                    overflow: 'hidden',
                    backgroundColor: '#F8FAFD',
                  }}
                >
                  <div
                    style={{
                      padding: '22px 28px 22px 62px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span style={{ color: PALETTE.cobalt, fontSize: 22, fontWeight: 700 }}>↳</span>
                      <span style={{ fontSize: 22, fontWeight: 600, color: PALETTE.inkBody }}>Walk the site</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                      <span style={{ fontSize: 15, fontWeight: 600, color: PALETTE.inkMuted }}>Site Coordinator</span>
                      <span
                        style={{
                          fontSize: 14,
                          fontWeight: 700,
                          color: PALETTE.navy,
                          backgroundColor: '#E8EFFB',
                          padding: '6px 14px',
                          borderRadius: 99,
                        }}
                      >
                        To do
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ---- ARTIFACT 3: EVERY DECISION (Live Planner Dependency Approval) ---- */}
            <div
              style={{
                height: 468,
                backgroundColor: '#FFFFFF',
                borderRadius: 22,
                border: `1px solid ${PALETTE.border}`,
                padding: '32px 36px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
              className="v3-shadow-card"
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ width: 10, height: 10, borderRadius: 99, backgroundColor: PALETTE.violet }} />
                    <span style={{ fontSize: 17, fontWeight: 700, color: PALETTE.violet }}>Prepare launch</span>
                  </div>
                  <div style={{ fontSize: 28, fontWeight: 700, color: PALETTE.ink, marginTop: 4 }}>
                    Schedule the build
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8 }}>
                    <span
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: 99,
                        backgroundColor: '#ECE8FF',
                        color: '#4C1D95',
                        fontSize: 11,
                        fontWeight: 800,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      BL
                    </span>
                    <span style={{ fontSize: 15, fontWeight: 600, color: PALETTE.inkMuted }}>
                      Build Lead · Due Jan 16, 2027
                    </span>
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        backgroundColor: PALETTE.medBg,
                        color: PALETTE.medText,
                        padding: '3px 10px',
                        borderRadius: 99,
                      }}
                    >
                      Medium
                    </span>
                  </div>
                </div>

                {/* Live Dependency Pill */}
                <div
                  style={{
                    fontSize: 16,
                    fontWeight: 700,
                    padding: '10px 18px',
                    borderRadius: 12,
                    backgroundColor: saveClickT > 0.5 ? '#E6EDFF' : '#F1F5F9',
                    color: saveClickT > 0.5 ? PALETTE.navy : PALETTE.inkMuted,
                    border: `1.5px solid ${saveClickT > 0.5 ? '#BACBFF' : PALETTE.border}`,
                  }}
                >
                  {saveClickT > 0.5 ? 'Waiting for 1 task' : 'Depends on ▾'}
                </div>
              </div>

              {/* Authentic Dependencies Popover */}
              <div
                style={{
                  borderRadius: 16,
                  border: `1.5px solid ${PALETTE.border}`,
                  backgroundColor: '#F9FBFF',
                  padding: '22px 24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 16,
                }}
              >
                <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: PALETTE.inkMuted }}>
                  Prerequisite Task
                </div>

                {/* Checkbox Row */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: checkClickT > 0.5 ? '#EDF5FF' : '#FFFFFF',
                    border: `1.5px solid ${checkClickT > 0.5 ? PALETTE.cobalt : PALETTE.border}`,
                    borderRadius: 12,
                    padding: '16px 20px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: 7,
                        backgroundColor: checkClickT > 0.5 ? PALETTE.cobalt : '#FFFFFF',
                        border: `2px solid ${checkClickT > 0.5 ? PALETTE.cobalt : '#94A3B8'}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#FFFFFF',
                        fontSize: 15,
                        fontWeight: 800,
                      }}
                    >
                      {checkClickT > 0.5 ? '✓' : ''}
                    </div>
                    <div>
                      <div style={{ fontSize: 20, fontWeight: 700, color: PALETTE.ink }}>Confirm site scope</div>
                      <div style={{ fontSize: 14, color: PALETTE.inkMuted, marginTop: 2 }}>Plan the pilot · Due Jan 10, 2027</div>
                    </div>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 700, color: PALETTE.highText, backgroundColor: PALETTE.highBg, padding: '5px 12px', borderRadius: 99 }}>
                    High
                  </span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <div
                    style={{
                      backgroundColor: PALETTE.navy,
                      color: '#FFFFFF',
                      fontSize: 16,
                      fontWeight: 700,
                      padding: '12px 24px',
                      borderRadius: 11,
                      transform: `scale(${(1 - savePress * 0.045).toFixed(4)})`,
                    }}
                  >
                    {saveClickT > 0.5 ? '✓ Dependencies saved' : 'Save dependencies'}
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
/*  SCENE 3 (6.88–9.53s): "Meet eFlow." + Source-Verified Import PDF          */
/* -------------------------------------------------------------------------- */

export const Scene3MeetEFlow: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < BEATS.s3Start - 16 || frame > BEATS.s4Start + 20) return null;

  const enterT = prog(frame, BEATS.s3Start - 10, BEATS.s3Start + 32, EASE.appleOut);
  const logoT = prog(frame, BEATS.s3Start + 4, BEATS.s3Start + 34, EASE.appleOut);

  // Proposal PDF curved Bezier flight into the exact center of the dropzone landing on BEATS.pdfDrop (f479)
  const pdfFlightT = prog(frame, BEATS.pdfDrop - 30, BEATS.pdfDrop + 4, EASE.appleOut);
  const [pdfX, pdfY] = quadBezier([1240, -140], [1080, 210], [680, 472], pdfFlightT);
  const pdfRot = lerp(-9, 0, pdfFlightT);
  const pdfScale = lerp(1.06, 0.92, pdfFlightT);
  const pdfDropped = frame >= BEATS.pdfDrop;

  // Tactile drop compression right on BEATS.pdfDrop
  const dropBounce =
    prog(frame, BEATS.pdfDrop, BEATS.pdfDrop + 8, EASE.snapOut) -
    prog(frame, BEATS.pdfDrop + 8, BEATS.pdfDrop + 20, EASE.appleOut);

  // Attach highlight & Import button trigger on BEATS.pdfAttached (f533)
  const attachT = prog(frame, BEATS.pdfDrop + 2, BEATS.pdfDrop + 20, EASE.appleOut);
  const triggerT = prog(frame, BEATS.pdfAttached, BEATS.pdfAttached + 22, EASE.snapOut);
  const btnPress =
    prog(frame, BEATS.pdfAttached - 4, BEATS.pdfAttached + 3, EASE.snapOut) -
    prog(frame, BEATS.pdfAttached + 3, BEATS.pdfAttached + 12, EASE.appleOut);

  // Seamless spatial expansion straight into Scene 4 workspace
  const morphToS4 = prog(frame, BEATS.s4Start - 14, BEATS.s4Start + 14, EASE.morph);
  const sceneOpacity =
    prog(frame, BEATS.s3Start - 12, BEATS.s3Start + 6, EASE.linear) *
    (1 - prog(frame, BEATS.s4Start + 2, BEATS.s4Start + 16, EASE.linear));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.canvas,
        opacity: sceneOpacity,
        overflow: 'hidden',
      }}
    >
      {/* Clean Editorial Top Band: "Meet [eFlow logo]." */}
      <div
        style={{
          position: 'absolute',
          top: 72,
          left: 0,
          right: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 24,
          transform: `translate3d(0, ${lerp(28, 0, logoT) + lerp(0, -48, morphToS4)}px, 0)`,
          opacity: logoT * (1 - morphToS4),
        }}
      >
        <span
          style={{
            fontSize: 72,
            fontWeight: 700,
            letterSpacing: '-0.035em',
            color: PALETTE.ink,
            lineHeight: 1,
          }}
        >
          Meet
        </span>
        <Img
          src={staticFile('brand/eflow-navy.svg')}
          style={{
            height: 64,
            width: 'auto',
            transform: 'translateY(3px)',
          }}
        />
        <span
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: PALETTE.cobalt,
            marginLeft: -16,
            lineHeight: 1,
          }}
        >
          .
        </span>
      </div>

      {/* Oversized, Source-Verified eFlow Import PDF Composer */}
      <div
        className="v3-shadow-hero"
        style={{
          position: 'absolute',
          left: '50%',
          top: 204,
          width: 1180,
          backgroundColor: '#FFFFFF',
          borderRadius: lerp(26, 18, morphToS4),
          border: `1.5px solid ${PALETTE.border}`,
          padding: '38px 44px 40px',
          transform: `translate3d(-50%, ${lerp(80, 0, enterT) + lerp(0, -40, morphToS4)}px, 0) scale(${(
            lerp(0.95, 1, enterT) *
            (1 - dropBounce * 0.012) *
            lerp(1, 1.32, morphToS4)
          ).toFixed(4)})`,
          opacity: enterT,
        }}
      >
        {/* Modal Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: 24,
            borderBottom: `1px solid ${PALETTE.borderSoft}`,
          }}
        >
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: PALETTE.cobalt, letterSpacing: '0.07em', textTransform: 'uppercase' }}>
              AI Project Decomposer
            </div>
            <div style={{ fontSize: 30, fontWeight: 700, color: PALETTE.ink, marginTop: 4 }}>
              Import PDF into Community Garden Pilot
            </div>
          </div>
          <div
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: PALETTE.inkMuted,
              backgroundColor: '#F4F6FA',
              padding: '8px 16px',
              borderRadius: 99,
            }}
          >
            PDF up to 20 MB
          </div>
        </div>

        {/* Source-Verified Real Controls Row (ProjectPdfImportPanel.tsx) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '260px 1fr 1fr',
            gap: 20,
            marginTop: 26,
          }}
        >
          {/* Schedule starts * */}
          <div
            style={{
              backgroundColor: '#F8FAFD',
              border: `1px solid ${PALETTE.border}`,
              borderRadius: 14,
              padding: '14px 18px',
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 700, color: PALETTE.inkMuted }}>Schedule starts *</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: PALETTE.ink, marginTop: 6 }}>01/11/2027</div>
          </div>

          {/* Choose people during import */}
          <div
            style={{
              backgroundColor: '#F5F9FF',
              border: `1.5px solid #B8D7FA`,
              borderRadius: 14,
              padding: '14px 18px',
              display: 'flex',
              alignItems: 'flex-start',
              gap: 12,
            }}
          >
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: 6,
                backgroundColor: PALETTE.cobalt,
                color: '#FFFFFF',
                fontSize: 14,
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: 2,
                flexShrink: 0,
              }}
            >
              ✓
            </div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: PALETTE.ink }}>Choose people during import</div>
              <div style={{ fontSize: 13, color: PALETTE.inkMuted, marginTop: 3, lineHeight: 1.35 }}>
                Assign eligible office members by skills & workload
              </div>
            </div>
          </div>

          {/* Add subtasks */}
          <div
            style={{
              backgroundColor: '#F5F9FF',
              border: `1.5px solid #B8D7FA`,
              borderRadius: 14,
              padding: '14px 18px',
              display: 'flex',
              alignItems: 'flex-start',
              gap: 12,
            }}
          >
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: 6,
                backgroundColor: PALETTE.cobalt,
                color: '#FFFFFF',
                fontSize: 14,
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: 2,
                flexShrink: 0,
              }}
            >
              ✓
            </div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: PALETTE.ink }}>Add subtasks</div>
              <div style={{ fontSize: 13, color: PALETTE.inkMuted, marginTop: 3, lineHeight: 1.35 }}>
                Include source steps and practical preparation
              </div>
            </div>
          </div>
        </div>

        {/* Generous Dropzone */}
        <div
          style={{
            marginTop: 26,
            height: 210,
            borderRadius: 18,
            border: `2px ${pdfDropped ? 'solid' : 'dashed'} ${pdfDropped ? PALETTE.cobalt : '#B9C7DE'}`,
            backgroundColor: pdfDropped ? '#F2F8FF' : '#FAFBFD',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            padding: '0 32px',
          }}
        >
          {!pdfDropped ? (
            <div style={{ textAlign: 'center', opacity: lerp(1, 0.35, pdfFlightT) }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: PALETTE.inkBody }}>
                Drop your project proposal PDF here
              </div>
              <div style={{ fontSize: 15, color: PALETTE.inkMuted, marginTop: 6 }}>
                or click <span style={{ color: PALETTE.cobalt, fontWeight: 700 }}>Choose PDF</span> to import tasks & phases
              </div>
            </div>
          ) : (
            <div
              style={{
                width: '100%',
                maxWidth: 740,
                backgroundColor: '#FFFFFF',
                borderRadius: 16,
                border: `1.5px solid #B8D7FA`,
                padding: '20px 26px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                transform: `scale(${lerp(0.96, 1, attachT).toFixed(4)})`,
              }}
              className="v3-shadow-card"
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                <div
                  style={{
                    width: 52,
                    height: 60,
                    borderRadius: 11,
                    backgroundColor: '#EEF4FF',
                    border: `1.5px solid #BCD4FA`,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: PALETTE.navy,
                    fontWeight: 800,
                    fontSize: 13,
                  }}
                >
                  PDF
                </div>
                <div>
                  <div style={{ fontSize: 23, fontWeight: 700, color: PALETTE.ink }}>
                    Community Garden Pilot.pdf
                  </div>
                  <div style={{ fontSize: 15, color: PALETTE.inkMuted, marginTop: 4 }}>
                    4 pages · 1.4 MB · Work table detected
                  </div>
                </div>
              </div>

              <div
                style={{
                  backgroundColor: PALETTE.successBg,
                  color: PALETTE.successText,
                  fontSize: 15,
                  fontWeight: 700,
                  padding: '8px 16px',
                  borderRadius: 99,
                }}
              >
                ✓ Attached
              </div>
            </div>
          )}
        </div>

        {/* Bottom Action Bar */}
        <div
          style={{
            marginTop: 26,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* Real product extraction confirmation on trigger (zero fake loading spinner!) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, opacity: triggerT }}>
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 99,
                backgroundColor: PALETTE.cobalt,
              }}
            />
            <span style={{ fontSize: 17, fontWeight: 700, color: PALETTE.navy }}>
              Found 2 groups · 2 tasks · 2 subtasks — building Main table
            </span>
          </div>

          <div
            style={{
              backgroundColor: pdfDropped ? PALETTE.navy : '#CBD5E1',
              color: '#FFFFFF',
              fontSize: 19,
              fontWeight: 700,
              padding: '15px 34px',
              borderRadius: 13,
              transform: `scale(${(1 - btnPress * 0.045).toFixed(4)})`,
            }}
          >
            {triggerT > 0.3 ? 'Decomposing proposal →' : 'Import PDF'}
          </div>
        </div>
      </div>

      {/* Gliding Proposal PDF Sheet (visible during flight before settling into the dropzone) */}
      {frame >= BEATS.pdfDrop - 30 && !pdfDropped && (
        <div
          className="v3-shadow-float"
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: 560,
            backgroundColor: '#FFFFFF',
            borderRadius: 18,
            border: `1.5px solid ${PALETTE.cobalt}`,
            padding: '22px 26px',
            transform: `translate3d(${pdfX.toFixed(1)}px, ${pdfY.toFixed(1)}px, 0) rotate(${pdfRot.toFixed(2)}deg) scale(${pdfScale.toFixed(4)})`,
            opacity: prog(frame, BEATS.pdfDrop - 30, BEATS.pdfDrop - 18, EASE.linear),
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span
                style={{
                  backgroundColor: PALETTE.navy,
                  color: '#FFFFFF',
                  fontSize: 12,
                  fontWeight: 800,
                  padding: '5px 9px',
                  borderRadius: 7,
                }}
              >
                PDF
              </span>
              <span style={{ fontSize: 20, fontWeight: 700, color: PALETTE.ink }}>Community Garden Pilot.pdf</span>
            </div>
            <span style={{ fontSize: 13, fontWeight: 600, color: PALETTE.inkMuted }}>1.4 MB</span>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 12,
              backgroundColor: '#F8FAFD',
              borderRadius: 11,
              padding: '12px 14px',
              fontSize: 13,
              color: PALETTE.inkMuted,
              lineHeight: 1.5,
            }}
          >
            <div>
              <div style={{ fontWeight: 700, color: PALETTE.cobalt }}>1. Plan the pilot</div>
              <div>• Confirm site scope</div>
              <div>• Walk the site</div>
            </div>
            <div>
              <div style={{ fontWeight: 700, color: PALETTE.violet }}>2. Prepare launch</div>
              <div>• Schedule the build</div>
              <div>• Book the volunteer crew</div>
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
