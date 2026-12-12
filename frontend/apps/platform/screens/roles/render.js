import { roleCatalog } from './catalog.js';
export function render(context){
 const {heading,iconSvg,esc}=context;
 const groups=Object.groupBy(roleCatalog,role=>role.department);
 return `${heading('Roles & access','30 ready-to-use workspace roles, grouped by department. Each role has its own app access.')}
 <div class="role-directory">${Object.entries(groups).map(([department,roles])=>`<section class="panel role-department"><div class="role-department-heading"><span class="eyebrow">${esc(department)}</span><span class="role-count">${roles.length} roles</span></div><div class="role-card-grid">${roles.map(role=>`<article class="role-card"><span class="role-icon">${iconSvg(role.icon,19)}</span><div><h3>${esc(role.name)}</h3><p>${esc(role.scope)}</p></div></article>`).join('')}</div></section>`).join('')}</div>`;
}
