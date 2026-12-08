export type StaffId = 'maria' | 'daniel' | 'elena' | 'marco';

export interface RefinedStaffMember {
  id: StaffId;
  name: string;
  firstName: string;
  role: string;
  avatar: string;
  reason: string;
}

export const REFINED_STAFF: Record<StaffId, RefinedStaffMember> = {
  maria: {
    id: 'maria',
    name: 'Maria Santos',
    firstName: 'Maria',
    role: 'Events Coordinator',
    avatar: 'v30s/avatars/maria.jpg',
    reason: 'Experienced in trade fair coordination.',
  },
  daniel: {
    id: 'daniel',
    name: 'Daniel Reyes',
    firstName: 'Daniel',
    role: 'Business Development Officer',
    avatar: 'v30s/avatars/daniel.jpg',
    reason: 'Strong MSME engagement experience.',
  },
  elena: {
    id: 'elena',
    name: 'Elena Cruz',
    firstName: 'Elena',
    role: 'Trade Promotions Specialist',
    avatar: 'v30s/avatars/elena.jpg',
    reason: 'Leads regional exhibitor campaigns.',
  },
  marco: {
    id: 'marco',
    name: 'Marco Villanueva',
    firstName: 'Marco',
    role: 'Monitoring & Evaluation Officer',
    avatar: 'v30s/avatars/marco.jpg',
    reason: 'Tracks post-event deliverables and reports.',
  },
};

export interface RefinedTaskSpec {
  title: string;
  subtask?: {
    title: string;
    people: StaffId[];
    status: 'To Do' | 'Scheduled';
  };
  /** First person is the Task Lead; additional entries are assigned Contributors (Vibe Avatar Group) */
  people: StaffId[];
  status: 'To Do' | 'Scheduled';
  priority: 'High' | 'Medium';
  schedule: string;
}

export interface RefinedGroupSpec {
  id: string;
  title: string;
  color: string;
  taskCount: number;
  tasks: RefinedTaskSpec[];
}

export const REFINED_PROJECT = {
  name: 'Ormoc MSME Trade Fair',
  pdfName: 'Ormoc MSME Trade Fair.pdf',
  groups: [
    {
      id: 'planning',
      title: 'Event Planning',
      color: '#579BFC',
      taskCount: 3,
      tasks: [
        {
          title: 'Finalize event requirements',
          subtask: {
            title: 'Prepare venue checklist',
            people: ['maria', 'marco'],
            status: 'To Do',
          },
          people: ['maria', 'daniel', 'elena'],
          status: 'To Do',
          priority: 'High',
          schedule: 'May 04',
        },
        {
          title: 'Identify participating MSMEs',
          people: ['daniel', 'elena'],
          status: 'To Do',
          priority: 'High',
          schedule: 'May 09',
        },
        {
          title: 'Confirm venue and schedule',
          people: ['maria', 'marco'],
          status: 'Scheduled',
          priority: 'Medium',
          schedule: 'May 12',
        },
      ],
    },
    {
      id: 'implementation',
      title: 'Event Implementation',
      color: '#8B6BE8',
      taskCount: 3,
      tasks: [
        {
          title: 'Coordinate exhibitor booths',
          subtask: {
            title: 'Assign booth slots',
            people: ['maria', 'daniel'],
            status: 'To Do',
          },
          people: ['maria', 'daniel', 'elena'],
          status: 'To Do',
          priority: 'High',
          schedule: 'May 18',
        },
        {
          title: 'Organize promotional activities',
          people: ['elena', 'daniel'],
          status: 'Scheduled',
          priority: 'Medium',
          schedule: 'May 20',
        },
        {
          title: 'Conduct event monitoring',
          people: ['marco', 'maria'],
          status: 'Scheduled',
          priority: 'Medium',
          schedule: 'May 22',
        },
      ],
    },
    {
      id: 'evaluation',
      title: 'Post-Event Evaluation',
      color: '#00B97D',
      taskCount: 2,
      tasks: [
        {
          title: 'Collect participant feedback',
          people: ['daniel', 'elena'],
          status: 'Scheduled',
          priority: 'Medium',
          schedule: 'May 25',
        },
        {
          title: 'Prepare accomplishment report',
          people: ['marco', 'maria'],
          status: 'Scheduled',
          priority: 'High',
          schedule: 'May 28',
        },
      ],
    },
  ] as RefinedGroupSpec[],
};
