// API module contract for project milestones. Stored in the local JSON workspace.
module.exports = {
  name: 'project_milestones',
  route: '/api/project_milestones',
  fields: ['name', 'projectId', 'owner', 'dueDate', 'progress', 'status'],
  required: ['name', 'projectId']
};
