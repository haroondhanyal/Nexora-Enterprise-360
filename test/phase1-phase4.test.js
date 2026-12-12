const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const net = require('node:net');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const appSource = fs.readFileSync(path.join(__dirname, '..', 'frontend', 'app.js'), 'utf8');
const serverSource = fs.readFileSync(path.join(__dirname, '..', 'backend', 'server.js'), 'utf8');
const appRoot = path.join(__dirname, '..', 'frontend', 'apps');
const backendAppRoot = path.join(__dirname, '..', 'backend', 'apps');

test('every sidebar module has an API model and a usable screen definition', () => {
  const appNames = fs.readdirSync(appRoot, { withFileTypes: true }).filter(entry => entry.isDirectory()).map(entry => entry.name);
  const serverModules = new Set(appNames.flatMap(app => fs.readdirSync(path.join(backendAppRoot, app, 'modules'), { withFileTypes: true }).filter(entry => entry.isDirectory()).map(entry => entry.name)));
  assert.match(serverSource, /const modules = Object\.keys\(apiModules\)/, 'API routes should load from app-owned module contracts');
  const navBlock = appSource.match(/const navGroups = \[(.*?)\n\];/s)?.[1] || '';
  const navigation = [...navBlock.matchAll(/\['([a-z_]+)','[^']+','[^']+'\]/g)].map(match => match[1]);
  const screenModules = new Set(appNames.flatMap(app => fs.readdirSync(path.join(appRoot, app, 'screens'), { withFileTypes: true }).filter(entry => entry.isDirectory()).map(entry => entry.name)));
  const customScreens = new Set(['dashboard','activity','organization','dispatch','inventory_report','roles','analytics','reports','audit','ai_center','notifications','task_board','financial_report','project_calendar','project_timeline','workload','documents']);
  for (const id of navigation) {
    assert.ok(customScreens.has(id) || serverModules.has(id), `missing API module for sidebar item ${id}`);
    assert.ok(screenModules.has(id), `missing screen folder for sidebar item ${id}`);
    const appName = appNames.find(app => fs.existsSync(path.join(appRoot, app, 'screens', id, 'screen.js')));
    assert.ok(appName, `missing app ownership for screen ${id}`);
    const screenFolder = path.join(appRoot, appName, 'screens', id);
    assert.ok(fs.existsSync(path.join(screenFolder, 'screen.js')), `missing UI screen file for ${id}`);
    const screenSource = fs.readFileSync(path.join(screenFolder, 'screen.js'), 'utf8');
    const renderer = screenSource.match(/"renderer": "([^"]+)"/)?.[1];
    assert.ok(renderer, `missing renderer mapping for ${id}`);
    if (renderer !== 'moduleScreen') assert.ok(fs.existsSync(path.join(screenFolder, 'render.js')), `missing screen renderer for ${id}`);
    if (serverModules.has(id)) {
      assert.ok(fs.existsSync(path.join(backendAppRoot, appName, 'modules', id, 'api.js')), `missing API module file for ${id}`);
      assert.match(screenSource, /"definition": \{/ , `missing form definition for ${id}`);
      assert.match(screenSource, /"columns": \[/, `missing table columns for ${id}`);
      const contract = require(path.join(backendAppRoot, appName, 'modules', id, 'api.js'));
      assert.equal(contract.name, id);
      assert.equal(contract.route, `/api/${id}`);
      assert.ok(contract.fields.length, `missing API fields for ${id}`);
    } else {
      assert.ok(customScreens.has(id), `missing custom screen renderer for ${id}`);
    }
  }
  const frontendRoleBlock = appSource.match(/const roleModules=\{(.*?)\};/s)?.[1] || '';
  const backendRoleBlock = serverSource.match(/const permissions = \{(.*?)\n\};/s)?.[1] || '';
  const roleMap = block => new Map([...block.matchAll(/'([^']+)'\s*:\s*\[([^\]]*)\]/g)].map(([,role,items]) => [role,[...items.matchAll(/'([^']+)'/g)].map(([,item])=>item).filter(item=>item!=='inventory_report').sort()]));
  const frontendRoles = roleMap(frontendRoleBlock);
  const backendRoles = roleMap(backendRoleBlock);
  for (const [role, frontendModules] of frontendRoles) assert.deepEqual(frontendModules, backendRoles.get(role)?.sort(), `screen and API permissions differ for ${role}`);
});

let server;
let baseUrl;
let tempDir;

async function freePort() {
  return new Promise((resolve, reject) => {
    const listener = net.createServer();
    listener.once('error', reject);
    listener.listen(0, '127.0.0.1', () => {
      const { port } = listener.address();
      listener.close(error => error ? reject(error) : resolve(port));
    });
  });
}

async function waitForServer() {
  for (let attempt = 0; attempt < 80; attempt++) {
    try {
      const response = await fetch(baseUrl);
      if (response.ok) return;
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 50));
  }
  throw new Error('Nexora server did not start in time');
}

function childExitWithin(ms) {
  return new Promise(resolve => {
    const timer = setTimeout(() => resolve(false), ms);
    timer.unref();
    server.once('exit', () => { clearTimeout(timer); resolve(true); });
  });
}

async function request(route, { method = 'GET', body, cookie } = {}) {
  const response = await fetch(`${baseUrl}${route}`, {
    method,
    headers: {
      ...(body === undefined ? {} : { 'content-type': 'application/json' }),
      ...(cookie ? { cookie } : {})
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) })
  });
  const payload = await response.json();
  return { response, payload, cookie: response.headers.get('set-cookie')?.split(';')[0] };
}

async function register(name, email, organizationName) {
  const result = await request('/api/register', {
    method: 'POST',
    body: { name, email, organizationName, password: 'correct-horse-battery-staple' }
  });
  assert.equal(result.response.status, 201, JSON.stringify(result.payload));
  return { cookie: result.cookie, user: result.payload.user };
}

async function create(route, body, cookie) {
  const result = await request(`/api/${route}`, { method: 'POST', body, cookie });
  assert.equal(result.response.status, 201, JSON.stringify(result.payload));
  return result.payload.record;
}

before(async () => {
  tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'nexora-phase14-'));
  const port = await freePort();
  baseUrl = `http://127.0.0.1:${port}`;
  server = spawn(process.execPath, [path.join(__dirname, '..', 'backend', 'server.js')], {
    env: { ...process.env, NODE_ENV: 'development', PORT: String(port), NEXORA_DATA_FILE: path.join(tempDir, 'store.json') },
    stdio: 'ignore'
  });
  await waitForServer();
});

