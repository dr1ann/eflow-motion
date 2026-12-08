import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { EFLOW_TOKENS, V4_BEATS, V4_HEIGHT, V4_WIDTH } from './timeline';
import { EASE_V4, PageCam4K, lerp4, prog4, quadBezier4 } from './PageCam4K';
import { OpticalTitle, matchCutInsetClip } from './OpticalTitle';

/* -------------------------------------------------------------------------- */
/*  ACT I (0.00–3.30s): "What if complexity... became clarity?"               */
/*  Midnight Navy kinetic complexity -> Match-Cut Daylight Aperture           */
/* -------------------------------------------------------------------------- */

const COMPLEXITY_STREAMS = [
  { y: 170, dir: 1, speed: 340, opacity: 0.11, items: ['Proposal_v4_FINAL.pdf', '14 unassigned tasks', 'Schedule conflict · Q1', 'Who owns walkthrough?', 'Budget pending'] },
  { y: 390, dir: -1, speed: 420, opacity: 0.14, items: ['Scope_revision_03.docx', 'Missing subtasks', 'Approval thread (19)', 'Deadline unconfirmed', 'Draft workplan'] },
  { y: 630, dir: 1, speed: 290, opacity: 0.08, items: ['Email chain · Re: Site', 'Spreadsheet_copy_2.xlsx', 'Waiting on lead', 'Unstructured phases', 'Notes_Jan.pdf'] },
  { y: 1470, dir: -1, speed: 360, opacity: 0.09, items: ['Phase 2 staffing?', 'Manual copy-paste', 'Version mismatch', 'Overdue milestone', 'Attachment_final2.pdf'] },
  { y: 1720, dir: 1, speed: 440, opacity: 0.13, items: ['Crew booking TBD', 'Untracked dependencies', 'Office handoff', 'Split across 6 tools', 'Status unclear'] },
  { y: 1940, dir: -1, speed: 310, opacity: 0.10, items: ['Proposal_clean.pdf', 'Pending confirmation', 'Checklist scattered', 'Timeline drift', 'Re-entry needed'] },
];

