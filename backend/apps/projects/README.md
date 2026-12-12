# Nexora Projects API modules

These per-module field contracts are loaded by the shared local API at startup. Routes retain stable `/api/<module-id>` names. Authentication, tenant scope, common validation and workflow checks are handled by `backend/server.js`.

| Module ID | Area | Route | Contract |
|---|---|---|---|
| `project_milestones` | Project Milestones | `/api/project_milestones` | [`api.js`](./modules/project_milestones/api.js) |
| `projects` | Projects | `/api/projects` | [`api.js`](./modules/projects/api.js) |
| `task_comments` | Task Comments | `/api/task_comments` | [`api.js`](./modules/task_comments/api.js) |
| `tasks` | Tasks | `/api/tasks` | [`api.js`](./modules/tasks/api.js) |
