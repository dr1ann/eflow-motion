export const project = 'Community Garden Pilot';
export const groups = [
  { title: 'Plan the pilot', task: 'Confirm site scope', subtask: 'Walk the site', date: 'Jan 12, 2027', color: '#579bfc' },
  { title: 'Prepare launch', task: 'Schedule the build', subtask: 'Book the volunteer crew', date: 'Jan 18, 2027', color: '#8b6be8' },
] as const;

export const sourceLines = [
  { topic: 'Plan', text: groups[0].title, color: '#b3cfff' },
  { topic: 'Task', text: groups[1].task, color: '#c5daff' },
  { topic: 'Decision', text: 'Confirm scope before scheduling', color: '#d5e4ff' },
] as const;
