// ============================================================================
// TYPES & DATA STRUCTURES
// ============================================================================

export type Comment = {
  author: string;
  initials: string;
  text: string;
  timestamp: string;
};

export type TaskType = 'Feature' | 'Testing' | 'Bug' | 'Improvement' | 'Request Re...';

export type Task = {
  id: string;
  projectId: string;
  subProjectId?: string;
  title: string;
  description: string;
  status: string;
  priority: 'low' | 'medium' | 'high' | 'critical' | 'none';
  reqType: 'task' | 'business' | 'user' | 'functional' | 'technical';
  typeTag?: TaskType;
  tags?: string[];
  assignee: string;
  assigneeAvatar?: string;
  reporter: string;
  reporterAvatar?: string;
  initials: string;
  color: string;
  date: string;
  calendarDate?: string;
  estimatedTime?: string;
  checklistText?: string;
  commentCount?: number;
  comments: Comment[];
  reopenCount?: number;
};

export type Note = {
  id: string;
  projectId?: string;
  subProjectId?: string;
  title: string;
  lastEdited: string;
  content: string;
};

export type Member = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Inactive';
  avatar?: string;
  initials: string;
  color: string;
  projectId?: string;
  subProjectId?: string;
};

export type SubProject = {
  id: string;
  name: string;
  color: string;
  teamMembers: string[];
};

export type Project = {
  id: string;
  name: string;
  icon: string;
  color: string;
  teamMembers: string[];
  subProjects: SubProject[];
};

export const priorityPoints: Record<string, number> = {
  low: 1,
  medium: 2,
  high: 3,
  critical: 5,
  none: 0,
};

// Projects list with Subprojects & Team Member Assignments
export const projects: Project[] = [
  { 
    id: 'proj-1', 
    name: 'Software', 
    icon: 'Folder', 
    color: 'bg-blue-600',
    teamMembers: ['Choeng Kimlay', 'Koeun Khouch', 'Sokhchhay Long', 'Kren Sela', 'Brusmuny Pum (Me)', 'Piseth Panhavorn', 'Raksa'],
    subProjects: [
      { id: 'sub-101', name: 'Mobile App', color: 'bg-indigo-500', teamMembers: ['Sokhchhay Long', 'Kren Sela', 'Chhunly Un'] },
      { id: 'sub-102', name: 'Web Platform', color: 'bg-cyan-500', teamMembers: ['Brusmuny Pum (Me)', 'Piseth Panhavorn', 'Choeng Kimlay'] },
      { id: 'sub-103', name: 'API Backend', color: 'bg-purple-500', teamMembers: ['Raksa', 'Koeun Khouch', 'Vutthin Vathanak'] }
    ]
  },
  { 
    id: 'proj-2', 
    name: 'CCN', 
    icon: 'Layers', 
    color: 'bg-indigo-600',
    teamMembers: ['Chanaliza In', 'Sokhchhay Leng', 'Norint Ros', 'Mongkul Hak'],
    subProjects: [
      { id: 'sub-201', name: 'Verification Portal', color: 'bg-rose-500', teamMembers: ['Chanaliza In', 'Mongkul Hak'] },
      { id: 'sub-202', name: 'Inspection System', color: 'bg-amber-500', teamMembers: ['Sokhchhay Leng', 'Norint Ros'] }
    ]
  },
  { 
    id: 'proj-3', 
    name: 'Intern', 
    icon: 'Users', 
    color: 'bg-emerald-600',
    teamMembers: ['Vutthin Vathanak', 'Chhunly Un'],
    subProjects: [
      { id: 'sub-301', name: 'Onboarding & QA', color: 'bg-teal-500', teamMembers: ['Vutthin Vathanak', 'Chhunly Un'] }
    ]
  }
];

