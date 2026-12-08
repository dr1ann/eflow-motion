import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import '../v30s/v30s.css';

/**
 * High-resolution authentic eFlow Vibe Main Table for "Ormoc MSME Trade Fair"
 * (rendered at 1600x1000 @ 2x = 3200x2000 for razor-sharp PageCam4K 3D oblique zoom in Scene 2).
 *
 * Preserves the exact visual architecture of the approved V4 3-second oblique shot
 * (authentic Vibe table grid, crisp borders, tabs, toolbar, nested subtasks, real avatars,
 * native status blocks, due dates, priorities & progress bars) with workspace sidebar removed.
 */
export const OrmocMainTableScreen: React.FC = () => {
  const AvatarStack = ({ imgs, label }: { imgs: string[]; label: string }) => (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <div style={{ display: 'inline-flex', alignItems: 'center' }}>
        {imgs.map((src, i) => (
          <div
            key={src}
            style={{
              width: 28,
              height: 28,
              borderRadius: 999,
              overflow: 'hidden',
              border: '2px solid #FFFFFF',
              marginLeft: i === 0 ? 0 : -8,
              boxShadow: '0 1px 3px rgba(10,16,40,0.16)',
            }}
          >
            <Img src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 18%' }} />
          </div>
        ))}
      </div>
      <span style={{ fontSize: 13.5, fontWeight: 500, color: '#161B35', whiteSpace: 'nowrap' }}>{label}</span>
    </div>
  );

  const StatusCell = ({ label, bg }: { label: string; bg: string }) => (
    <div
      style={{
        height: 36,
        width: 146,
        borderRadius: 6,
        backgroundColor: bg,
        color: '#FFFFFF',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 13,
        fontWeight: 600,
      }}
    >
      {label}
    </div>
  );

  const gridCols = '44px 1fr 195px 180px 140px 115px 180px';

  return (
    <AbsoluteFill
      className="v30-root"
      style={{
        backgroundColor: '#FFFFFF',
        fontFamily: "'Figtree30', 'Figtree', sans-serif",
        color: '#161B35',
        padding: '34px 52px 44px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
      }}
    >
      {/* Clean Project Header (NO workspace sidebar!) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 30, fontWeight: 700, color: '#161B35', letterSpacing: '-0.025em' }}>
            Ormoc MSME Trade Fair
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ display: 'inline-flex' }}>
              {['v30s/avatars/maria.jpg', 'v30s/avatars/daniel.jpg', 'v30s/avatars/elena.jpg', 'v30s/avatars/marco.jpg'].map((src, i) => (
                <div key={src} style={{ width: 30, height: 30, borderRadius: 999, overflow: 'hidden', border: '2px solid #fff', marginLeft: i === 0 ? 0 : -8 }}>
                  <Img src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ))}
            </div>
            <span style={{ fontSize: 13, fontWeight: 500, color: '#5E6B85' }}>LEDIPO · May 2027</span>
          </div>
        </div>

        {/* Authentic Vibe View Tabs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 26, borderBottom: '1px solid #E2E8F4', paddingBottom: 10, fontSize: 14, fontWeight: 500, color: '#5E6B85' }}>
          <span style={{ color: '#00006B', fontWeight: 700, borderBottom: '2.5px solid #00006B', paddingBottom: 10, marginBottom: -11 }}>
            Main table
          </span>
          <span>Board</span>
          <span>Gantt</span>
          <span>Calendar</span>
          <span>Project Dashboard</span>
        </div>

        {/* Clean Action Toolbar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 4 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ backgroundColor: '#00006B', color: '#FFFFFF', fontSize: 13, fontWeight: 600, padding: '8px 16px', borderRadius: 7 }}>
              New task
            </div>
            <div style={{ border: '1px solid #D6DEED', borderRadius: 7, padding: '7px 14px', fontSize: 13, color: '#8491A8', width: 200 }}>
              Search tasks
            </div>
            <div style={{ border: '1px solid #E2E8F4', borderRadius: 7, padding: '7px 12px', fontSize: 13, color: '#505C77' }}>
              All statuses
            </div>
            <div style={{ border: '1px solid #E2E8F4', borderRadius: 7, padding: '7px 12px', fontSize: 13, color: '#505C77' }}>
              All people
            </div>
          </div>
          <div style={{ border: '1px solid #D6DEED', borderRadius: 7, padding: '7px 14px', fontSize: 13, fontWeight: 600, color: '#505C77' }}>
            + New group
          </div>
        </div>
      </div>

      {/* GROUP 1: Event Planning (#579BFC) — Hero Focus Area of Oblique PageCam4K! */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 4 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ color: '#579BFC', fontSize: 15, fontWeight: 700 }}>⌄</span>
          <span style={{ color: '#579BFC', fontSize: 18, fontWeight: 700 }}>Event Planning</span>
          <span style={{ color: '#7986A0', fontSize: 13, fontWeight: 500 }}>3 tasks · 1 subtask</span>
        </div>

        <div style={{ border: '1px solid #D6DEED', borderLeft: '6px solid #579BFC', borderRadius: 8, overflow: 'hidden', backgroundColor: '#FFFFFF' }}>
          {/* Header Row */}
          <div style={{ display: 'grid', gridTemplateColumns: gridCols, alignItems: 'center', height: 38, backgroundColor: '#FAFBFD', borderBottom: '1px solid #D6DEED', fontSize: 12.5, fontWeight: 600, color: '#5E6B85' }}>
            <div />
            <div style={{ paddingLeft: 14, borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center' }}>Task</div>
            <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>People</div>
            <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Status</div>
            <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Schedule</div>
            <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Priority</div>
            <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Progress</div>
          </div>

          {/* Parent Row 1: Finalize event requirements */}
          <div style={{ display: 'grid', gridTemplateColumns: gridCols, alignItems: 'center', height: 52, borderBottom: '1px solid #E2E8F4' }}>
            <div style={{ display: 'flex', justifyContent: 'center', color: '#8A97B0', fontWeight: 700 }}>···</div>
            <div style={{ paddingLeft: 14, borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', gap: 10, fontSize: 14.5, fontWeight: 600 }}>
              <span style={{ color: '#505C77', fontSize: 13 }}>⌄</span>
              <span>Finalize event requirements</span>
            </div>
            <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <AvatarStack imgs={['v30s/avatars/maria.jpg', 'v30s/avatars/daniel.jpg', 'v30s/avatars/elena.jpg']} label="Maria +2" />
            </div>
            <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <StatusCell label="In Progress" bg="#F4AE36" />
            </div>
            <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13.5, color: '#39435B' }}>
              May 04, 2027
            </div>
            <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13.5, fontWeight: 700, color: '#C92A3A' }}>
              High
            </div>
            <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
              <div style={{ width: 76, height: 8, borderRadius: 99, backgroundColor: '#E8EEF8', overflow: 'hidden' }}>
                <div style={{ width: '65%', height: '100%', backgroundColor: '#00B97D' }} />
              </div>
              <span style={{ fontSize: 12.5, color: '#505C77', fontWeight: 600 }}>1/2 steps</span>
            </div>
          </div>

          {/* Recessed Nested Subtask Table (Exact Vibe nested border treatment!) */}
          <div style={{ backgroundColor: '#F6F8FC', padding: '12px 24px 14px 56px', borderBottom: '1px solid #E2E8F4' }}>
            <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #D6DEED', borderLeft: '4px solid #579BFC', borderRadius: 6, overflow: 'hidden', maxWidth: 1120 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 185px 180px 140px 115px', height: 32, backgroundColor: '#FAFBFD', borderBottom: '1px solid #E6ECF7', fontSize: 12, fontWeight: 600, color: '#6E7B96' }}>
                <div style={{ paddingLeft: 14, borderRight: '1px solid #E6ECF7', display: 'flex', alignItems: 'center' }}>Subtask</div>
                <div style={{ borderRight: '1px solid #E6ECF7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>People</div>
                <div style={{ borderRight: '1px solid #E6ECF7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Status</div>
                <div style={{ borderRight: '1px solid #E6ECF7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Schedule</div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Priority</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 185px 180px 140px 115px', height: 46 }}>
                <div style={{ paddingLeft: 14, borderRight: '1px solid #E6ECF7', display: 'flex', alignItems: 'center', fontSize: 14, fontWeight: 500 }}>
                  Prepare venue checklist
                </div>
                <div style={{ borderRight: '1px solid #E6ECF7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <AvatarStack imgs={['v30s/avatars/maria.jpg', 'v30s/avatars/marco.jpg']} label="Maria +1" />
                </div>
                <div style={{ borderRight: '1px solid #E6ECF7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <StatusCell label="Completed" bg="#00B97D" />
                </div>
                <div style={{ borderRight: '1px solid #E6ECF7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: '#39435B' }}>
                  May 02, 2027
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: '#C92A3A' }}>
                  High
                </div>
              </div>
            </div>
          </div>

          {/* Parent Row 2: Identify participating MSMEs */}
          <div style={{ display: 'grid', gridTemplateColumns: gridCols, alignItems: 'center', height: 48, borderBottom: '1px solid #E2E8F4' }}>
            <div style={{ display: 'flex', justifyContent: 'center', color: '#8A97B0', fontWeight: 700 }}>···</div>
            <div style={{ paddingLeft: 32, borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', fontSize: 14.5, fontWeight: 600 }}>
              Identify participating MSMEs
            </div>
            <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <AvatarStack imgs={['v30s/avatars/daniel.jpg', 'v30s/avatars/elena.jpg']} label="Daniel +1" />
            </div>
            <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <StatusCell label="In Progress" bg="#F4AE36" />
            </div>
            <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13.5, color: '#39435B' }}>
              May 09, 2027
            </div>
            <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13.5, fontWeight: 700, color: '#C92A3A' }}>
              High
            </div>
            <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12.5, color: '#5E6B85' }}>
              Active
            </div>
          </div>

          {/* Group Footer Summary Row */}
          <div style={{ height: 34, backgroundColor: '#FAFBFD', padding: '0 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12, color: '#6E7B96' }}>
            <span>3 tasks · Event Planning</span>
            <span>On schedule</span>
          </div>
        </div>
      </div>

      {/* GROUP 2: Event Implementation (#8B6BE8) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ color: '#8B6BE8', fontSize: 15, fontWeight: 700 }}>⌄</span>
          <span style={{ color: '#8B6BE8', fontSize: 18, fontWeight: 700 }}>Event Implementation</span>
          <span style={{ color: '#7986A0', fontSize: 13, fontWeight: 500 }}>3 tasks · 1 subtask</span>
        </div>

        <div style={{ border: '1px solid #D6DEED', borderLeft: '6px solid #8B6BE8', borderRadius: 8, overflow: 'hidden', backgroundColor: '#FFFFFF' }}>
          <div style={{ display: 'grid', gridTemplateColumns: gridCols, alignItems: 'center', height: 36, backgroundColor: '#FAFBFD', borderBottom: '1px solid #D6DEED', fontSize: 12.5, fontWeight: 600, color: '#5E6B85' }}>
            <div />
            <div style={{ paddingLeft: 14, borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center' }}>Task</div>
            <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>People</div>
            <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Status</div>
            <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Schedule</div>
            <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Priority</div>
            <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Progress</div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: gridCols, alignItems: 'center', height: 50, borderBottom: '1px solid #E2E8F4' }}>
            <div style={{ display: 'flex', justifyContent: 'center', color: '#8A97B0', fontWeight: 700 }}>···</div>
            <div style={{ paddingLeft: 14, borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', gap: 10, fontSize: 14.5, fontWeight: 600 }}>
              <span style={{ color: '#505C77', fontSize: 13 }}>⌄</span>
              <span>Coordinate exhibitor booths</span>
            </div>
            <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <AvatarStack imgs={['v30s/avatars/maria.jpg', 'v30s/avatars/daniel.jpg', 'v30s/avatars/elena.jpg']} label="Maria +2" />
            </div>
            <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <StatusCell label="To Do" bg="#579BFC" />
            </div>
            <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13.5, color: '#39435B' }}>
              May 18, 2027
            </div>
            <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13.5, fontWeight: 700, color: '#9E740E' }}>
              Medium
            </div>
            <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
              <div style={{ width: 76, height: 8, borderRadius: 99, backgroundColor: '#E8EEF8', overflow: 'hidden' }}>
                <div style={{ width: '40%', height: '100%', backgroundColor: '#579BFC' }} />
              </div>
              <span style={{ fontSize: 12.5, color: '#505C77', fontWeight: 600 }}>Staffed</span>
            </div>
          </div>

          <div style={{ backgroundColor: '#F6F8FC', padding: '10px 24px 12px 56px', borderBottom: '1px solid #E2E8F4' }}>
            <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #D6DEED', borderLeft: '4px solid #8B6BE8', borderRadius: 6, overflow: 'hidden', maxWidth: 1120 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 185px 180px 140px 115px', height: 42 }}>
                <div style={{ paddingLeft: 14, borderRight: '1px solid #E6ECF7', display: 'flex', alignItems: 'center', fontSize: 13.5, fontWeight: 500 }}>
                  Assign booth slots
                </div>
                <div style={{ borderRight: '1px solid #E6ECF7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <AvatarStack imgs={['v30s/avatars/maria.jpg', 'v30s/avatars/daniel.jpg']} label="Maria +1" />
                </div>
                <div style={{ borderRight: '1px solid #E6ECF7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <StatusCell label="To Do" bg="#579BFC" />
                </div>
                <div style={{ borderRight: '1px solid #E6ECF7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: '#39435B' }}>
                  May 16, 2027
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: '#9E740E' }}>
                  Medium
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: gridCols, alignItems: 'center', height: 46 }}>
            <div style={{ display: 'flex', justifyContent: 'center', color: '#8A97B0', fontWeight: 700 }}>···</div>
            <div style={{ paddingLeft: 32, borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', fontSize: 14.5, fontWeight: 600 }}>
              Organize promotional activities
            </div>
            <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <AvatarStack imgs={['v30s/avatars/elena.jpg', 'v30s/avatars/daniel.jpg']} label="Elena +1" />
            </div>
            <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <StatusCell label="Scheduled" bg="#6E7F9F" />
            </div>
            <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13.5, color: '#39435B' }}>
              May 20, 2027
            </div>
            <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13.5, fontWeight: 700, color: '#9E740E' }}>
              Medium
            </div>
            <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12.5, color: '#5E6B85' }}>
              Lead confirmed
            </div>
          </div>
        </div>
      </div>

      {/* GROUP 3: Post-Event Evaluation (#00B97D) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 4 }}>
        <span style={{ color: '#00B97D', fontSize: 15, fontWeight: 700 }}>⌄</span>
        <span style={{ color: '#00B97D', fontSize: 18, fontWeight: 700 }}>Post-Event Evaluation</span>
        <span style={{ color: '#7986A0', fontSize: 13, fontWeight: 500 }}>2 tasks</span>
      </div>
    </AbsoluteFill>
  );
};