after(async () => {
  if (server && server.exitCode === null) {
    server.kill('SIGTERM');
    const graceful = await childExitWithin(2000);
    if (!graceful && server.exitCode === null) {
      server.kill('SIGKILL');
      await childExitWithin(1000);
    }
  }
  if (tempDir) fs.rmSync(tempDir, { recursive: true, force: true });
});

test('Phases 1–5 local workflows and registries stay tenant-scoped', async () => {
  const page = await fetch(baseUrl);
  assert.equal(page.status, 200);
  const html = await page.text();
  assert.match(html, /Nexora Enterprise 360/);
  assert.match(html, /id="app-splash"/);
  assert.match(appSource, /finally\{dismissSplash\(\);\}/, 'startup should dismiss the splash on success or failure');
  const styles = await fetch(`${baseUrl}/styles.css`);
  assert.equal(styles.status, 200);
  assert.match(await styles.text(), /\.splash-screen/);
  const screenModule = await fetch(`${baseUrl}/apps/crm/screens/leads/screen.js`);
  assert.equal(screenModule.status, 200);
  assert.match(screenModule.headers.get('content-type'), /javascript/);
  assert.match(await screenModule.text(), /Lead name/);
  const screenIndex = await fetch(`${baseUrl}/screens/index.js`);
  assert.equal(screenIndex.status, 200);
  assert.match(await screenIndex.text(), /warehouse_locations/);
  const customRenderer = await fetch(`${baseUrl}/apps/platform/screens/dashboard/render.js`);
  assert.equal(customRenderer.status, 200);
  assert.match(await customRenderer.text(), /Screen-specific rendering for dashboard/);
  const publicPage = await fetch(`${baseUrl}/track`);
  assert.equal(publicPage.status, 200);
  const brandImage = await fetch(`${baseUrl}/images/nexora-mark.svg`);
  assert.equal(brandImage.status, 200);
  assert.match(brandImage.headers.get('content-type'), /image\/svg\+xml/);

  const alpha = await register('Owner Alpha', 'owner.alpha@example.test', 'Alpha Freight');
  const beta = await register('Owner Beta', 'owner.beta@example.test', 'Beta Freight');
  await create('automations', { name: 'Lead conversion audit', triggerEvent: 'lead.converted', moduleFilter: 'leads', action: 'Write audit event', status: 'Active' }, alpha.cookie);
  await create('subscriptions', { name: 'Local trial', plan: 'Starter', billingCycle: 'Monthly', seatLimit: '4', status: 'Trial' }, alpha.cookie);
  await create('integrations', { name: 'Carrier connector plan', provider: 'Local registry', direction: 'Inbound', status: 'Planned' }, alpha.cookie);
  const segment = await create('segments', { name: 'Referral leads', audience: 'Leads', filterField: 'source', filterValue: 'Referral', status: 'Active' }, alpha.cookie);
  await create('campaigns', { name: 'Referral welcome', channel: 'Email', segmentId: segment.id, subject: 'Welcome', sentCount: '10', openCount: '5', clickCount: '1', status: 'Planned' }, alpha.cookie);
  const alphaBootstrap = await request('/api/bootstrap', { cookie: alpha.cookie });
  const betaBootstrap = await request('/api/bootstrap', { cookie: beta.cookie });
  assert.equal(alphaBootstrap.payload.records.automations.length, 1);
  assert.equal(alphaBootstrap.payload.records.subscriptions.length, 1);
  assert.equal(alphaBootstrap.payload.records.integrations.length, 1);
  assert.equal(alphaBootstrap.payload.records.segments.length, 1);
  assert.equal(alphaBootstrap.payload.records.campaigns.length, 1);
  assert.equal(betaBootstrap.payload.records.automations.length, 0);
  assert.equal(betaBootstrap.payload.records.subscriptions.length, 0);
  assert.equal(betaBootstrap.payload.records.integrations.length, 0);
  assert.equal(betaBootstrap.payload.records.segments.length, 0);
  assert.equal(betaBootstrap.payload.records.campaigns.length, 0);
  const documentUpload = await request('/api/documents', { method: 'POST', cookie: alpha.cookie, body: { fileName: 'notes.txt', contentType: 'text/plain', category: 'Project', contentBase64: Buffer.from('Local project document').toString('base64') } });
  assert.equal(documentUpload.response.status, 201);
  const uploadedDocument = documentUpload.payload.record;
  const docListForAlpha = await request('/api/documents', { cookie: alpha.cookie });
  const docListForBeta = await request('/api/documents', { cookie: beta.cookie });
  assert.equal(docListForAlpha.payload.records.length, 1);
  assert.equal(docListForBeta.payload.records.length, 0);
  const docFileForBeta = await request(`/api/documents/${uploadedDocument.id}/file`, { cookie: beta.cookie });
  assert.equal(docFileForBeta.response.status, 404);
  const docFileForAlpha = await fetch(`${baseUrl}/api/documents/${uploadedDocument.id}/file`, { headers: { cookie: alpha.cookie } });
  assert.equal(await docFileForAlpha.text(), 'Local project document');
  const invalidDocumentType = await request('/api/documents', { method: 'POST', cookie: alpha.cookie, body: { fileName: 'script.js', contentType: 'application/javascript', category: 'Project', contentBase64: Buffer.from('alert(1)').toString('base64') } });
  assert.equal(invalidDocumentType.response.status, 400);
  const deleteDocument = await request(`/api/documents/${uploadedDocument.id}`, { method: 'DELETE', cookie: alpha.cookie });
  assert.equal(deleteDocument.response.status, 200);
  const customer = await create('customers', {
    name: 'Alpha Customer', email: 'customer.alpha@example.test', company: 'Alpha Customer', status: 'Active'
  }, alpha.cookie);
  const customerDocument = await request('/api/documents', { method: 'POST', cookie: alpha.cookie, body: { fileName: 'customer-notes.txt', contentType: 'text/plain', category: 'Customer', entityModule: 'customers', entityId: customer.id, contentBase64: Buffer.from('Private customer notes').toString('base64') } });
  assert.equal(customerDocument.response.status, 201, JSON.stringify(customerDocument.payload));
  assert.equal(customerDocument.payload.record.entityId, customer.id);
  const linkedDocuments = await request('/api/documents', { cookie: alpha.cookie });
  assert.equal(linkedDocuments.payload.records.find(row => row.id === customerDocument.payload.record.id).entityModule, 'customers');
  const deleteLinkedCustomer = await request(`/api/customers/${customer.id}`, { method: 'DELETE', cookie: alpha.cookie });
  assert.equal(deleteLinkedCustomer.response.status, 409);
  const crossTenantDocumentLink = await request('/api/documents', { method: 'POST', cookie: beta.cookie, body: { fileName: 'wrong-link.txt', contentType: 'text/plain', entityModule: 'customers', entityId: customer.id, contentBase64: Buffer.from('not allowed').toString('base64') } });
  assert.equal(crossTenantDocumentLink.response.status, 400);
  const lead = await create('leads', {
    name: 'Alpha Prospect', email: 'prospect.alpha@example.test', company: 'Prospect Co', source: 'Website', status: 'Qualified'
  }, alpha.cookie);
  assert.equal(lead.leadScore, 85);
  const duplicateLead = await request('/api/leads', { method: 'POST', cookie: alpha.cookie, body: { name: 'Duplicate Prospect', email: 'prospect.alpha@example.test', status: 'New' } });
  assert.equal(duplicateLead.response.status, 409);
  const sameEmailInSeparateTenant = await create('leads', { name: 'Beta Prospect', email: 'prospect.alpha@example.test', source: 'Referral', status: 'New' }, beta.cookie);
  assert.equal(sameEmailInSeparateTenant.email, 'prospect.alpha@example.test');
  const converted = await request(`/api/leads/${lead.id}/convert`, { method: 'POST', body: {}, cookie: alpha.cookie });
  assert.equal(converted.response.status, 201);
  const automationLog = await request('/api/bootstrap', { cookie: alpha.cookie });
  assert.ok(automationLog.payload.audit.some(row => row.action === 'automation.executed: Lead conversion audit'));
  assert.equal(automationLog.payload.notifications.length, 1);
  const privateNotifications = await request('/api/notifications', { cookie: beta.cookie });
  assert.equal(privateNotifications.payload.records.length, 0);
  const markRead = await request(`/api/notifications/${automationLog.payload.notifications[0].id}/read`, { method: 'PATCH', cookie: alpha.cookie, body: {} });
  assert.ok(markRead.payload.record.readAt);
  const duplicateConversion = await request(`/api/leads/${lead.id}/convert`, { method: 'POST', body: {}, cookie: alpha.cookie });
  assert.equal(duplicateConversion.response.status, 409);
  const shipment = await create('shipments', {
    reference: 'ALPHA-1001', customerId: customer.id, mode: 'Road', origin: 'Karachi',
    destination: 'Lahore', freightCost: '120', insuranceCost: '15', estimatedDelivery: '2026-12-05', status: 'Booked'
  }, alpha.cookie);
  assert.match(shipment.trackingNumber, /^NX-[A-F0-9]{12}$/);

  const vehicle = await create('fleet', {
    name: 'Alpha Truck 1', registration: 'ALPHA-TRK-1', vehicleType: 'Truck', capacity: '6000', status: 'Available'
  }, alpha.cookie);
  const driver = await create('drivers', {
    name: 'Driver Alpha', email: 'driver.alpha@example.test', licenseNumber: 'LIC-100',
    licenseExpiry: '2027-12-01', phone: '+923001234567', status: 'Available'
  }, alpha.cookie);
  const maintenance = await create('maintenance', { name: 'Oil service', vehicleId: vehicle.id, serviceType: 'Oil change', serviceDate: '2026-12-01', cost: '80', status: 'Completed' }, alpha.cookie);
  const fuel = await create('fuel_records', { name: 'Fuel stop 1', vehicleId: vehicle.id, fuelDate: '2026-12-02', quantity: '40', unitCost: '1.5', totalCost: '60', odometer: '12000', station: 'Local station' }, alpha.cookie);
  const attendance = await create('driver_attendance', { name: 'Driver present', driverId: driver.id, attendanceDate: '2026-12-02', status: 'Present' }, alpha.cookie);
  assert.equal(maintenance.vehicleId, vehicle.id);
  assert.equal(fuel.vehicleId, vehicle.id);
  assert.equal(attendance.driverId, driver.id);
  const trip = await create('trips', {
    name: 'TRIP-1001', shipmentId: shipment.id, vehicleId: vehicle.id, driverId: driver.id,
    scheduledDate: '2026-12-04', origin: 'Karachi', destination: 'Lahore', status: 'Planned'
  }, alpha.cookie);
  const assignedFleet = await request('/api/fleet', { cookie: alpha.cookie });
  assert.equal(assignedFleet.payload.records.find(row => row.id === vehicle.id).status, 'Assigned');
  const manualFleetStatus = await request(`/api/fleet/${vehicle.id}`, {
    method: 'PUT', cookie: alpha.cookie, body: { status: 'Maintenance' }
  });
  assert.equal(manualFleetStatus.response.status, 409);
  const manualDriverStatus = await request(`/api/drivers/${driver.id}`, {
    method: 'PUT', cookie: alpha.cookie, body: { status: 'On leave' }
  });
  assert.equal(manualDriverStatus.response.status, 409);

  const duplicateTrip = await request('/api/trips', {
    method: 'POST', cookie: alpha.cookie,
    body: { name: 'TRIP-1002', shipmentId: shipment.id, vehicleId: vehicle.id, driverId: driver.id, scheduledDate: '2026-12-05', origin: 'Karachi', destination: 'Lahore', status: 'Planned' }
  });
  assert.equal(duplicateTrip.response.status, 409);

  await create('tracking', {
    shipmentId: shipment.id, eventType: 'In transit', location: 'Hyderabad', eventTime: '2026-12-04', notes: 'Departed hub'
  }, alpha.cookie);
  const gpsEvent = await create('tracking', {
    shipmentId: shipment.id, eventType: 'Location update', location: 'GPS 24.8607, 67.0011', eventTime: '2026-12-04',
    latitude: '24.8607', longitude: '67.0011', accuracyMeters: '12'
  }, alpha.cookie);
  assert.equal(gpsEvent.latitude, '24.8607');
  const invalidGps = await request('/api/tracking', { method: 'POST', cookie: alpha.cookie, body: { shipmentId: shipment.id, eventType: 'Location update', latitude: '91', longitude: '67' } });
  assert.equal(invalidGps.response.status, 400);
  let shipments = await request('/api/shipments', { cookie: alpha.cookie });
  assert.equal(shipments.payload.records.find(row => row.id === shipment.id).status, 'In transit');
  await create('deliveries', {
    shipmentId: shipment.id, recipient: 'Receiving Team', deliveredAt: '2026-12-05',
    proofNotes: 'Signed at receiving desk', signatureName: 'Receiver Alpha', status: 'Delivered'
  }, alpha.cookie);
  const completedTrips = await request('/api/trips', { cookie: alpha.cookie });
  assert.equal(completedTrips.payload.records.find(row => row.id === trip.id).status, 'Completed');
  const freeFleet = await request('/api/fleet', { cookie: alpha.cookie });
  assert.equal(freeFleet.payload.records.find(row => row.id === vehicle.id).status, 'Available');

  const product = await create('products', { name: 'Packing cartons', sku: 'BOX-001', category: 'Packaging', unit: 'Each', costPrice: '2', salePrice: '5', reorderLevel: '3', status: 'Active' }, alpha.cookie);
  assert.equal(product.stock, '0');
  assert.match(product.barcode, /^NX[A-F0-9]{12}$/);
  const betaProducts = await request('/api/products', { cookie: beta.cookie });
  assert.deepEqual(betaProducts.payload.records, []);
  const warehouse = await create('warehouses', { name: 'Karachi warehouse', code: 'KHI-01', address: 'Karachi', status: 'Active' }, alpha.cookie);
  const supplier = await create('suppliers', { name: 'Carton supplier', email: 'supplier.alpha@example.test', status: 'Active' }, alpha.cookie);
  const crossTenantPurchase = await request('/api/purchase_orders', { method: 'POST', cookie: beta.cookie, body: { name: 'PO-CROSS', supplierId: supplier.id, productId: product.id, warehouseId: warehouse.id, quantity: '1', unitCost: '2', status: 'Draft' } });
  assert.equal(crossTenantPurchase.response.status, 400);
  const purchaseOrder = await create('purchase_orders', { name: 'PO-BOX-1', supplierId: supplier.id, productId: product.id, warehouseId: warehouse.id, quantity: '12', unitCost: '2', status: 'Draft' }, alpha.cookie);
  const poApproved = await request(`/api/purchase_orders/${purchaseOrder.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Approved' } });
  assert.equal(poApproved.response.status, 200);
  const poReceived = await request(`/api/purchase_orders/${purchaseOrder.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Received' } });
  assert.equal(poReceived.response.status, 200);
  let productList = await request('/api/products', { cookie: alpha.cookie });
  assert.equal(productList.payload.records.find(row => row.id === product.id).stock, '12');
  const salesOrder = await create('sales_orders', { name: 'SO-BOX-1', customerId: customer.id, productId: product.id, warehouseId: warehouse.id, quantity: '13', unitPrice: '5', status: 'Draft' }, alpha.cookie);
  await request(`/api/sales_orders/${salesOrder.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Approved' } });
  const linkedShipment = await create('shipments', { reference: 'ALPHA-1002', customerId: customer.id, salesOrderId: salesOrder.id, mode: 'Road', origin: 'Karachi', destination: 'Lahore', status: 'Booked' }, alpha.cookie);
  let salesOrders = await request('/api/sales_orders', { cookie: alpha.cookie });
  assert.equal(salesOrders.payload.records.find(row => row.id === salesOrder.id).shipmentId, linkedShipment.id);
  await request(`/api/sales_orders/${salesOrder.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Picking' } });
  await request(`/api/sales_orders/${salesOrder.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Packed' } });
  const oversell = await request(`/api/sales_orders/${salesOrder.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Fulfilled' } });
  assert.equal(oversell.response.status, 409);
  const extraOrder = await create('purchase_orders', { name: 'PO-BOX-2', supplierId: supplier.id, productId: product.id, warehouseId: warehouse.id, quantity: '2', unitCost: '2', status: 'Draft' }, alpha.cookie);
  await request(`/api/purchase_orders/${extraOrder.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Approved' } });
  await request(`/api/purchase_orders/${extraOrder.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Received' } });
  const saleFulfilled = await request(`/api/sales_orders/${salesOrder.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Fulfilled' } });
  assert.equal(saleFulfilled.response.status, 200);
  await create('deliveries', { shipmentId: linkedShipment.id, recipient: 'Sales order recipient', deliveredAt: '2026-12-06', proofNotes: 'Local delivery confirmation', status: 'Delivered' }, alpha.cookie);
  shipments = await request('/api/shipments', { cookie: alpha.cookie });
  assert.equal(shipments.payload.records.find(row => row.id === linkedShipment.id).status, 'Delivered');
  productList = await request('/api/products', { cookie: alpha.cookie });
  assert.equal(productList.payload.records.find(row => row.id === product.id).stock, '1');
  const secondWarehouse = await create('warehouses', { name: 'Lahore warehouse', code: 'LHE-01', address: 'Lahore', status: 'Active' }, alpha.cookie);
  const transfer = await create('stock_movements', { name: 'MOVE-BOX-1', productId: product.id, warehouseId: warehouse.id, destinationWarehouseId: secondWarehouse.id, direction: 'Transfer', quantity: '1' }, alpha.cookie);
  assert.equal(transfer.direction, 'Transfer');
  const duplicateMovement = await request('/api/stock_movements', { method: 'POST', cookie: alpha.cookie, body: { name: 'MOVE-BOX-1', productId: product.id, warehouseId: warehouse.id, destinationWarehouseId: secondWarehouse.id, direction: 'Transfer', quantity: '1' } });
  assert.equal(duplicateMovement.response.status, 409);
  const wrongWarehouseIssue = await request('/api/stock_movements', { method: 'POST', cookie: alpha.cookie, body: { name: 'ISSUE-WRONG-WH', productId: product.id, warehouseId: warehouse.id, direction: 'Issue', quantity: '1' } });
  assert.equal(wrongWarehouseIssue.response.status, 409);
  const movementCountBeforeRejectedIssue = await request('/api/stock_movements', { cookie: alpha.cookie });
  assert.equal(movementCountBeforeRejectedIssue.payload.records.length, 4);
  await create('stock_movements', { name: 'ISSUE-BOX-1', productId: product.id, warehouseId: secondWarehouse.id, direction: 'Issue', quantity: '1' }, alpha.cookie);
  productList = await request('/api/products', { cookie: alpha.cookie });
  assert.equal(productList.payload.records.find(row => row.id === product.id).stock, '0');
  const movementEdit = await request(`/api/stock_movements/${transfer.id}`, { method: 'PUT', cookie: alpha.cookie, body: { direction: 'Issue' } });
  assert.equal(movementEdit.response.status, 409);
  const movementDelete = await request(`/api/stock_movements/${transfer.id}`, { method: 'DELETE', cookie: alpha.cookie });
  assert.equal(movementDelete.response.status, 409);
  const sourceBin = await create('warehouse_locations', { name: 'KHI A-01', warehouseId: warehouse.id, zone: 'A', aisle: '01', bin: '01', status: 'Active' }, alpha.cookie);
  const targetBin = await create('warehouse_locations', { name: 'LHE B-01', warehouseId: secondWarehouse.id, zone: 'B', aisle: '01', bin: '01', status: 'Active' }, alpha.cookie);
  await create('stock_movements', { name: 'RECEIVE-BIN-1', productId: product.id, warehouseId: warehouse.id, warehouseLocationId: sourceBin.id, direction: 'Receive', quantity: '3' }, alpha.cookie);
  const binTransfer = await create('stock_movements', { name: 'TRANSFER-BIN-1', productId: product.id, warehouseId: warehouse.id, warehouseLocationId: sourceBin.id, destinationWarehouseId: secondWarehouse.id, destinationLocationId: targetBin.id, direction: 'Transfer', quantity: '2' }, alpha.cookie);
  assert.equal(binTransfer.destinationLocationId, targetBin.id);
  const wrongBinIssue = await request('/api/stock_movements', { method: 'POST', cookie: alpha.cookie, body: { name: 'ISSUE-WRONG-BIN', productId: product.id, warehouseId: warehouse.id, warehouseLocationId: sourceBin.id, direction: 'Issue', quantity: '2' } });
  assert.equal(wrongBinIssue.response.status, 409);
  const alphaLocations = await request('/api/warehouse_locations', { cookie: alpha.cookie });
  const betaLocations = await request('/api/warehouse_locations', { cookie: beta.cookie });
  assert.equal(alphaLocations.payload.records.length, 2);
  assert.deepEqual(betaLocations.payload.records, []);

  const supplierQuote = await create('supplier_quotes', { name: 'QUOTE-BOX-1', supplierId: supplier.id, productId: product.id, quotedUnitCost: '2', validUntil: '2027-01-31', status: 'Draft' }, alpha.cookie);
  const acceptTooEarly = await request(`/api/supplier_quotes/${supplierQuote.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Accepted' } });
  assert.equal(acceptTooEarly.response.status, 409);
  for (const status of ['Requested', 'Received', 'Accepted']) {
    const transition = await request(`/api/supplier_quotes/${supplierQuote.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status } });
    assert.equal(transition.response.status, 200, JSON.stringify(transition.payload));
  }
  const tapeProduct = await create('products', { name: 'Packing tape', sku: 'TAPE-002', category: 'Packaging', unit: 'Each', costPrice: '1', salePrice: '3', reorderLevel: '1', status: 'Active' }, alpha.cookie);
  const quotePriceMismatch = await request('/api/purchase_orders', { method: 'POST', cookie: alpha.cookie, body: { name: 'PO-QUOTE-WRONG', supplierId: supplier.id, supplierQuoteId: supplierQuote.id, productId: product.id, warehouseId: warehouse.id, quantity: '1', unitCost: '3', status: 'Draft' } });
  assert.equal(quotePriceMismatch.response.status, 400);
  const tapeVariant = await create('product_variants', { name: 'Wide roll', productId: tapeProduct.id, sku: 'TAPE-002-WIDE', barcode: 'VAR-TAPE-002', attributes: 'Width: 48 mm', costPrice: '1.2', salePrice: '3.5', status: 'Active' }, alpha.cookie);
  const quoteOrder = await create('purchase_orders', { name: 'PO-QUOTE-1', supplierId: supplier.id, supplierQuoteId: supplierQuote.id, productId: product.id, warehouseId: warehouse.id, quantity: '3', unitCost: '2', status: 'Draft' }, alpha.cookie);
  const purchaseLine = await create('purchase_order_lines', { purchaseOrderId: quoteOrder.id, productId: tapeProduct.id, variantId: tapeVariant.id, quantity: '5', unitCost: '1', batchNumber: 'LOT-TAPE-01', expiryDate: '2027-01-31' }, alpha.cookie);
  await request(`/api/purchase_orders/${quoteOrder.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Approved' } });
  const quoteReceipt = await request(`/api/purchase_orders/${quoteOrder.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Received' } });
  assert.equal(quoteReceipt.response.status, 200);
  const tapeLots = await request('/api/inventory_batches', { cookie: alpha.cookie });
  assert.equal(tapeLots.payload.records.find(row => row.name === 'LOT-TAPE-01').quantity, '5');
  const editReceivedPurchaseLine = await request(`/api/purchase_order_lines/${purchaseLine.id}`, { method: 'PUT', cookie: alpha.cookie, body: { quantity: '6' } });
  assert.equal(editReceivedPurchaseLine.response.status, 409);
  const editAcceptedQuote = await request(`/api/supplier_quotes/${supplierQuote.id}`, { method: 'PUT', cookie: alpha.cookie, body: { quotedUnitCost: '2.5' } });
  assert.equal(editAcceptedQuote.response.status, 409);
  const purchaseReturn = await create('purchase_returns', { name: 'RET-BOX-1', purchaseOrderId: quoteOrder.id, purchaseOrderLineId: purchaseLine.id, quantity: '2', reason: 'Damaged tape', status: 'Draft' }, alpha.cookie);
  const postedReturn = await request(`/api/purchase_returns/${purchaseReturn.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Posted' } });
  assert.equal(postedReturn.response.status, 200, JSON.stringify(postedReturn.payload));
  assert.ok(postedReturn.payload.record.stockMovementId);
  const deletePostedReturn = await request(`/api/purchase_returns/${purchaseReturn.id}`, { method: 'DELETE', cookie: alpha.cookie });
  assert.equal(deletePostedReturn.response.status, 409);
  const overReturn = await create('purchase_returns', { name: 'RET-BOX-2', purchaseOrderId: quoteOrder.id, purchaseOrderLineId: purchaseLine.id, quantity: '4', reason: 'More damaged stock', status: 'Draft' }, alpha.cookie);
  const rejectedOverReturn = await request(`/api/purchase_returns/${overReturn.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Posted' } });
  assert.equal(rejectedOverReturn.response.status, 409);
  const tapeLotAfterReturn = await request('/api/inventory_batches', { cookie: alpha.cookie });
  assert.equal(tapeLotAfterReturn.payload.records.find(row => row.name === 'LOT-TAPE-01').quantity, '3');
  productList = await request('/api/products', { cookie: alpha.cookie });
  assert.equal(productList.payload.records.find(row => row.id === product.id).stock, '6');
  assert.equal(productList.payload.records.find(row => row.id === tapeProduct.id).stock, '3');
  const multiSalesOrder = await create('sales_orders', { name: 'SO-MULTI-1', customerId: customer.id, productId: product.id, warehouseId: warehouse.id, quantity: '1', unitPrice: '5', status: 'Draft' }, alpha.cookie);
  const salesLine = await create('sales_order_lines', { salesOrderId: multiSalesOrder.id, productId: tapeProduct.id, variantId: tapeVariant.id, quantity: '2', unitPrice: '3' }, alpha.cookie);
  for (const status of ['Approved', 'Picking', 'Packed']) await request(`/api/sales_orders/${multiSalesOrder.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status } });
  const multiSalesFulfilled = await request(`/api/sales_orders/${multiSalesOrder.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Fulfilled' } });
  assert.equal(multiSalesFulfilled.response.status, 200, JSON.stringify(multiSalesFulfilled.payload));
  const lateSalesLine = await request('/api/sales_order_lines', { method: 'POST', cookie: alpha.cookie, body: { salesOrderId: multiSalesOrder.id, productId: tapeProduct.id, quantity: '1', unitPrice: '3' } });
  assert.equal(lateSalesLine.response.status, 400);
  productList = await request('/api/products', { cookie: alpha.cookie });
  assert.equal(productList.payload.records.find(row => row.id === product.id).stock, '5');
  assert.equal(productList.payload.records.find(row => row.id === tapeProduct.id).stock, '1');
  const tapeLotAfterFulfillment = await request('/api/inventory_batches', { cookie: alpha.cookie });
  assert.equal(tapeLotAfterFulfillment.payload.records.find(row => row.name === 'LOT-TAPE-01').quantity, '1');
  const lotMovements = await request('/api/stock_movements', { cookie: alpha.cookie });
  assert.ok(lotMovements.payload.records.some(row => row.variantId === tapeVariant.id && row.direction === 'Issue'));

  const supplierBill = await create('supplier_bills', { name: 'SUP-BILL-001', supplierId: supplier.id, billDate: '2026-12-03', dueDate: '2026-12-20', amount: '100', status: 'Draft' }, alpha.cookie);
  await request(`/api/supplier_bills/${supplierBill.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Submitted' } });
  const approval = await create('approval_requests', { name: 'APPROVE-SUP-BILL-001', resourceModule: 'supplier_bills', resourceId: supplierBill.id, approvalLevels: '2', status: 'Draft' }, alpha.cookie);
  await request(`/api/approval_requests/${approval.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Submitted' } });
  const approvalOne = await request(`/api/approval_requests/${approval.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Approved' } });
  assert.equal(approvalOne.payload.record.status, 'Submitted');
  assert.equal(approvalOne.payload.record.currentLevel, '1');
  const approvalTwo = await request(`/api/approval_requests/${approval.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Approved' } });
  assert.equal(approvalTwo.payload.record.status, 'Approved');
  assert.equal(approvalTwo.payload.record.approvals.length, 3);
  const approvedSupplierBill = await request(`/api/supplier_bills/${supplierBill.id}`, { cookie: alpha.cookie });
  assert.equal(approvedSupplierBill.payload.records[0].status, 'Approved');
  const supplierPayment = await create('supplier_bill_payments', { name: 'SUP-PAY-001', supplierBillId: supplierBill.id, paidDate: '2026-12-04', amount: '40', method: 'Bank transfer', reference: 'TX-AP-001' }, alpha.cookie);
  const paidSupplierBill = await request(`/api/supplier_bills/${supplierBill.id}`, { cookie: alpha.cookie });
  assert.equal(paidSupplierBill.payload.records[0].paidAmount, '40');
  assert.equal(paidSupplierBill.payload.records[0].status, 'Partially paid');
  const bankAccount = await create('bank_accounts', { name: 'Operating account', accountNumberLast4: '1234', currency: 'USD', openingBalance: '1000', status: 'Active' }, alpha.cookie);
  const bankTransaction = await create('bank_transactions', { name: 'TX-AP-001', bankAccountId: bankAccount.id, transactionDate: '2026-12-04', description: 'Supplier payment', amount: '40', direction: 'Out', paymentModule: 'supplier_bill_payments', paymentId: supplierPayment.id, status: 'Unmatched' }, alpha.cookie);
  const reconciledTransaction = await request(`/api/bank_transactions/${bankTransaction.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Reconciled' } });
  assert.equal(reconciledTransaction.response.status, 200, JSON.stringify(reconciledTransaction.payload));
  const duplicateReconciliation = await request('/api/bank_transactions', { method: 'POST', cookie: alpha.cookie, body: { name: 'TX-AP-DUP', bankAccountId: bankAccount.id, transactionDate: '2026-12-04', description: 'Duplicate match', amount: '40', direction: 'Out', paymentModule: 'supplier_bill_payments', paymentId: supplierPayment.id, status: 'Reconciled' } });
  assert.equal(duplicateReconciliation.response.status, 400);

  const project = await create('projects', { name: 'Warehouse setup', owner: 'Owner Alpha', budget: '1000', progress: '10', status: 'Active' }, alpha.cookie);
  const milestone = await create('project_milestones', { name: 'Warehouse handover', projectId: project.id, owner: 'Owner Alpha', dueDate: '2026-12-20', progress: '25', status: 'In progress' }, alpha.cookie);
  assert.equal(milestone.projectId, project.id);
  const invalidMilestone = await request('/api/project_milestones', { method: 'POST', cookie: alpha.cookie, body: { name: 'Invalid checkpoint', projectId: project.id, progress: '101', status: 'Planned' } });
  assert.equal(invalidMilestone.response.status, 400);
  const task = await create('tasks', { name: 'Set up stock area', projectId: project.id, assignee: 'Owner Alpha', priority: 'High', status: 'Todo' }, alpha.cookie);
  const taskComment = await create('task_comments', { taskId: task.id, comment: 'Confirm shelving plan before work starts', visibility: 'Internal' }, alpha.cookie);
  assert.equal(taskComment.author, 'Owner Alpha');
  const editTaskComment = await request(`/api/task_comments/${taskComment.id}`, { method: 'PUT', cookie: alpha.cookie, body: { comment: 'Rewrite history' } });
  assert.equal(editTaskComment.response.status, 409);
  const deleteTaskComment = await request(`/api/task_comments/${taskComment.id}`, { method: 'DELETE', cookie: alpha.cookie });
  assert.equal(deleteTaskComment.response.status, 409);
  const deleteCommentedTask = await request(`/api/tasks/${task.id}`, { method: 'DELETE', cookie: alpha.cookie });
  assert.equal(deleteCommentedTask.response.status, 409);
  const supportTicket = await create('tickets', { name: 'Update delivery address', customer: 'Alpha Customer', priority: 'Normal', owner: 'Owner Alpha', slaDueAt: '2020-01-01T00:00', status: 'Open' }, alpha.cookie);
  const ticketComment = await create('ticket_comments', { ticketId: supportTicket.id, comment: 'Customer confirmed the new address', visibility: 'Customer update' }, alpha.cookie);
  assert.equal(ticketComment.ticketId, supportTicket.id);
  const deleteCommentedTicket = await request(`/api/tickets/${supportTicket.id}`, { method: 'DELETE', cookie: alpha.cookie });
  assert.equal(deleteCommentedTicket.response.status, 409);
  const crossTenantComment = await request('/api/task_comments', { method: 'POST', cookie: beta.cookie, body: { taskId: task.id, comment: 'Cross tenant access' } });
  assert.equal(crossTenantComment.response.status, 400);
  const employee = await create('employees', { name: 'Warehouse teammate', email: 'worker.alpha@example.test', department: 'Operations', jobTitle: 'Coordinator', startDate: '2026-12-01', salary: '36000', status: 'Active' }, alpha.cookie);
  const timesheet = await create('timesheets', { name: 'Setup work', employeeId: employee.id, projectId: project.id, taskId: task.id, workDate: '2026-12-02', hours: '3.5', status: 'Draft' }, alpha.cookie);
  const timesheetSubmitted = await request(`/api/timesheets/${timesheet.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Submitted' } });
  assert.equal(timesheetSubmitted.response.status, 200);
  assert.equal(timesheet.projectId, project.id);
  const taskDone = await request(`/api/tasks/${task.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Done' } });
  assert.equal(taskDone.response.status, 200);
  const projectList = await request('/api/projects', { cookie: alpha.cookie });
  assert.equal(projectList.payload.records.find(row => row.id === project.id).progress, '100');
  const prerequisite = await create('tasks', { name: 'Approve drawing', projectId: project.id, dueDate: '2026-12-10', recurrence: 'Never', status: 'Todo' }, alpha.cookie);
  const repeatingTask = await create('tasks', { name: 'Weekly safety check', projectId: project.id, parentTaskId: task.id, dependsOnTaskId: prerequisite.id, dueDate: '2026-12-11', recurrence: 'Weekly', status: 'Todo' }, alpha.cookie);
  const blockedTaskCompletion = await request(`/api/tasks/${repeatingTask.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Done' } });
  assert.equal(blockedTaskCompletion.response.status, 400);
  await request(`/api/tasks/${prerequisite.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Done' } });
  const repeatingTaskDone = await request(`/api/tasks/${repeatingTask.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Done' } });
  assert.equal(repeatingTaskDone.response.status, 200);
  const taskRowsAfterRepeat = await request('/api/tasks', { cookie: alpha.cookie });
  assert.ok(taskRowsAfterRepeat.payload.records.some(row => row.recurrenceParentId === repeatingTask.id && row.dueDate === '2026-12-18' && row.dependsOnTaskId === repeatingTask.id));
  await create('tasks', { name: 'Past due alert check', projectId: project.id, dueDate: '2020-01-01', status: 'Todo' }, alpha.cookie);
  const expense = await create('expenses', { name: 'EXP-PROJECT-1', projectId: project.id, employeeId: employee.id, category: 'Supplies', amount: '25', expenseDate: '2026-12-02', status: 'Draft' }, alpha.cookie);
  assert.equal(expense.projectId, project.id);
  await request(`/api/expenses/${expense.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Submitted' } });
  const expenseApproved = await request(`/api/expenses/${expense.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Approved' } });
  assert.equal(expenseApproved.response.status, 200);
  const invoice = await create('invoices', { name: 'INV-ALPHA-1', customerId: customer.id, shipmentId: linkedShipment.id, amount: '50', issueDate: '2026-12-01', status: 'Sent' }, alpha.cookie);
  await create('payments', { name: 'PAY-ALPHA-1', invoiceId: invoice.id, amount: '20', paymentDate: '2026-12-02', method: 'Bank transfer', status: 'Recorded' }, alpha.cookie);
  const invoicesAfterPayment = await request('/api/invoices', { cookie: alpha.cookie });
  assert.equal(invoicesAfterPayment.payload.records.find(row => row.id === invoice.id).status, 'Partially paid');
  const overpayment = await request('/api/payments', { method: 'POST', cookie: alpha.cookie, body: { name: 'PAY-OVER', invoiceId: invoice.id, amount: '31', paymentDate: '2026-12-03', method: 'Cash', status: 'Recorded' } });
  assert.equal(overpayment.response.status, 409);
  await create('payments', { name: 'PAY-ALPHA-2', invoiceId: invoice.id, amount: '30', paymentDate: '2026-12-03', method: 'Cash', status: 'Recorded' }, alpha.cookie);
  const invoicePaidStatusEdit = await request(`/api/invoices/${invoice.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Sent' } });
  assert.equal(invoicePaidStatusEdit.response.status, 409);
  const paidInvoiceList = await request('/api/invoices', { cookie: alpha.cookie });
  assert.equal(paidInvoiceList.payload.records.find(row => row.id === invoice.id).status, 'Paid');
  const account = await create('accounts', { name: 'Accounts receivable', code: '1100', accountType: 'Asset', openingBalance: '0', status: 'Active' }, alpha.cookie);
  const incomeAccount = await create('accounts', { name: 'Sales income', code: '4100', accountType: 'Income', openingBalance: '0', status: 'Active' }, alpha.cookie);
  const journal = await create('journal_entries', { name: 'JE-1', entryDate: '2026-12-02', debitAccountCode: account.code, creditAccountCode: incomeAccount.code, description: 'Balanced local sales entry', amount: '50' }, alpha.cookie);
  assert.equal(journal.debitAccountCode, account.code);
  const payroll = await create('payroll', { name: 'PAYROLL-2026-12', employeeId: employee.id, period: '2026-12', basePay: '1000', deductions: '100', status: 'Draft' }, alpha.cookie);
  await request(`/api/payroll/${payroll.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Approved' } });
  const payrollPaid = await request(`/api/payroll/${payroll.id}`, { method: 'PUT', cookie: alpha.cookie, body: { status: 'Paid' } });
  assert.equal(payrollPaid.response.status, 200);
  assert.equal(payrollPaid.payload.record.netPay, '900');

  const tracking = await request(`/api/public/tracking/${shipment.trackingNumber}`);
  assert.equal(tracking.response.status, 200);
  assert.equal(tracking.payload.status, 'Delivered');
  assert.ok(tracking.payload.events.some(event => event.latitude === '24.8607' && event.longitude === '67.0011'));
  assert.equal(JSON.stringify(tracking.payload).includes(customer.email), false);

  const alphaListFromBeta = await request('/api/shipments', { cookie: beta.cookie });
  assert.deepEqual(alphaListFromBeta.payload.records, []);
  const crossTenantEdit = await request(`/api/shipments/${shipment.id}`, {
    method: 'PUT', cookie: beta.cookie, body: { status: 'Cancelled' }
  });
  assert.equal(crossTenantEdit.response.status, 404);
  const crossTenantLink = await request('/api/shipments', { method: 'POST', cookie: beta.cookie, body: { reference: 'BETA-1001', customerId: customer.id, mode: 'Road', origin: 'A', destination: 'B', estimatedDelivery: '2026-12-06', status: 'Booked' } });
  assert.equal(crossTenantLink.response.status, 400);

  const invite = await request('/api/team', {
    method: 'POST', cookie: alpha.cookie,
    body: { name: 'Logistics Teammate', email: 'logistics.alpha@example.test', role: 'Logistics Manager' }
  });
  assert.equal(invite.response.status, 201, JSON.stringify(invite.payload));
  const invitationUrl = new URL(invite.payload.inviteUrl);
  const accepted = await request('/api/invitations/accept', {
    method: 'POST', body: { token: invitationUrl.searchParams.get('invite'), password: 'another-correct-horse' }
  });
  assert.equal(accepted.response.status, 201, JSON.stringify(accepted.payload));
  const logisticsAccess = await request('/api/freight', { cookie: accepted.cookie });
  assert.equal(logisticsAccess.response.status, 200);
  const forbiddenAdmin = await request('/api/team', { method: 'POST', cookie: accepted.cookie, body: { name: 'Someone', email: 'someone@example.test', role: 'Employee' } });
  assert.equal(forbiddenAdmin.response.status, 403);

  const driverInvite = await request('/api/team', { method: 'POST', cookie: alpha.cookie, body: { name: 'Driver Alpha', email: 'driver.alpha@example.test', role: 'Driver' } });
  assert.equal(driverInvite.response.status, 201);
  const driverToken = new URL(driverInvite.payload.inviteUrl).searchParams.get('invite');
  const driverAccepted = await request('/api/invitations/accept', { method: 'POST', body: { token: driverToken, password: 'driver-safe-password' } });
  assert.equal(driverAccepted.response.status, 201);
  const driverShipments = await request('/api/shipments', { cookie: driverAccepted.cookie });
  assert.deepEqual(driverShipments.payload.records.map(row => row.id), [shipment.id]);
  const driverWrite = await request('/api/tracking', { method: 'POST', cookie: driverAccepted.cookie, body: { shipmentId: shipment.id, eventType: 'Delivered', eventTime: '2026-12-05' } });
  assert.equal(driverWrite.response.status, 403);

  const financeInvite = await request('/api/team', { method: 'POST', cookie: alpha.cookie, body: { name: 'Finance Teammate', email: 'finance.alpha@example.test', role: 'Finance Manager' } });
  assert.equal(financeInvite.response.status, 201);
  const financeToken = new URL(financeInvite.payload.inviteUrl).searchParams.get('invite');
  const financeAccepted = await request('/api/invitations/accept', { method: 'POST', body: { token: financeToken, password: 'finance-safe-password' } });
  assert.equal(financeAccepted.response.status, 201);
  for (const module of ['products','warehouses','supplier_quotes','purchase_returns','invoices','payments','employees','payroll','accounts','journal_entries']) {
    const access = await request(`/api/${module}`, { cookie: financeAccepted.cookie });
    assert.equal(access.response.status, 200, `Finance Manager should have ${module} access`);
  }
  const seatLimitInvite = await request('/api/team', { method: 'POST', cookie: alpha.cookie, body: { name: 'Extra Member', email: 'extra.alpha@example.test', role: 'Employee' } });
  assert.equal(seatLimitInvite.response.status, 409);
  const orgSettings = await request('/api/organization', { method: 'PUT', cookie: alpha.cookie, body: { currency: 'USD', timeZone: 'UTC', fiscalYearStart: '01-01' } });
  assert.equal(orgSettings.payload.organization.currency, 'USD');
  const invalidFiscalYear = await request('/api/organization', { method: 'PUT', cookie: alpha.cookie, body: { fiscalYearStart: '13-50' } });
  assert.equal(invalidFiscalYear.response.status, 400);

  const resetRequest = await request('/api/password/forgot', { method: 'POST', body: { email: 'owner.alpha@example.test' } });
  assert.equal(resetRequest.response.status, 200);
  const resetToken = new URL(resetRequest.payload.resetUrl).searchParams.get('reset');
  const passwordReset = await request('/api/password/reset', { method: 'POST', body: { token: resetToken, password: 'new-owner-secure-password' } });
  assert.equal(passwordReset.response.status, 200);
  const reusedReset = await request('/api/password/reset', { method: 'POST', body: { token: resetToken, password: 'another-new-secure-password' } });
  assert.equal(reusedReset.response.status, 400);
  const revokedOwnerSession = await request('/api/bootstrap', { cookie: alpha.cookie });
  assert.equal(revokedOwnerSession.response.status, 401);
  const loginAfterReset = await request('/api/login', { method: 'POST', body: { email: 'owner.alpha@example.test', password: 'new-owner-secure-password' } });
  assert.equal(loginAfterReset.response.status, 200);
  const alertsAfterLogin = await request('/api/bootstrap', { cookie: loginAfterReset.cookie });
  assert.ok(alertsAfterLogin.payload.notifications.some(item => item.sourceModule === 'tasks' && item.title === 'Task overdue: Past due alert check'));
  assert.ok(alertsAfterLogin.payload.notifications.some(item => item.sourceModule === 'tickets' && item.title === 'Ticket SLA overdue: Update delivery address'));
});