// Initial Member directory
export const initialMembers: Member[] = [
  { id: 'm-1', name: 'Koeun Khouch', email: 'khouch.koeun@gmail.com', role: 'Project admin', status: 'Active', initials: 'KK', color: 'bg-amber-600', projectId: 'proj-1', subProjectId: 'sub-103' },
  { id: 'm-2', name: 'Choeng Kimlay', email: 'mingfongman@gmail.com', role: 'Project owner', status: 'Active', initials: 'CK', color: 'bg-blue-600', projectId: 'proj-1', subProjectId: 'sub-102' },
  { id: 'm-3', name: 'Chanaliza In', email: 'inchanaliza@gmail.com', role: 'Project member', status: 'Active', initials: 'CI', color: 'bg-rose-600', projectId: 'proj-2', subProjectId: 'sub-201' },
  { id: 'm-4', name: 'Piseth Panhavorn', email: 'pisethpanhavorn544@gmail.com', role: 'Project member', status: 'Active', initials: 'PP', color: 'bg-slate-600', projectId: 'proj-1', subProjectId: 'sub-102' },
  { id: 'm-5', name: 'Brusmuny Pum (Me)', email: 'brusmunypum@gmail.com', role: 'Project member', status: 'Active', initials: 'B', color: 'bg-cyan-600', projectId: 'proj-1', subProjectId: 'sub-102' },
  { id: 'm-6', name: 'Kren Sela', email: 'selakren51@gmail.com', role: 'Project member', status: 'Active', initials: 'K', color: 'bg-amber-500', projectId: 'proj-1', subProjectId: 'sub-101' },
  { id: 'm-7', name: 'Sokhchhay Leng', email: 'lengsokhchhay.168@gmail.com', role: 'Project member', status: 'Active', initials: 'S', color: 'bg-indigo-600', projectId: 'proj-2', subProjectId: 'sub-202' },
  { id: 'm-8', name: 'Norint Ros', email: 'ros.norint@gmail.com', role: 'Project member', status: 'Active', initials: 'NR', color: 'bg-neutral-700', projectId: 'proj-2', subProjectId: 'sub-202' },
  { id: 'm-9', name: 'Mongkul Hak', email: 'mongkulhak12345@gmail.com', role: 'Project member', status: 'Active', initials: 'MH', color: 'bg-emerald-600', projectId: 'proj-2', subProjectId: 'sub-201' },
  { id: 'm-10', name: 'Raksa', email: 'ocraksa@gmail.com', role: 'Project member', status: 'Active', initials: 'R', color: 'bg-purple-600', projectId: 'proj-1', subProjectId: 'sub-103' },
  { id: 'm-11', name: 'Vutthin Vathanak', email: 'vathanakvutthin@gmail.com', role: 'Project member', status: 'Active', initials: 'VV', color: 'bg-teal-600', projectId: 'proj-3', subProjectId: 'sub-301' },
  { id: 'm-12', name: 'Chhunly Un', email: 'unchhunly15@gmail.com', role: 'Project member', status: 'Active', initials: 'CU', color: 'bg-stone-600', projectId: 'proj-1', subProjectId: 'sub-101' }
];

// Workflow transitions
export const allowedStatusTransitions: Record<string, string[]> = {
  'backlog': ['backlog', 'new', 'on-hold', 'cancelled'],
  'new': ['new', 'needs-clarification', 'confirmed', 'on-hold', 'cancelled'],
  'needs-clarification': ['needs-clarification', 'new', 'confirmed', 'on-hold', 'cancelled'],
  'confirmed': ['confirmed', 'scheduled', 'on-hold', 'cancelled'],
  'scheduled': ['scheduled', 'in-progress', 'on-hold', 'cancelled'],
  'in-progress': ['in-progress', 'ready-for-review', 'on-hold', 'cancelled'],
  'ready-for-review': ['ready-for-review', 'completed', 'reopened', 'on-hold', 'cancelled'],
  'reopened': ['reopened', 'in-progress', 'on-hold', 'cancelled'],
  'completed': ['completed', 'reopened'],
  'on-hold': ['on-hold', 'backlog', 'new', 'in-progress'],
  'cancelled': ['cancelled', 'backlog', 'new'],
};

