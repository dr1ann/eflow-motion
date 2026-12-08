import React from 'react';
import { Img, staticFile } from 'remotion';
import '../../references/web/src/styles/foundation-tokens.css';
import '../../references/web/src/app/features/project-table/projectTable.css';
import '../../references/web/src/app/features/project-table/cellEditors.css';
import { groups, project } from './fixture';
import { mix, progress } from './motion';
import { cut } from './timeline';

const paths = {
  upload: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Zm0 0v6h6M12 17v-6m-3 3 3-3 3 3',
  down: 'm6 9 6 6 6-6',
  left: 'm15 6-6 6 6 6',
  link: 'M10 13a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.7-5.7L12 6m2 5a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.7 5.7L12 18',
  table: 'M4 4h16v16H4zm0 5h16m-11 0v11',
  dots: 'M5 12h.01M12 12h.01M19 12h.01',
  choose: 'm5 12 4 4L19 6',
  search: 'M17 17l4 4m-2-10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
  folder: 'M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9H3Z',
  home: 'm3 10 9-7 9 7v10h-7v-6h-4v6H3Z',
  work: 'M4 6h16v13H4zm5 0V3h6v3M4 12h16',
  inbox: 'M4 5h16l2 10v4H2v-4Zm-2 10h6l2 2h4l2-2h6',
};

