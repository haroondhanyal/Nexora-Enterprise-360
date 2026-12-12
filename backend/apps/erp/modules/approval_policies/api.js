module.exports = {
  name: 'approval_policies',
  route: '/api/approval_policies',
  fields: ['name', 'resourceModule', 'minAmount', 'maxAmount', 'approvalLevels', 'approvers', 'status'],
  required: ['name', 'resourceModule', 'approvalLevels', 'approvers']
};