export const statusRoleMap: Record<string, { role: string; icon: string }> = {
  'backlog': { role: 'Product Owner / Manager', icon: 'UserCheck' },
  'new': { role: 'Product Owner / Team Lead', icon: 'UserCheck' },
  'needs-clarification': { role: 'Requester / Business Analyst', icon: 'HelpCircle' },
  'confirmed': { role: 'Developer / Team Lead', icon: 'Code' },
  'scheduled': { role: 'Project Manager / Developer', icon: 'Calendar' },
  'in-progress': { role: 'Developer', icon: 'Code' },
  'ready-for-review': { role: 'Tester / Reviewer', icon: 'ShieldCheck' },
  'completed': { role: 'Tester / Product Owner', icon: 'CheckCircle2' },
  'reopened': { role: 'Tester → Developer', icon: 'RefreshCw' },
  'on-hold': { role: 'Team Lead', icon: 'PauseCircle' },
  'cancelled': { role: 'Manager', icon: 'XCircle' },
};

// Tasks list matching Reference Image 1 & 2 with project & subproject associations
export const initialTasks: Task[] = [
  {
    id: 'TSK-01',
    projectId: 'proj-1',
    subProjectId: 'sub-101',
    title: 'App Force Update',
    tags: ['Mobile'],
    description: 'Ensure all users update mobile app to mandatory v2.4 build.',
    status: 'Confirmed',
    typeTag: 'Feature',
    priority: 'high',
    reqType: 'functional',
    assignee: 'Sokhchhay Long',
    reporter: 'Choeng Kimlay',
    initials: 'S',
    color: 'bg-indigo-600',
    date: '2026-06-22',
    calendarDate: '2026-06-22',
    estimatedTime: '-',
    comments: []
  },
  {
    id: 'TSK-02',
    projectId: 'proj-1',
    subProjectId: 'sub-101',
    title: 'Operator | Request | Presentation | Download...',
    tags: ['Mobile'],
    commentCount: 1,
    description: 'Operator download presentation request module.',
    status: 'Unconfirmed',
    typeTag: 'Feature',
    priority: 'medium',
    reqType: 'business',
    assignee: 'Kren Sela',
    reporter: 'Choeng Kimlay',
    initials: 'K',
    color: 'bg-amber-500',
    date: '2026-06-21',
    calendarDate: '2026-06-21',
    estimatedTime: '-',
    comments: [{ author: 'Choeng Kimlay', initials: 'CK', text: 'Please review slide format.', timestamp: '2026-06-20T10:00:00Z' }]
  },
  {
    id: 'TSK-03',
    projectId: 'proj-1',
    subProjectId: 'sub-101',
    title: 'PlayStore & AppStore Deployment',
    description: 'Publish production release bundles to Google Play and Apple App Store.',
    status: 'In Progress',
    typeTag: 'Feature',
    priority: 'high',
    reqType: 'technical',
    assignee: 'Raksa',
    reporter: 'Koeun Khouch',
    initials: 'R',
    color: 'bg-purple-600',
    date: '2026-06-23',
    calendarDate: '2026-06-23',
    estimatedTime: '-',
    comments: []
  },
  {
    id: 'TSK-04',
    projectId: 'proj-1',
    subProjectId: 'sub-102',
    title: 'Testing | Browser Web App',
    checklistText: '3/3',
    commentCount: 5,
    description: 'Full cross-browser testing for Safari, Chrome, and Firefox.',
    status: 'In Progress',
    typeTag: 'Testing',
    priority: 'medium',
    reqType: 'functional',
    assignee: 'Brusmuny Pum (Me)',
    reporter: 'Choeng Kimlay',
    initials: 'B',
    color: 'bg-cyan-600',
    date: '2026-06-22',
    calendarDate: '2026-06-22',
    estimatedTime: '-',
    comments: []
  },
  {
    id: 'TSK-05',
    projectId: 'proj-1',
    subProjectId: 'sub-103',
    title: 'Branch | Request | Verification | PDF Thumb...',
    commentCount: 1,
    description: 'Generate thumbnail preview for uploaded branch verification PDFs.',
    status: 'Unconfirmed',
    typeTag: 'Bug',
    priority: 'high',
    reqType: 'technical',
    assignee: 'Kren Sela',
    reporter: 'Choeng Kimlay',
    initials: 'K',
    color: 'bg-amber-500',
    date: '2026-06-21',
    calendarDate: '2026-06-21',
    estimatedTime: '-',
    comments: []
  },
  {
    id: 'TSK-06',
    projectId: 'proj-1',
    subProjectId: 'sub-102',
    title: 'file download',
    tags: ['Web', '+1'],
    commentCount: 3,
    description: 'Fix secure file download headers for report exports.',
    status: 'Unconfirmed',
    typeTag: 'Feature',
    priority: 'low',
    reqType: 'user',
    assignee: 'Piseth Panhavorn',
    reporter: 'Piseth Panhavorn',
    initials: 'PP',
    color: 'bg-slate-500',
    date: '2026-06-24',
    estimatedTime: '-',
    comments: []
  },
  {
    id: 'TSK-07',
    projectId: 'proj-1',
    subProjectId: 'sub-102',
    title: 'Testing | Browser Web App',
    description: 'Regression testing on workspace tool navigation.',
    status: 'In Progress',
    typeTag: 'Testing',
    priority: 'medium',
    reqType: 'functional',
    assignee: 'Piseth Panhavorn',
    reporter: 'Choeng Kimlay',
    initials: 'PP',
    color: 'bg-slate-500',
    date: '2026-06-23',
    calendarDate: '2026-06-23',
    estimatedTime: '-',
    comments: []
  },
  {
    id: 'TSK-08',
    projectId: 'proj-1',
    subProjectId: 'sub-102',
    title: 'User | Create new Workplace',
    commentCount: 2,
    checklistText: '2',
    description: 'Allow team leads to instantiate new digital workspace instances.',
    status: 'Request Re...',
    typeTag: 'Improvement',
    priority: 'medium',
    reqType: 'user',
    assignee: 'Kren Sela',
    reporter: 'Brusmuny Pum (Me)',
    initials: 'K',
    color: 'bg-amber-500',
    date: '2026-06-24',
    calendarDate: '2026-06-24',
    estimatedTime: '-',
    comments: []
  },
  {
    id: 'TSK-09',
    projectId: 'proj-1',
    subProjectId: 'sub-101',
    title: 'Notification | Firebase',
    tags: ['Mobile'],
    commentCount: 1,
    description: 'Setup FCM push notification service handler.',
    status: 'In Progress',
    typeTag: 'Feature',
    priority: 'high',
    reqType: 'technical',
    assignee: 'Sokhchhay Long',
    reporter: 'Choeng Kimlay',
    initials: 'S',
    color: 'bg-indigo-600',
    date: '2026-06-21',
    calendarDate: '2026-06-21',
    estimatedTime: '-',
    comments: []
  },
  {
    id: 'TSK-10',
    projectId: 'proj-2',
    subProjectId: 'sub-201',
    title: 'Testing | Full Flow',
    checklistText: '0/6',
    commentCount: 4,
    description: 'End-to-end integration test execution for CCN Verification.',
    status: 'New task',
    typeTag: 'Testing',
    priority: 'medium',
    reqType: 'functional',
    assignee: 'Chanaliza In',
    reporter: 'Choeng Kimlay',
    initials: 'CI',
    color: 'bg-rose-600',
    date: '2026-06-25',
    estimatedTime: '-',
    comments: []
  },
  {
    id: 'TSK-11',
    projectId: 'proj-1',
    subProjectId: 'sub-103',
    title: 'Add Variable to Server',
    description: 'Inject environment secrets into staging API server config.',
    status: 'New task',
    typeTag: 'Feature',
    priority: 'medium',
    reqType: 'technical',
    assignee: 'Sokhchhay Long',
    reporter: 'Choeng Kimlay',
    initials: 'S',
    color: 'bg-indigo-600',
    date: '2026-06-25',
    estimatedTime: '-',
    comments: []
  },
  {
    id: 'TSK-12',
    projectId: 'proj-2',
    subProjectId: 'sub-202',
    title: 'Delete Test Branch in PROD',
    description: 'Clean up stale release branches in Github repository for CCN Inspection.',
    status: 'New task',
    typeTag: 'Feature',
    priority: 'low',
    reqType: 'technical',
    assignee: 'Sokhchhay Leng',
    reporter: 'Choeng Kimlay',
    initials: 'S',
    color: 'bg-indigo-600',
    date: '2026-06-26',
    estimatedTime: '-',
    comments: []
  }
];

