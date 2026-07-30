export const workspaceTools = [
  'tasks',
  'calendar',
  'notes',
  'members',
  'kpi',
  'requirements',
  'capacity',
] as const;

export type WorkspaceTool = (typeof workspaceTools)[number];

export const workspaceRoutes: Record<WorkspaceTool, string> = {
  tasks: '/tasks',
  calendar: '/calendar',
  notes: '/notes',
  members: '/members',
  kpi: '/kpi',
  requirements: '/requirements',
  capacity: '/capacity',
};

export const isWorkspaceTool = (value: string | null | undefined): value is WorkspaceTool =>
  workspaceTools.includes(value as WorkspaceTool);

export const routeSearchPlaceholders: Record<string, string> = {
  '/tasks': 'Search tasks',
  '/calendar': 'Search calendar',
  '/notes': 'Search notes',
  '/members': 'Search members',
  '/kpi': 'Search KPI data',
  '/requirements': 'Search requirements',
  '/capacity': 'Search capacity',
  '/my-work': 'Search my work',
  '/projects': 'Search projects',
  '/team': 'Search team members',
  '/support': 'Search help',
  '/roadmap': 'Search roadmap',
  '/updates': 'Search updates',
};
