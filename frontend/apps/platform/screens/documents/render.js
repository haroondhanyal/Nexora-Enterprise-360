// Organization document library with optional links to business records.
export function render(context) {
  const { data, heading, esc } = context;
  const linkableModules = ['customers', 'shipments', 'projects', 'tasks', 'tickets'];
  const entityOptions = linkableModules.flatMap(module => (data[module] || []).map(record => {
    const label = record.name || record.reference || record.title || record.id;
    return `<option value="${module}|${esc(record.id)}">${esc(module.replaceAll('_', ' '))} · ${esc(label)}</option>`;
  })).join('');
  const rows = data.documents.map(record => {
    const linked = record.entityModule && (data[record.entityModule] || []).find(item => item.id === record.entityId);
    const linkLabel = linked ? `${record.entityModule.replaceAll('_', ' ')} · ${linked.name || linked.reference || linked.title || linked.id}` : '—';
    return `<tr><td>${esc(record.fileName)}</td><td>${esc(record.category)}</td><td>${esc(linkLabel)}</td><td>${(record.size / 1024).toFixed(1)} KB</td><td>${esc(record.createdAt)}</td><td><button class="text-button" data-action="download-document" data-id="${esc(record.id)}">Download</button> <button class="text-button danger-text" data-action="delete-document" data-id="${esc(record.id)}">Delete</button></td></tr>`;
  }).join('');
  return `${heading('Documents','Private local files can be linked to a customer, shipment, project, task or support ticket. Maximum 2 MB.')}<form id="document-upload" class="panel form-panel"><label class="form-field"><span>Category</span><select name="category"><option>Other</option><option>Customer</option><option>Shipment</option><option>Finance</option><option>Project</option><option>HR</option></select></label><label class="form-field"><span>Link to record (optional)</span><select name="linkedEntity"><option value="">No linked record</option>${entityOptions}</select></label><label class="form-field"><span>File (PDF, PNG, JPEG, WebP or text)</span><input name="file" type="file" accept="application/pdf,image/png,image/jpeg,image/webp,text/plain" required /></label><button class="button primary">Upload file</button></form><section class="screen-card gap-top"><div class="table-wrap"><table class="wide-table"><thead><tr><th>File</th><th>Category</th><th>Linked record</th><th>Size</th><th>Uploaded</th><th>Actions</th></tr></thead><tbody>${rows||'<tr><td colspan="6">No documents uploaded yet.</td></tr>'}</tbody></table></div></section>`;
}