export const initialWaitingList: Task[] = [
  {
    id: 'WTL-01',
    projectId: 'proj-1',
    subProjectId: 'sub-101',
    title: 'National | Request | Approval Loading',
    tags: ['Mobile'],
    commentCount: 1,
    description: 'Add loading spinner during national request submission.',
    status: 'backlog',
    priority: 'high',
    reqType: 'user',
    assignee: 'Kren Sela',
    reporter: 'Choeng Kimlay',
    initials: 'K',
    color: 'bg-amber-500',
    date: '',
    comments: []
  },
  {
    id: 'WTL-02',
    projectId: 'proj-1',
    subProjectId: 'sub-101',
    title: 'User | ID Card | View Registration Request',
    tags: ['Mobile'],
    commentCount: 9,
    description: 'View ID card registration detail modal.',
    status: 'backlog',
    priority: 'medium',
    reqType: 'functional',
    assignee: 'Kren Sela',
    reporter: 'Choeng Kimlay',
    initials: 'K',
    color: 'bg-amber-500',
    date: '',
    comments: []
  },
  {
    id: 'WTL-03',
    projectId: 'proj-1',
    subProjectId: 'sub-101',
    title: 'User | CV | Avatar | Error Message',
    tags: ['Mobile'],
    commentCount: 8,
    description: 'Display user-friendly error when avatar upload exceeds 5MB.',
    status: 'backlog',
    priority: 'medium',
    reqType: 'user',
    assignee: 'Kren Sela',
    reporter: 'Choeng Kimlay',
    initials: 'K',
    color: 'bg-amber-500',
    date: '',
    comments: []
  }
];