function Icon({ name, size = 18 }: { name: keyof typeof paths; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={name === 'dots' ? 2.9 : 1.75}
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}

export function Mark({ light = false, width }: { light?: boolean; width: number }) {
  return <Img src={staticFile(`brand/eflow-${light ? 'light' : 'navy'}.svg`)} alt="eFlow" style={{ display: 'block', width }} />;
}

type ImportState = 'choose' | 'read' | 'ready';

const importLabels: Record<ImportState, string> = {
  choose: `Import PDF into ${project}. Choose PDF.`,
  read: `Reading your PDF. ${project}.pdf`,
  ready: 'Your project table is ready. 2 tasks imported.',
};

// ProjectPdfImportPanel mounted with fixture state in an isolated browser harness.
export function ImportPanel({ state }: { state: ImportState }) {
  return <Img className="import-capture" src={staticFile(`product/import-${state}.png`)} alt={importLabels[state]} />;
}

// The Main table's optional columns are enabled in this order for the capture.
const labels = ['Status', 'Due date', 'Dependencies'];

function RowReveal({ amount, children }: { amount: number; children: React.ReactNode }) {
  return <div className="row-reveal" style={{ clipPath: `inset(0 ${(1 - amount) * 100}% 0 0)`, transform: `translateX(${-19 * (1 - amount)}px)` }}>{children}</div>;
}

function ProjectGroup({ group, frame, start, hasDependency = false }: {
  group: (typeof groups)[number]; frame: number; start: number; hasDependency?: boolean;
}) {
  const heading = progress(frame, start, start + 11);
  const task = progress(frame, start + 5, start + 20);
  const subitem = progress(frame, start + 12, start + 26);
  const dependencyFocused = group === groups[1] && frame >= cut.dependency - 7 && frame < cut.pullback + 16;
  return <section className="pt-group capture-group" style={{ '--group-color': group.color } as React.CSSProperties}>
    <header style={{ clipPath: `inset(0 ${(1 - heading) * 100}% 0 0)` }}>
      <Icon name="down" size={17} /><b>{group.title}</b><span>1 task · 1 subtask</span>
    </header>
    <div className="pt-table-scroll" style={{ clipPath: `inset(0 ${(1 - heading) * 100}% 0 0)` }}>
      <table className="pt-main-grid" aria-label={`${group.title} tasks`}>
        <colgroup><col style={{ width: 44 }} /><col style={{ width: 318 }} /><col style={{ width: 144 }} /><col style={{ width: 125 }} /><col style={{ width: 195 }} /></colgroup>
        <thead><tr><th className="pt-row-actions-col" /><th className="pt-title-col">Task</th>{labels.map((label) => <th key={label}>{label}</th>)}</tr></thead>
        <tbody>
          <tr className="pt-task-row" style={{ clipPath: `inset(0 ${(1 - task) * 100}% 0 0)` }}>
            <td className="pt-row-actions-cell"><span className="pt-row-actions-button"><Icon name="dots" size={16} /></span></td>
            <td className="pt-task-name"><RowReveal amount={task}><Icon name="down" size={15} /><strong>{group.task}</strong><span className="pt-subitem-count">1</span></RowReveal></td>
            <td className="capture-status"><span>To do</span></td><td className="capture-due">{group.date}</td>
            <td className={dependencyFocused ? 'dependency-focus' : ''}>
              <span className="pt-dependencies"><Icon name="link" size={16} />{hasDependency ? 'Waiting for 1 task' : 'No prerequisites'}</span>
            </td>
          </tr>
          <tr className="pt-subitems-row capture-subrow" style={{ clipPath: `inset(0 ${(1 - subitem) * 100}% 0 0)` }}>
            <td colSpan={5}><div className="pt-subitems">
              <table><thead><tr><th>Subtask</th><th>Owner</th><th>Status</th></tr></thead>
                <tbody><tr><td>{group.subtask}</td><td>Unassigned</td><td>To do</td></tr></tbody>
              </table>
            </div></td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>;
}

function PrerequisitePopover({ frame }: { frame: number }) {
  const open = progress(frame, cut.dependency, cut.dependency + 8);
  const hide = progress(frame, cut.dependencySaved - 2, cut.dependencySaved + 4);
  const selected = frame >= cut.selectedPredecessor;
  return <div className="capture-popover pt-planning-editor" style={{
    clipPath: `inset(${hide * 100}% 0 ${(1 - open) * 100}% 0 round 9px)`,
    transform: `translateY(${mix(-8, 0, open)}px)`,
  }}>
    <div className="pt-planning-form">
      <strong>Depends on</strong>
      <p>This task can start only after every selected task is completed and approved. Cycles are blocked.</p>
      <div className="pt-dependency-options"><label><span className={`ui-check ${selected ? '' : 'ui-check-empty'}`}>{selected && <Icon name="choose" size={13} />}</span><span>{groups[0].task}<small>Waiting · todo</small></span></label></div>
      <b className="capture-save" data-selected={selected}>Save dependencies</b>
    </div>
  </div>;
}

const destinations = [
  ['Home', 'home'], ['My Work', 'work'], ['Inbox', 'inbox'], ['Projects', 'folder'], ['More', 'dots'],
] as const;

// ProjectCommandWorkspace and ProjectGroupTable share this plate throughout the lens move.
export function DesktopUI({ frame }: { frame: number }) {
  const saved = frame >= cut.dependencySaved;
  return <div className="capture-desktop">
    <aside className="capture-sidebar"><Mark width={78} />
      {destinations.map(([label, icon]) => <span key={label} data-active={label === 'Projects'}><Icon name={icon} size={16} />{label}</span>)}
    </aside>
    <div className="capture-project">
      <div className="capture-crumbs"><span>← All projects</span><span><Icon name="upload" size={16} /> Import PDF</span></div>
      <h2>{project}</h2>
      <div className="capture-tabs"><strong>Main table</strong><span>Board</span><span>Gantt</span><span>Calendar</span><span>Project Dashboard</span><span>Offices</span></div>
      <div className="capture-tools"><span><Icon name="search" size={15} /> Search tasks</span><span>Status <Icon name="down" size={13} /></span><span>Owner <Icon name="down" size={13} /></span></div>
      <div className="pt-workspace">
        <ProjectGroup group={groups[0]} frame={frame} start={cut.groupOne} />
        <ProjectGroup group={groups[1]} frame={frame} start={cut.groupTwo} hasDependency={saved} />
      </div>
    </div>
    {frame >= cut.dependency && frame < cut.dependencySaved + 4 && <PrerequisitePopover frame={frame} />}
  </div>;
}

// Offline browser presentation of ProjectScreen's native Main table and role tabs.
export function PhoneUI() {
  return <div className="capture-phone">
    <div className="phone-status"><b>9:41</b><span>▴▴ ▰</span></div>
    <header><Icon name="left" size={21} /><b>{project}</b><Icon name="dots" size={19} /></header>
    <div className="phone-tabs"><b>Main table</b><span>Overview</span><span>People</span></div>
    <div className="phone-tools"><span>Search tasks</span><Icon name="table" size={18} /></div>
    {groups.map((group) => <section key={group.title} style={{ '--group-color': group.color } as React.CSSProperties}>
      <div className="phone-group"><b>{group.title}</b><span>1</span></div>
      <Img className="native-capture" src={staticFile(`product/mobile-${group === groups[0] ? 'plan' : 'launch'}.png`)} alt={`${group.task} · To do`} />
    </section>)}
    <footer>{destinations.map(([label, icon]) => <span data-active={label === 'Projects'} key={label}><Icon name={icon} size={19} />{label}</span>)}</footer>
  </div>;
}
