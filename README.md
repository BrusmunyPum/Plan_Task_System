# PlanFlow frontend

PlanFlow is a Next.js planning workspace prototype for task workflows, project and subproject navigation, calendars, notes, team capacity, KPI tracking, requirements, and internal support pages.

## Run locally

Requirements:

- Node.js 20 or newer
- pnpm

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

The codebase uses feature-first organization. Route files stay in `app/`,
shared interface elements stay in `components/`, and product behavior stays
with its feature.

```text
app/
├── (workspace)/       # Task, calendar, notes, KPI, and other tool URLs
├── (organization)/    # Projects and team management URLs
├── (personal)/        # My work and profile URLs
├── (resources)/       # Roadmap, updates, and support URLs
├── layout.tsx         # Root providers and global document shell
└── page.tsx           # Legacy URL compatibility redirect
components/
├── layout/            # AppShell, Header, and DualSidebar
├── overlays/          # Popovers and conversation/task-independent dialogs
└── ui/                # Small reusable UI primitives
config/
└── routes.ts          # Public workspace routes and search labels
data/
└── workspace.ts       # Demo models, seed data, and data helpers
features/
├── auth/              # Demo identity state, role policy, and reusable access gates
├── calendar/          # Calendar tool
├── capacity/          # Capacity tool
├── kpi/               # KPI tool
├── members/           # Project member tool
├── notes/             # Notes tool
├── requirements/      # Requirements tool
├── search/            # Shared header search state
├── tasks/             # Table, Kanban, filters, and task modal
├── theme/             # Light/dark theme state
└── workspace/         # Composition for workspace tool routes
```

### Where new code belongs

- Add a public URL under the matching route group in `app/`. Route groups do
  not appear in the browser URL.
- Put product-specific components and logic under `features/<feature>/`.
- Put navigation, page frames, and reusable overlays under `components/`.
- Put route constants in `config/` and demo/domain data in `data/`.
- Import the defining file directly. Avoid broad barrel files that hide
  dependencies from reviewers.
- Use `AppShell` for standalone pages. Workspace tools are composed by
  `features/workspace/WorkspacePage.tsx`.
- Reuse `AuthGate` for signed-in areas and `PermissionGate` for conditional
  actions. Keep permission decisions in `features/auth/authorization.ts`
  instead of repeating role-name checks in pages.

## Authentication and authorization

The frontend includes a demo account switcher and a centralized role-based
access-control policy so product behavior can be reviewed before backend
integration.

| Role | Workspace | Tasks | Notes | Members |
| --- | --- | --- | --- | --- |
| Viewer | View | View only | Read only | No access |
| Member | View | Create and update | Create and update | View |
| Administrator | View | Create and update | Create and update | View, invite, and manage |
| Owner | Full access | Full access | Full access | Full access, including roles |

UI gates improve the prototype experience, but they are not a security
boundary. Production authorization must also run in server-side data access
and mutation functions using a validated server session. Never trust a role
or permission sent by the browser.

## URL map

| Area | URLs |
| --- | --- |
| Workspace tools | `/tasks`, `/calendar`, `/notes`, `/members`, `/kpi`, `/requirements`, `/capacity` |
| Organization | `/projects`, `/team` |
| Personal | `/my-work`, `/user-profile`, `/profile-settings` |
| Resources | `/roadmap`, `/updates`, `/support` |

The root URL and previous `/?tool=...` links redirect to the corresponding
clean workspace URL for backward compatibility.

## Quality checks

Run these before merging frontend changes:

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

## Current frontend scope

- Responsive desktop and mobile workspace navigation
- Table and Kanban task views
- Task creation and task-detail editing
- Calendar week navigation and task creation entry points
- Editable notes with lightweight Markdown formatting controls
- Project member search, filters, capacity indicators, and invite form
- KPI, requirements, capacity, profile, roadmap, updates, and support views
- Light and dark themes
- Demo login, account switching, and centralized role/permission checks
- Accessible 404 and error recovery pages

The application currently uses frontend demo data. Task and team changes are
kept for the active browser session; notes are stored in browser local storage.
Production authentication, server-enforced permissions, backend persistence,
file upload, and notification delivery belong to the upcoming backend
integration.
