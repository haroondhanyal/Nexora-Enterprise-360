// Screen-specific view of open task ownership and approved logged hours.
export function render(context){
 const {data,heading,iconSvg,enumValue,button,canSeeModule}=context;
 const rows=(data.employees||[]).map(employee=>{
  const assigned=(data.tasks||[]).filter(task=>task.assignee===employee.name&&task.status!=='Done'&&task.status!=='Cancelled');
  const hours=(data.timesheets||[]).filter(entry=>entry.employeeId===employee.id&&entry.status==='Approved').reduce((sum,entry)=>sum+Number(entry.hours||0),0);
  return {employee,assigned,hours};
 });
 const unassigned=(data.tasks||[]).filter(task=>!task.assignee&&task.status!=='Done'&&task.status!=='Cancelled').length;
 const body=rows.map(({employee,assigned,hours})=>`<tr><td><span class="workload-person"><span class="workload-avatar">${iconSvg('user-round',15)}</span>${employee.name}</span></td><td>${enumValue('department',employee.department||'General')}</td><td><span class="workload-count">${assigned.length}</span></td><td>${hours} hrs</td><td><div class="workload-track" role="meter" aria-label="${assigned.length} open tasks" aria-valuemin="0" aria-valuemax="10" aria-valuenow="${Math.min(10,assigned.length)}"><div style="width:${Math.min(100,assigned.length*10)}%"></div></div></td></tr>`).join('');
 const screenButton=(label,screen)=>`<button class="button" data-screen="${screen}">${iconSvg('arrow-up-right',14)} ${label}</button>`;
 const empty=rows.length?`<div class="table-wrap"><table class="wide-table"><thead><tr><th>Employee</th><th>Department</th><th>Open tasks</th><th>Approved hours</th><th>Workload</th></tr></thead><tbody>${body}</tbody></table></div><div class="workload-footer"><span>${unassigned} open ${unassigned===1?'task has':'tasks have'} no assignee.</span>${canSeeModule('tasks')?screenButton('Open tasks','tasks'):''}</div>`:`<div class="workload-empty"><span class="workload-empty-icon">${iconSvg('users-round',23)}</span><h2>Workload starts with your team</h2><p>Add employee records and assign open tasks to see ownership and capacity here.</p><div class="workload-empty-actions">${canSeeModule('employees')?button('Open employee directory','workload-open-employees'):''}${canSeeModule('tasks')?screenButton('Open tasks','tasks'):''}</div></div>`;
 return `${heading('Team workload','Open tasks and approved timesheet hours grouped by employee.')}<section class="screen-card workload-screen">${empty}</section>`;
}
