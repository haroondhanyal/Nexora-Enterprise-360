
This folder contains the Nexora Projects user interface. Each screen owns its UI definition and optional custom renderer; the shared shell registers screens through `frontend/screens/index.js`.

| Module ID | Screen | UI files | API contract |
|---|---|---|---|
| `project_calendar` | [Project Calendar](./screens/project_calendar/) | [`screen.js`](./screens/project_calendar/screen.js) | Custom/local |
| `project_milestones` | [Project Milestones](./screens/project_milestones/) | [`screen.js`](./screens/project_milestones/screen.js) | [`api.js`](../../../backend/apps/projects/modules/project_milestones/api.js) |
| `project_timeline` | [Project Timeline](./screens/project_timeline/) | [`screen.js`](./screens/project_timeline/screen.js) | Custom/local |
| `projects` | [Projects](./screens/projects/) | [`screen.js`](./screens/projects/screen.js) | [`api.js`](../../../backend/apps/projects/modules/projects/api.js) |
| `task_board` | [Task Board](./screens/task_board/) | [`screen.js`](./screens/task_board/screen.js) | Custom/local |
| `task_comments` | [Task Comments](./screens/task_comments/) | [`screen.js`](./screens/task_comments/screen.js) | [`api.js`](../../../backend/apps/projects/modules/task_comments/api.js) |
| `tasks` | [Tasks](./screens/tasks/) | [`screen.js`](./screens/tasks/screen.js) | [`api.js`](../../../backend/apps/projects/modules/tasks/api.js) |
| `workload` | [Workload](./screens/workload/) | [`screen.js`](./screens/workload/screen.js) | Custom/local |

Open a screen from the sidebar when the signed-in role has access.