export const initialNotes: Note[] = [
  {
    id: 'note-1',
    projectId: 'proj-1',
    subProjectId: 'sub-101',
    title: 'Super Admin: Chan suvannet (0889566929, ccn@hardpw123)',
    lastEdited: '1 Jul',
    content: `Super Admin: Chan suvannet (0889566929, ccn@hardpw123)
ccn@hardpw123

National Level
• Admin : Va Vicheka (012240678, ccn@hardpw123)
• National Inspector: Kap Roeun (Kap.noeunnurse@gmail.com, 092258588, ccn@hardpw123)
• National Inspector: Tha Sokkrochniroth (nirothsopheak@gmail.com, 077620200, ccn@hardpw123)

Calmette Hospital
• Branch Head: Phat Yintarath (phphearath@gmail.com, 011807280, ccn@hardpw123)

Kantha Bopha Hospital
• Branch Head: Kim Mao (maokim1973@gmail.com, 012402567, ccn@hardpw123)

Chey Chumneas National Hospital
• Approver: Sokhin Loktasa
• Accountant: Pheach Samol
• Administrator: Pheach Samol`
  },
  {
    id: 'note-2',
    projectId: 'proj-1',
    subProjectId: 'sub-103',
    title: 'Deployment Credentials & Staging API URLs',
    lastEdited: '28 Jun',
    content: `Staging Environment Server Config:
- API Base: https://api-staging.digitalteam.dev/v2
- Firebase App ID: 1:9823471023:web:a0c98f921
- Webhook Telegram Channel: @DigitalTeamAlertsBot`
  }
];