export const Act1Opening: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame > V4_BEATS.planHit + 14) return null;

  // Massive piano chord at f65 slices open the dark complexity into architectural daylight
  const sliceT = prog4(frame, V4_BEATS.complexitySwell, V4_BEATS.complexitySwell + 36, EASE_V4.morph);
  const clarityT = prog4(frame, V4_BEATS.clarityReveal - 14, V4_BEATS.clarityReveal + 24, EASE_V4.appleOut);
  const ruleT = prog4(frame, V4_BEATS.clarityHold - 10, V4_BEATS.clarityHold + 24, EASE_V4.appleOut);
  const driftT = prog4(frame, 0, V4_BEATS.complexitySwell + 24, EASE_V4.linear);

  // Aperture grows from a razor-crisp centered cobalt line into full 4K daylight canvas
  const apertureClip = matchCutInsetClip(
    { x: 420, y: V4_HEIGHT / 2 - 4, w: V4_WIDTH - 840, h: 8, r: 4 },
    sliceT,
    V4_WIDTH,
    V4_HEIGHT,
  );

  // Crisp exit scale push right into Act II at f198
  const exitToAct2 = prog4(frame, V4_BEATS.planHit - 14, V4_BEATS.planHit + 8, EASE_V4.morph);

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: EFLOW_TOKENS.midnight }}>
      {/* LAYER A: Midnight Navy Complexity World (Frame 0 immediately looks art-directed) */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(65% 65% at 50% 48%, #131F49 0%, #0A1028 66%, #060918 100%)',
          transform: `scale(${lerp4(1.0, 1.07, sliceT).toFixed(4)})`,
        }}
      >
        {/* Subtle Horizontal Typographic Complexity Streams */}
        {COMPLEXITY_STREAMS.map((stream, si) => {
          const shift = stream.dir * lerp4(-220, stream.speed, driftT);
          return (
            <div
              key={si}
              style={{
                position: 'absolute',
                top: stream.y,
                left: -500,
                display: 'flex',
                gap: 72,
                whiteSpace: 'nowrap',
                transform: `translate3d(${shift.toFixed(1)}px, 0, 0)`,
                opacity: stream.opacity * (1 - sliceT * 0.9),
              }}
            >
              {[...stream.items, ...stream.items].map((txt, idx) => (
                <span
                  key={`${si}-${idx}`}
                  style={{
                    fontSize: 48,
                    fontWeight: 500,
                    letterSpacing: '-0.02em',
                    color: '#C8DAFF',
                    padding: '14px 30px',
                    borderRadius: 14,
                    border: '1px solid rgba(180, 205, 255, 0.24)',
                  }}
                >
                  {txt}
                </span>
              ))}
            </div>
          );
        })}

        {/* Radial Focus Vignette keeping center monumentally clean */}
        <AbsoluteFill
          style={{
            background:
              'radial-gradient(52% 42% at 50% 50%, rgba(10, 16, 40, 0.92) 0%, rgba(10, 16, 40, 0.45) 60%, rgba(6, 9, 24, 0.15) 100%)',
          }}
        />

        {/* Monumental Opening Typography: "What if complexity..." */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `translate3d(0, ${lerp4(0, -140, sliceT).toFixed(1)}px, 0)`,
            opacity: 1 - prog4(frame, V4_BEATS.complexitySwell + 4, V4_BEATS.complexitySwell + 20, EASE_V4.linear),
          }}
        >
          <div
            style={{
              fontSize: 30,
              fontWeight: 600,
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: '#7EA9FF',
              marginBottom: 42,
              opacity: lerp4(0.85, 1, prog4(frame, 0, 18, EASE_V4.appleOut)),
            }}
          >
            Work shouldn’t feel tangled
          </div>
          <OpticalTitle
            words={[
              { text: 'What', color: '#FFFFFF' },
              { text: 'if', color: '#FFFFFF' },
              { text: 'complexity...', color: '#9CC1FF' },
            ]}
            frame={frame}
            startFrame={-10}
            mode="optical-chars"
            fontSize={216}
            staggerFrames={2}
            durationFrames={34}
          />
        </div>
      </AbsoluteFill>

      {/* Luminous Cobalt Cut-Edge Flash during the exact aperture opening (f65-f88) */}
      {frame >= V4_BEATS.complexitySwell - 4 && frame <= V4_BEATS.complexitySwell + 26 && (
        <div
          style={{
            position: 'absolute',
            left: 420,
            right: 420,
            top: V4_HEIGHT / 2 - 4,
            height: 8,
            borderRadius: 99,
            backgroundColor: EFLOW_TOKENS.cobalt,
            opacity:
              prog4(frame, V4_BEATS.complexitySwell - 4, V4_BEATS.complexitySwell + 2, EASE_V4.snapOut) *
              (1 - prog4(frame, V4_BEATS.complexitySwell + 6, V4_BEATS.complexitySwell + 22, EASE_V4.linear)),
          }}
        />
      )}

      {/* LAYER B: Architectural Daylight Clarity World (revealed through expanding Match-Cut Aperture) */}
      {frame >= V4_BEATS.complexitySwell && (
        <AbsoluteFill
          style={{
            backgroundColor: EFLOW_TOKENS.canvas,
            clipPath: apertureClip,
            WebkitClipPath: apertureClip,
          }}
        >
          {/* Subtle Architectural Hairline Grid */}
          <AbsoluteFill
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(0, 0, 107, 0.032) 2px, transparent 2px), linear-gradient(to bottom, rgba(0, 0, 107, 0.032) 2px, transparent 2px)',
              backgroundSize: '240px 240px',
              opacity: clarityT,
              transform: `scale(${lerp4(1.06, 1.0, clarityT).toFixed(4)})`,
            }}
          />

          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${lerp4(1.0, 1.12, exitToAct2).toFixed(4)})`,
              opacity: 1 - exitToAct2,
            }}
          >
            <div style={{ position: 'relative' }}>
              <OpticalTitle
                words={[
                  { text: 'became', color: EFLOW_TOKENS.text },
                  { text: 'clarity?', color: EFLOW_TOKENS.cobalt },
                ]}
                frame={frame}
                startFrame={V4_BEATS.complexitySwell + 10}
                mode="masked-words"
                fontSize={248}
                letterSpacingEnd={-0.042}
                staggerFrames={6}
                durationFrames={34}
              />

              {/* Crisp architectural underline beneath "clarity?" */}
              <div
                style={{
                  position: 'absolute',
                  right: 12,
                  bottom: -32,
                  height: 10,
                  width: 810,
                  borderRadius: 99,
                  background: `linear-gradient(90deg, ${EFLOW_TOKENS.navy} 0%, ${EFLOW_TOKENS.cobalt} 100%)`,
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
/*  ACT II (3.30–6.18s): "Every plan. Every task. Every decision."            */
/*  Three radically different visual scales, angles, and compositions!        */
/* -------------------------------------------------------------------------- */

export const Act2ValueMontage: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < V4_BEATS.planHit - 8 || frame > V4_BEATS.meetStart + 20) return null;

  const isBeatA = frame < V4_BEATS.taskHit;
  const isBeatB = frame >= V4_BEATS.taskHit && frame < V4_BEATS.decisionHit;
  const isBeatC = frame >= V4_BEATS.decisionHit;

  const enterA = prog4(frame, V4_BEATS.planHit - 6, V4_BEATS.planHit + 16, EASE_V4.appleOut);
  const enterC = prog4(frame, V4_BEATS.decisionHit, V4_BEATS.decisionHit + 24, EASE_V4.morph);

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: EFLOW_TOKENS.canvas }}>
      {/* ============ BEAT 2A (f198-f278): "Every plan." — Full-Bleed Oblique 3D PageCam4K ============ */}
      {isBeatA && (
        <AbsoluteFill style={{ opacity: enterA }}>
          <PageCam4K
            src="v4/ui/desktop-table-staffed.png"
            pageW={1600}
            pageH={1000}
            frame={frame}
            background="#F0F4FB"
            dof={{ band: 'top', heightPx: 640, strength: 10 }}
            keys={[
              { frame: V4_BEATS.planHit - 6, cx: 740, cy: 480, zoom: 2.55, rotX: 19, rotY: -15, rotZ: -2.5, persp: 2400 },
              { frame: V4_BEATS.taskHit, cx: 920, cy: 560, zoom: 2.85, rotX: 14, rotY: -10, rotZ: -1.5, persp: 2400 },
            ]}
          />

          {/* Seamless Full-Frame Radial Scrim (zero rectangular edge seam) */}
          <AbsoluteFill
            style={{
              background:
                'radial-gradient(62% 58% at 14% 92%, rgba(245, 247, 252, 0.99) 0%, rgba(245, 247, 252, 0.92) 44%, rgba(245, 247, 252, 0) 78%)',
              pointerEvents: 'none',
            }}
          />
          <div style={{ position: 'absolute', left: 170, bottom: 165 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                marginBottom: 26,
                opacity: prog4(frame, V4_BEATS.planHit + 4, V4_BEATS.planHit + 22, EASE_V4.appleOut),
              }}
            >
              <span style={{ width: 64, height: 8, borderRadius: 99, backgroundColor: EFLOW_TOKENS.groupBlue }} />
              <span style={{ fontSize: 32, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: EFLOW_TOKENS.textSecondary }}>
                Structured Project Phases
              </span>
            </div>
            <OpticalTitle
              words={[
                { text: 'Every', color: EFLOW_TOKENS.text },
                { text: 'plan.', color: EFLOW_TOKENS.cobalt },
              ]}
              frame={frame}
              startFrame={V4_BEATS.planHit}
              fontSize={224}
              align="left"
              staggerFrames={4}
              durationFrames={26}
            />
          </div>
        </AbsoluteFill>
      )}

      {/* ============ BEAT 2B (f278-f318): "Every task." — Dark/Light Horizontal Split + Extreme Macro ============ */}
      {isBeatB && (
        <AbsoluteFill>
          {/* Upper Midnight Navy Cinema Band (dramatic visual contrast against Beat 2A) */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 820,
              backgroundColor: EFLOW_TOKENS.midnight,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 190px',
              zIndex: 5,
            }}
          >
            <OpticalTitle
              words={[
                { text: 'Every', color: '#FFFFFF' },
                { text: 'task.', color: EFLOW_TOKENS.cobaltBright },
              ]}
              frame={frame}
              startFrame={V4_BEATS.taskHit}
              fontSize={224}
              align="left"
              staggerFrames={3}
              durationFrames={20}
            />
            <div
              style={{
                textAlign: 'right',
                opacity: prog4(frame, V4_BEATS.taskHit + 6, V4_BEATS.taskHit + 22, EASE_V4.appleOut),
              }}
            >
              <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#8CB4FF' }}>
                Nested Subtasks &amp; Live Status
              </div>
              <div style={{ fontSize: 44, fontWeight: 500, color: '#D7E4FF', marginTop: 14 }}>
                Confirm site scope → Walk the site
              </div>
            </div>
          </div>

          {/* Lower 62%: Extreme Macro Close-Up cleanly framing Confirm site scope + nested Walk the site */}
          <div
            style={{
              position: 'absolute',
              top: 820,
              left: 0,
              right: 0,
              bottom: 0,
              overflow: 'hidden',
              borderTop: `6px solid ${EFLOW_TOKENS.cobalt}`,
            }}
          >
            <PageCam4K
              src="v4/ui/desktop-table-staffed.png"
              pageW={1600}
              pageH={1000}
              frame={frame}
              background="#FFFFFF"
              keys={[
                { frame: V4_BEATS.taskHit, cx: 880, cy: 375, zoom: 2.85, rotX: 0, rotY: 0, rotZ: 0 },
                { frame: V4_BEATS.decisionHit, cx: 960, cy: 405, zoom: 3.12, rotX: 0, rotY: 0, rotZ: 0 },
              ]}
            />
          </div>
        </AbsoluteFill>
      )}

      {/* ============ BEAT 2C (f318-f371): "Every decision." — Editorial Spotlight on Real Staffing Advisory ============ */}
      {isBeatC && (
        <AbsoluteFill
          style={{
            backgroundColor: '#EDF1FA',
            clipPath: matchCutInsetClip({ x: 0, y: 820, w: V4_WIDTH, h: 1340, r: 0 }, enterC, V4_WIDTH, V4_HEIGHT),
            WebkitClipPath: matchCutInsetClip({ x: 0, y: 820, w: V4_WIDTH, h: 1340, r: 0 }, enterC, V4_WIDTH, V4_HEIGHT),
          }}
        >
          {/* Left-Center: Elevated Macro Framing of Real Recommend Staff Dialog */}
          <div
            style={{
              position: 'absolute',
              left: 160,
              top: '50%',
              width: 2120,
              transform: `translate3d(${lerp4(-110, 0, enterC).toFixed(1)}px, -50%, 0) perspective(3400px) rotateY(${lerp4(11, 5, enterC).toFixed(2)}deg)`,
            }}
          >
            <div
              className="v4-modal-elevation"
              style={{
                borderRadius: 34,
                overflow: 'hidden',
                border: `2px solid ${EFLOW_TOKENS.border}`,
                backgroundColor: '#FFFFFF',
              }}
            >
              <Img
                src={staticFile('v4/ui/staffing-dialog-real.png')}
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
          </div>

          {/* Right Editorial Column: Stacked Monumental Typography */}
          <div
            style={{
              position: 'absolute',
              right: 170,
              top: '50%',
              width: 1220,
              transform: 'translateY(-50%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: 32,
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 16,
                backgroundColor: '#FFFFFF',
                border: `2px solid ${EFLOW_TOKENS.border}`,
                padding: '16px 32px',
                borderRadius: 99,
                fontSize: 30,
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: EFLOW_TOKENS.navy,
              }}
            >
              <span style={{ width: 16, height: 16, borderRadius: 99, backgroundColor: EFLOW_TOKENS.cobalt }} />
              Human-Confirmed Staffing
            </div>
            <OpticalTitle
              words={[
                { text: 'Every', color: EFLOW_TOKENS.text },
                { text: 'decision.', color: EFLOW_TOKENS.navy },
              ]}
              frame={frame}
              startFrame={V4_BEATS.decisionHit + 2}
              fontSize={218}
              align="left"
              staggerFrames={4}
              durationFrames={24}
            />
            <div
              style={{
                fontSize: 46,
                lineHeight: 1.45,
                color: EFLOW_TOKENS.textSecondary,
                fontWeight: 500,
                maxWidth: 1020,
                opacity: prog4(frame, V4_BEATS.decisionHit + 14, V4_BEATS.decisionHit + 34, EASE_V4.appleOut),
              }}
            >
              Advisory rankings built on real skills and current office workload.
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  ACT III (6.18–9.40s): "Meet eFlow." + Real Oversized Import PDF Flow      */
/* -------------------------------------------------------------------------- */

export const Act3MeetEFlow: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < V4_BEATS.meetStart - 8 || frame > V4_BEATS.transformStart + 18) return null;

  const portalT = prog4(frame, V4_BEATS.meetStart, V4_BEATS.meetStart + 22, EASE_V4.morph);
  const logoT = prog4(frame, V4_BEATS.meetStart + 4, V4_BEATS.meetStart + 30, EASE_V4.appleOut);
  const modalRiseT = prog4(frame, V4_BEATS.meetStart + 2, V4_BEATS.meetStart + 34, EASE_V4.appleOut);

  // Proposal PDF curved Bezier flight landing dead-center in the real Choose PDF box on f478
  const flightT = prog4(frame, V4_BEATS.pdfFlightStart, V4_BEATS.pdfAttachHit, EASE_V4.cam);
  const [pdfX, pdfY] = quadBezier4([2960, -280], [2680, 360], [1935, 875], flightT);
  const pdfRot = lerp4(-10, 0, flightT);
  const pdfScale = lerp4(1.08, 0.88, flightT);
  const attached = frame >= V4_BEATS.pdfAttachHit;

  // Smooth zoom push after attachment building straight into Act IV transformation
  const attachT = prog4(frame, V4_BEATS.pdfAttachHit, V4_BEATS.pdfAttachHit + 18, EASE_V4.snapOut);
  const pushInT = prog4(frame, V4_BEATS.pdfAttachHit + 8, V4_BEATS.transformStart + 6, EASE_V4.cam);
  const modalScale = lerp4(0.95, 1.0, modalRiseT) * lerp4(1.0, 1.13, pushInT);

  // Clean progress bar motion across the real .pdf-import-current banner (f478 -> f564)
  const barSweep = prog4(frame, V4_BEATS.pdfAttachHit + 4, V4_BEATS.transformStart, EASE_V4.cam);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: EFLOW_TOKENS.canvas,
        clipPath: `inset(${lerp4(100, 0, portalT).toFixed(2)}% 0% 0% 0%)`,
        WebkitClipPath: `inset(${lerp4(100, 0, portalT).toFixed(2)}% 0% 0% 0%)`,
        overflow: 'hidden',
      }}
    >
      {/* Editorial Top Lockup: "Meet [eFlow]." */}
      <div
        style={{
          position: 'absolute',
          top: 112,
          left: 0,
          right: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 44,
          opacity: logoT * (1 - prog4(frame, V4_BEATS.processingPeak, V4_BEATS.transformStart, EASE_V4.appleOut) * 0.7),
          transform: `translate3d(0, ${lerp4(44, 0, logoT).toFixed(1)}px, 0)`,
        }}
      >
        <span
          style={{
            fontSize: 146,
            fontWeight: 700,
            letterSpacing: '-0.036em',
            color: EFLOW_TOKENS.text,
            lineHeight: 1,
          }}
        >
          Meet
        </span>
        <Img
          src={staticFile('brand/eflow-navy.svg')}
          style={{ height: 126, width: 'auto', transform: 'translateY(6px)' }}
        />
        <span
          style={{
            fontSize: 146,
            fontWeight: 700,
            color: EFLOW_TOKENS.cobalt,
            marginLeft: -32,
            lineHeight: 1,
          }}
        >
          .
        </span>
      </div>

      {/* Oversized, Razor-Sharp REAL Captured ProjectPdfImportPanel */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: attached ? 420 : 340,
          width: 2140,
          transformOrigin: 'center center',
          transform: `translate3d(-50%, ${lerp4(130, 0, modalRiseT).toFixed(1)}px, 0) scale(${modalScale.toFixed(4)})`,
          opacity: modalRiseT,
        }}
      >
        <div
          className="v4-modal-elevation"
          style={{
            borderRadius: 34,
            overflow: 'hidden',
            border: `2px solid ${attached ? '#A9C8FA' : EFLOW_TOKENS.border}`,
            backgroundColor: '#FFFFFF',
            position: 'relative',
          }}
        >
          {!attached ? (
            <Img
              src={staticFile('v4/ui/import-choose-real.png')}
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          ) : (
            <div style={{ position: 'relative', opacity: Math.min(1, attachT * 1.4) }}>
              <Img
                src={staticFile('v4/ui/import-processing-real.png')}
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
              {/* Single crisp animated progress sweep aligned cleanly inside the real .pdf-import-current bar */}
              <div
                style={{
                  position: 'absolute',
                  left: 68,
                  right: 68,
                  bottom: 210,
                  height: 10,
                  borderRadius: '0 0 24px 24px',
                  backgroundColor: '#E8EFFB',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${lerp4(22, 100, barSweep).toFixed(1)}%`,
                    backgroundColor: EFLOW_TOKENS.navy,
                    borderRadius: 99,
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tactile Editorial Proposal PDF Document gliding into the real Choose PDF dropzone */}
      {frame >= V4_BEATS.pdfFlightStart && !attached && (
        <div
          className="v4-doc-elevation"
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: 820,
            backgroundColor: '#FFFFFF',
            borderRadius: 26,
            border: `3px solid ${EFLOW_TOKENS.cobalt}`,
            padding: '38px 44px',
            transform: `translate3d(${pdfX.toFixed(1)}px, ${pdfY.toFixed(1)}px, 0) rotate(${pdfRot.toFixed(
              2,
            )}deg) scale(${pdfScale.toFixed(4)})`,
            opacity: prog4(frame, V4_BEATS.pdfFlightStart, V4_BEATS.pdfFlightStart + 14, EASE_V4.linear),
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <span
                style={{
                  backgroundColor: EFLOW_TOKENS.navy,
                  color: '#FFFFFF',
                  fontSize: 22,
                  fontWeight: 800,
                  padding: '9px 16px',
                  borderRadius: 10,
                  letterSpacing: '0.04em',
                }}
              >
                PDF
              </span>
              <span style={{ fontSize: 34, fontWeight: 700, color: EFLOW_TOKENS.text }}>
                Community Garden Pilot.pdf
              </span>
            </div>
            <span style={{ fontSize: 24, fontWeight: 600, color: EFLOW_TOKENS.textMuted }}>1.4 MB</span>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 24,
              backgroundColor: EFLOW_TOKENS.subtle,
              borderRadius: 16,
              padding: '22px 26px',
              fontSize: 24,
              lineHeight: 1.55,
              color: EFLOW_TOKENS.textSecondary,
            }}
          >
            <div>
              <div style={{ fontWeight: 700, color: EFLOW_TOKENS.groupBlue }}>1. Plan the pilot</div>
              <div>• Confirm site scope</div>
              <div>• Walk the site</div>
            </div>
            <div>
              <div style={{ fontWeight: 700, color: EFLOW_TOKENS.groupViolet }}>2. Prepare launch</div>
              <div>• Schedule the build</div>
              <div>• Book the volunteer crew</div>
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
