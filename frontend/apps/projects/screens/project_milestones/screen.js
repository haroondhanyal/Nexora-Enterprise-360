// UI screen definition for project milestones.
export const screen = {
  "id": "project_milestones",
  "label": "Project milestones",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Project milestones",
    "description": "Track project delivery checkpoints, owners, due dates and completion.",
    "add": "Add milestone",
    "fields": [
      ['name', 'Milestone name'],
      ['projectId', 'Project', 'relation', 'projects'],
      ['owner', 'Owner'],
      ['dueDate', 'Due date', 'date'],
      ['progress', 'Progress %', 'number'],
      ['status', 'Status', 'select', 'Planned|In progress|Blocked|Done']
    ]
  },
  "columns": [
    ['name', 'Milestone'],
    ['projectId', 'Project'],
    ['owner', 'Owner'],
    ['dueDate', 'Due'],
    ['progress', 'Progress %'],
    ['status', 'Status']
  ]
};
