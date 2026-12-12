module.exports = {
  name: 'leave_requests',
  route: '/api/leave_requests',
  fields: [
    'branchId','name', 'employeeId', 'leaveType', 'startDate', 'endDate', 'reason', 'decisionNotes', 'status'],
  required: ['name', 'employeeId', 'leaveType', 'startDate', 'endDate']
};
