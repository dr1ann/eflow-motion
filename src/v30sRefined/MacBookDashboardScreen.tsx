import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import '../v30s/v30s.css';

/**
 * Authentic eFlow Web HeadDashboard / Project Overview screen (3200x2000, 16:10 MacBook Pro ratio)
 * Modeled faithfully on references/web/src/app/components/Head/HeadDashboard.tsx
 * and references/web/src/styles/foundation-tokens.css (Vibe Design System).
 *
 * Visually engaging overview with KPI StatCards, Project Health segmented bar,
 * Ormoc MSME Trade Fair phase progress, Workload by member (realistic portraits),
 * and Upcoming milestones — never repeating Scene 7's task table.
 */
export const MacBookDashboardScreen: React.FC = () => {
  const members = [
    { name: 'Maria Santos', role: 'Events Coordinator', img: 'v30s/avatars/maria.jpg', pct: 84, tasks: '4 active · Lead', color: '#0073EA' },
    { name: 'Daniel Reyes', role: 'Business Dev Officer', img: 'v30s/avatars/daniel.jpg', pct: 68, tasks: '3 active', color: '#579BFC' },
    { name: 'Elena Cruz', role: 'Trade Promotions', img: 'v30s/avatars/elena.jpg', pct: 56, tasks: '2 active', color: '#8B6BE8' },
    { name: 'Marco Villanueva', role: 'Monitoring & Eval', img: 'v30s/avatars/marco.jpg', pct: 48, tasks: '2 active', color: '#00B97D' },
  ];

  const phases = [
    { name: 'Event Planning', color: '#579BFC', pct: 100, status: 'Complete · 3/3' },
    { name: 'Event Implementation', color: '#8B6BE8', pct: 65, status: 'In progress · 3 tasks' },
    { name: 'Post-Event Evaluation', color: '#00B97D', pct: 25, status: 'Scheduled · 2 tasks' },
  ];

  const milestones = [
    { title: 'Confirm venue and schedule', date: 'May 12', color: '#579BFC', lead: 'Maria Santos' },
    { title: 'Coordinate exhibitor booths', date: 'May 18', color: '#8B6BE8', lead: 'Maria Santos' },
    { title: 'Organize promotional activities', date: 'May 20', color: '#8B6BE8', lead: 'Elena Cruz' },
    { title: 'Collect participant feedback', date: 'May 25', color: '#00B97D', lead: 'Daniel Reyes' },
  ];

  return (
    <AbsoluteFill
      className="v30-root"
      style={{
        backgroundColor: '#F5F7FC',
        fontFamily: "'Figtree30', 'Figtree', sans-serif",
        color: '#161B35',
        padding: '84px 104px 80px',
        display: 'flex',
        flexDirection: 'column',
        gap: 44,
        boxSizing: 'border-box',
      }}
    >
      {/* Clean Top Command Header (HeadDashboard authentic hero band) */}
      <div
        style={{
          background: 'linear-gradient(135deg, #EEF3FF 0%, #FFFFFF 52%, #FFFFFF 100%)',
          border: '2.5px solid #D6DEED',
          borderRadius: 34,
          padding: '44px 56px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 10px 28px rgba(22, 27, 53, 0.05)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
          <Img src={staticFile('brand/eflow-navy.svg')} style={{ height: 64, width: 'auto' }} />
          <div style={{ width: 2.5, height: 74, backgroundColor: '#D6DEED' }} />
          <div>
            <div style={{ fontSize: 28, fontWeight: 700, color: '#0073EA', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Office Overview · Ormoc MSME Trade Fair
            </div>
            <div style={{ fontSize: 56, fontWeight: 700, color: '#161B35', letterSpacing: '-0.025em', marginTop: 4 }}>
              Good morning, Maria
            </div>
          </div>
        </div>

        {/* Team Avatar Stack */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            {members.map((m, idx) => (
              <div
                key={m.name}
                style={{
                  width: 82,
                  height: 82,
                  borderRadius: 999,
                  overflow: 'hidden',
                  border: '4px solid #FFFFFF',
                  marginLeft: idx === 0 ? 0 : -20,
                  boxShadow: '0 6px 14px rgba(10, 16, 40, 0.14)',
                }}
              >
                <Img src={staticFile(m.img)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ))}
          </div>
          <div style={{ fontSize: 32, fontWeight: 600, color: '#505C77' }}>4 team members</div>
        </div>
      </div>

      {/* 4 Authentic HeadDashboard KPI StatCards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 36 }}>
        {[
          { label: 'Active Projects', value: '3', hint: 'Ormoc MSME Trade Fair leading', accent: '#00006B', bg: '#E8EDFF' },
          { label: 'Completion · 30d', value: '68%', hint: 'On schedule for May 2027', accent: '#00B97D', bg: '#E5F5EE' },
          { label: 'Pending Review', value: '2', hint: 'Awaiting your approval', accent: '#D97706', bg: '#FFF2D8' },
          { label: 'On-Time Delivery', value: '94%', hint: 'Zero overdue deliverables', accent: '#0073EA', bg: '#E7F2FF' },
        ].map((kpi) => (
          <div
            key={kpi.label}
            style={{
              backgroundColor: '#FFFFFF',
              border: '2.5px solid #D6DEED',
              borderRadius: 28,
              padding: '38px 44px',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              boxShadow: '0 8px 24px rgba(22, 27, 53, 0.04)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 30, fontWeight: 600, color: '#505C77' }}>{kpi.label}</span>
              <span style={{ width: 22, height: 22, borderRadius: 99, backgroundColor: kpi.accent }} />
            </div>
            <div style={{ fontSize: 76, fontWeight: 800, color: '#161B35', letterSpacing: '-0.03em', lineHeight: 1.05 }}>
              {kpi.value}
            </div>
            <div style={{ fontSize: 27, fontWeight: 500, color: '#5E6B85' }}>{kpi.hint}</div>
          </div>
        ))}
      </div>

      {/* Main 2-Column Command Grid (Project Health + Phase Progress | Workload by Member) */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.45fr 1fr', gap: 40, flex: 1 }}>
        {/* Left Column: Project Health Segmented Bar + Ormoc MSME Trade Fair Progress */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
          {/* Project Health Card */}
          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '2.5px solid #D6DEED',
              borderRadius: 30,
              padding: '44px 50px',
              display: 'flex',
              flexDirection: 'column',
              gap: 30,
              boxShadow: '0 8px 24px rgba(22, 27, 53, 0.04)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: 40, fontWeight: 700, color: '#161B35' }}>Project health</div>
                <div style={{ fontSize: 28, fontWeight: 500, color: '#5E6B85', marginTop: 4 }}>
                  Ormoc MSME Trade Fair · 3 active phases
                </div>
              </div>
              <div style={{ fontSize: 32, fontWeight: 700, color: '#00B97D' }}>On Track</div>
            </div>

            {/* Segmented Health Bar */}
            <div
              style={{
                height: 26,
                borderRadius: 99,
                overflow: 'hidden',
                display: 'flex',
                backgroundColor: '#EEF2FA',
                gap: 6,
              }}
            >
              <div style={{ width: '56%', backgroundColor: '#00B97D', borderRadius: 99 }} />
              <div style={{ width: '28%', backgroundColor: '#579BFC', borderRadius: 99 }} />
              <div style={{ width: '16%', backgroundColor: '#8B6BE8', borderRadius: 99 }} />
            </div>

            {/* 3 Phase Progress Rows */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 26, marginTop: 6 }}>
              {phases.map((p) => (
                <div key={p.name} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                      <span style={{ width: 18, height: 18, borderRadius: 99, backgroundColor: p.color }} />
                      <span style={{ fontSize: 34, fontWeight: 700, color: '#161B35' }}>{p.name}</span>
                    </div>
                    <span style={{ fontSize: 29, fontWeight: 600, color: '#505C77' }}>{p.status}</span>
                  </div>
                  <div style={{ height: 16, borderRadius: 99, backgroundColor: '#EEF2FA', overflow: 'hidden' }}>
                    <div style={{ width: `${p.pct}%`, height: '100%', backgroundColor: p.color, borderRadius: 99 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Milestones */}
          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '2.5px solid #D6DEED',
              borderRadius: 30,
              padding: '40px 50px',
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
              flex: 1,
              boxShadow: '0 8px 24px rgba(22, 27, 53, 0.04)',
            }}
          >
            <div style={{ fontSize: 38, fontWeight: 700, color: '#161B35' }}>Upcoming milestones</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
              {milestones.map((ms) => (
                <div
                  key={ms.title}
                  style={{
                    backgroundColor: '#F8FAFE',
                    border: '2px solid #E4EBF7',
                    borderLeft: `10px solid ${ms.color}`,
                    borderRadius: 18,
                    padding: '24px 28px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  <div style={{ fontSize: 31, fontWeight: 700, color: '#161B35' }}>{ms.title}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 26, fontWeight: 600, color: '#5E6B85' }}>
                    <span>{ms.lead}</span>
                    <span style={{ color: '#00006B' }}>{ms.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Workload by Member */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: '2.5px solid #D6DEED',
            borderRadius: 30,
            padding: '44px 48px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxShadow: '0 8px 24px rgba(22, 27, 53, 0.04)',
          }}
        >
          <div>
            <div style={{ fontSize: 40, fontWeight: 700, color: '#161B35' }}>Workload by member</div>
            <div style={{ fontSize: 28, fontWeight: 500, color: '#5E6B85', marginTop: 4 }}>
              Balanced capacity across LEDIPO team
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 38, marginTop: 28, flex: 1, justifyContent: 'center' }}>
            {members.map((m) => (
              <div key={m.name} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                  <div
                    style={{
                      width: 84,
                      height: 84,
                      borderRadius: 999,
                      overflow: 'hidden',
                      border: '3px solid #E6ECF7',
                      flexShrink: 0,
                    }}
                  >
                    <Img src={staticFile(m.img)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 35, fontWeight: 700, color: '#161B35' }}>{m.name}</div>
                    <div style={{ fontSize: 27, fontWeight: 500, color: '#5E6B85', marginTop: 2 }}>{m.role}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 34, fontWeight: 800, color: '#00006B' }}>{m.pct}%</div>
                    <div style={{ fontSize: 24, fontWeight: 600, color: '#5E6B85' }}>{m.tasks}</div>
                  </div>
                </div>
                <div style={{ height: 16, borderRadius: 99, backgroundColor: '#EEF2FA', overflow: 'hidden' }}>
                  <div style={{ width: `${m.pct}%`, height: '100%', backgroundColor: m.color, borderRadius: 99 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
