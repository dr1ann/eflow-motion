/**
 * Consistent LEDIPO demonstration fixture for EFlowCommercial30s.
 * Project: Ormoc MSME Trade Fair (fictional staff names & synthetic portraits).
 */
export interface StaffMember {
  id: 'maria' | 'daniel' | 'elena' | 'marco';
  name: string;
  role: string;
  avatar: string;
  reason: string;
}

export const LEDIPO_STAFF: Record<StaffMember['id'], StaffMember> = {
  maria: {
    id: 'maria',
    name: 'Maria Santos',
    role: 'Events Coordinator',
    avatar: 'v30s/avatars/maria.jpg',
    reason: 'Experienced in trade fair coordination.',
  },
  daniel: {
    id: 'daniel',
    name: 'Daniel Reyes',
    role: 'Business Development Officer',
    avatar: 'v30s/avatars/daniel.jpg',
    reason: 'Relevant MSME engagement experience.',
  },
  elena: {
    id: 'elena',
    name: 'Elena Cruz',
    role: 'Trade Promotions Specialist',
    avatar: 'v30s/avatars/elena.jpg',
    reason: 'Leads local business outreach campaigns.',
  },
  marco: {
    id: 'marco',
    name: 'Marco Villanueva',
    role: 'Monitoring & Evaluation Officer',
    avatar: 'v30s/avatars/marco.jpg',
    reason: 'Tracks post-event reporting and outcomes.',
  },
};

export interface DemoTask {
  title: string;
  subtask?: string;
  owner: StaffMember['id'];
  status: 'Completed' | 'In progress' | 'To do';
  priority: 'High' | 'Medium';
  due: string;
}

export interface DemoGroup {
  id: string;
  title: string;
  color: string;
  tasks: DemoTask[];
}

export const LEDIPO_PROJECT = {
  name: 'Ormoc MSME Trade Fair',
  pdfName: 'Ormoc MSME Trade Fair.pdf',
  office: 'LEDIPO · Ormoc City',
  scheduleWindow: 'May 2027',
  groups: [
    {
      id: 'planning',
      title: 'Event Planning',
      color: '#579BFC',
      tasks: [
        {
          title: 'Finalize event requirements',
          subtask: 'Prepare venue checklist',
          owner: 'maria',
          status: 'Completed',
          priority: 'High',
          due: 'May 04',
        },
        {
          title: 'Identify participating MSMEs',
          owner: 'daniel',
          status: 'In progress',
          priority: 'High',
          due: 'May 09',
        },
        {
          title: 'Confirm venue and schedule',
          owner: 'maria',
          status: 'In progress',
          priority: 'Medium',
          due: 'May 12',
        },
      ],
    },
    {
      id: 'implementation',
      title: 'Event Implementation',
      color: '#8B6BE8',
      tasks: [
        {
          title: 'Coordinate exhibitor booths',
          subtask: 'Assign 40 MSME booth slots',
          owner: 'maria',
          status: 'To do',
          priority: 'High',
          due: 'May 18',
        },
        {
          title: 'Organize promotional activities',
          owner: 'elena',
          status: 'To do',
          priority: 'Medium',
          due: 'May 20',
        },
        {
          title: 'Conduct event monitoring',
          owner: 'marco',
          status: 'To do',
          priority: 'Medium',
          due: 'May 22',
        },
      ],
    },
    {
      id: 'evaluation',
      title: 'Post-Event Evaluation',
      color: '#00B97D',
      tasks: [
        {
          title: 'Collect participant feedback',
          owner: 'daniel',
          status: 'To do',
          priority: 'Medium',
          due: 'May 25',
        },
        {
          title: 'Prepare accomplishment report',
          owner: 'marco',
          status: 'To do',
          priority: 'High',
          due: 'May 28',
        },
      ],
    },
  ] satisfies DemoGroup[],
} as const;