export const statusConfig: Record<string, {label: string, icon: string, color: string, border: string}> = {
  'Confirmed': { label: 'Confirmed', icon: 'Handshake', color: 'bg-blue-100/90 text-blue-700 border-blue-200 dark:bg-blue-900/40 dark:text-blue-300 dark:border-blue-700/50', border: 'border-blue-200 dark:border-blue-700/50' },
  'Unconfirmed': { label: 'Unconfirmed', icon: 'HelpCircle', color: 'bg-slate-100 text-slate-700 border-slate-300 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700', border: 'border-slate-300 dark:border-zinc-700' },
  'In Progress': { label: 'In Progress', icon: 'Code', color: 'bg-sky-100/90 text-sky-800 border-sky-200 dark:bg-blue-950/80 dark:text-blue-300 dark:border-blue-800', border: 'border-sky-200 dark:border-blue-800' },
  'Request Re...': { label: 'Request Re...', icon: 'RefreshCw', color: 'bg-amber-100/90 text-amber-800 border-amber-200 dark:bg-amber-950/80 dark:text-amber-300 dark:border-amber-800', border: 'border-amber-200 dark:border-amber-800' },
  'New task': { label: 'New task', icon: 'FilePlus', color: 'bg-slate-100 text-slate-700 border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700', border: 'border-slate-300 dark:border-slate-700' },
  'Re-Open': { label: 'Re-Open', icon: 'RefreshCw', color: 'bg-rose-100/90 text-rose-800 border-rose-200 dark:bg-rose-950/80 dark:text-rose-300 dark:border-rose-800', border: 'border-rose-200 dark:border-rose-800' },
  'backlog': { label: 'Backlog', icon: 'ClipboardList', color: 'bg-gray-100 text-gray-700 border-gray-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700', border: 'border-gray-200 dark:border-slate-700' },
  'completed': { label: 'Completed', icon: 'CheckCircle2', color: 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/80 dark:text-emerald-300 dark:border-emerald-800', border: 'border-emerald-200 dark:border-emerald-800' }
};

export const priorityConfig: Record<string, {icon: string, color: string, bg: string}> = {
  'low': { icon: 'ArrowDown', color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800' },
  'medium': { icon: 'Minus', color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800' },
  'high': { icon: 'ArrowUp', color: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800' },
  'critical': { icon: 'AlertCircle', color: 'text-red-700 dark:text-red-400', bg: 'bg-red-100 text-red-800 border-red-200 dark:bg-red-950/70 dark:text-red-300 dark:border-red-800' },
  'none': { icon: 'Minus', color: 'text-slate-400', bg: 'bg-slate-100 text-slate-500 border-slate-200' }
};

export const reqTypeConfig: Record<string, {label: string, icon: string, color: string, bg: string}> = {
  'task': { label: 'General Task', icon: 'CheckSquare', color: 'text-slate-700 dark:text-slate-300', bg: 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700' },
  'business': { label: 'Business Req.', icon: 'Building2', color: 'text-blue-700 dark:text-blue-300', bg: 'bg-blue-100 dark:bg-blue-950/60 border-blue-200 dark:border-blue-800' },
  'user': { label: 'User Req.', icon: 'Users', color: 'text-teal-700 dark:text-teal-300', bg: 'bg-teal-100 dark:bg-teal-950/60 border-teal-200 dark:border-teal-800' },
  'functional': { label: 'Functional Req.', icon: 'Settings', color: 'text-indigo-700 dark:text-indigo-300', bg: 'bg-indigo-100 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-800' },
  'technical': { label: 'Technical Req.', icon: 'Database', color: 'text-cyan-700 dark:text-cyan-300', bg: 'bg-cyan-100 dark:bg-cyan-950/60 border-cyan-200 dark:border-cyan-800' }
};

export const typeConfig: Record<TaskType, { label: string; bg: string; text: string; icon: string }> = {
  'Feature': { label: 'Feature', bg: 'bg-blue-100/90 dark:bg-blue-600/30', text: 'text-blue-700 dark:text-blue-300', icon: 'Square' },
  'Testing': { label: 'Testing', bg: 'bg-amber-100/90 dark:bg-amber-900/40', text: 'text-amber-800 dark:text-amber-300', icon: 'Square' },
  'Bug': { label: 'Bug', bg: 'bg-purple-100/90 dark:bg-purple-900/40', text: 'text-purple-700 dark:text-purple-300', icon: 'Square' },
  'Improvement': { label: 'Improvement', bg: 'bg-emerald-100/90 dark:bg-emerald-900/40', text: 'text-emerald-700 dark:text-emerald-300', icon: 'Square' },
  'Request Re...': { label: 'Request Re...', bg: 'bg-cyan-100/90 dark:bg-cyan-900/40', text: 'text-cyan-800 dark:text-cyan-300', icon: 'Square' }
};

export const teamMembers = [
  'Koeun Khouch',
  'Choeng Kimlay',
  'Chanaliza In',
  'Piseth Panhavorn',
  'Brusmuny Pum (Me)',
  'Kren Sela',
  'Sokhchhay Leng',
  'Sokhchhay Long',
  'Norint Ros',
  'Mongkul Hak',
  'Raksa',
  'Vutthin Vathanak',
  'Chhunly Un'
];

export function getInitials(name: string): string {
  if (!name) return '??';
  const cleanName = name.replace(/\(Me\)/i, '').trim();
  const parts = cleanName.split(' ');
  if (parts.length > 1) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return cleanName.substring(0, 2).toUpperCase();
}

export function getRandomColor(name: string): string {
  const colors = ['bg-blue-600', 'bg-purple-600', 'bg-rose-600', 'bg-amber-500', 'bg-emerald-600', 'bg-indigo-600', 'bg-cyan-600'];
  if (!name) return colors[0];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

export function getDeadlineInfo(dateStr: string, status: string) {
  if (!dateStr) return { text: 'NO DEADLINE', icon: 'MinusCircle', color: 'text-gray-400' };
  if (['completed', 'cancelled', 'on-hold'].includes(status)) {
    return { text: 'ON TRACK', icon: 'CheckCircle2', color: 'text-emerald-500' };
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const parts = dateStr.split('-');
  if (parts.length !== 3) return { text: 'NO DEADLINE', icon: 'MinusCircle', color: 'text-gray-400' };
  const dueDate = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
  const diffTime = dueDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  if (diffDays < 0) {
    return { text: 'OVERDUE', icon: 'AlertCircle', color: 'text-red-600' };
  } else if (diffDays <= 2) {
    return { text: 'DUE SOON', icon: 'Clock', color: 'text-amber-500' };
  } else {
    return { text: 'ON TRACK', icon: 'CheckCircle2', color: 'text-emerald-500' };
  }
}

export function calculateMemberKPI(member: string, tasks: Task[]) {
  const memberTasks = tasks.filter(t => t.assignee === member);
  const completed = memberTasks.filter(t => t.status === 'completed' || t.status === 'Confirmed');
  const completionRate = memberTasks.length > 0 ? (completed.length / memberTasks.length) * 100 : 100;
  return {
    totalTasks: memberTasks.length,
    completedTasks: completed.length,
    completionRate: Math.round(completionRate),
    totalPoints: memberTasks.length * 2,
    earnedPoints: completed.length * 2,
    onTimeRate: 100,
    kpiScore: Math.round(completionRate),
    rating: completionRate >= 80 ? 'Outstanding' : 'Good',
    badgeColor: 'bg-emerald-100 text-emerald-800'
  };
}
