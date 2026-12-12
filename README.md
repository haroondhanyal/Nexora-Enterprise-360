# Nexora Enterprise 360

<p align="center">
  <img src="assets/images/nexora-enterprise-360.svg" width="720" alt="Nexora Enterprise 360">
</p>

Nexora Enterprise 360 is a modular local business operations suite. Its CRM, logistics, supply chain, HRM, ERP, project management and platform tools share one sign-in, navigation shell and organization-scoped JSON store. Each product area keeps its own screen folders and API contracts so teams can find and maintain a feature in one place.

The app runs with Node.js and browser JavaScript. It has no third-party runtime dependencies and uses a local JSON file instead of PostgreSQL, SQL Server, Redis or a hosted database.

## App logos

<table>
  <tr>
    <td align="center"><img src="assets/images/modules/crm.svg" width="300" alt="Nexora CRM logo"></td>
    <td align="center"><img src="assets/images/modules/hrm.svg" width="300" alt="Nexora HRM logo"></td>
  </tr>
  <tr>
    <td align="center"><img src="assets/images/modules/erp.svg" width="300" alt="Nexora ERP logo"></td>
    <td align="center"><img src="assets/images/modules/supply-chain.svg" width="300" alt="Nexora Supply Chain logo"></td>
  </tr>
  <tr>
    <td align="center"><img src="assets/images/modules/logistics.svg" width="300" alt="Nexora Logistics logo"></td>
    <td align="center"><img src="assets/images/modules/projects.svg" width="300" alt="Nexora Projects logo"></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><img src="assets/images/modules/platform.svg" width="300" alt="Nexora Platform logo"></td>
  </tr>
</table>

### Icon-guided forms, reports and audit

Add/edit forms and filters use a shared icon dropdown: the selected value keeps its icon visible, and the menu shows a matching icon and title-cased label for every choice. Status badges, lead sources, task priority/repeat, leave type, category, department, visibility and approval record types use the same icon language. Customer phone entry pairs a country flag and calling code with the local number; Nexora stores the combined international number.

<table>
  <tr>
    <td><img src="assets/screenshots/customer-form-country.jpg" width="100%" alt="Customer form with country flag and international calling code selector"></td>
    <td><img src="assets/screenshots/task-form-icons.jpg" width="100%" alt="Task form with icon choices for assignment, priority, repeat and status"></td>
  </tr>
  <tr>
    <td><img src="assets/screenshots/ticket-visibility-icons.jpg" width="100%" alt="Ticket comment visibility choices with audience icons"></td>
    <td><img src="assets/screenshots/report-type-icons.jpg" width="100%" alt="Report type picker with icon and local CSV export"></td>
  </tr>
  <tr>
    <td><img src="assets/screenshots/approval-type-icons.jpg" width="100%" alt="Approval request type selector with record icons"></td>
    <td><img src="assets/screenshots/lead-source-icons.jpg" width="100%" alt="Lead source selector with icons"></td>
  </tr>
  <tr><td colspan="2"><img src="assets/screenshots/leave-type-icons.jpg" width="100%" alt="Leave type selector with icons"></td></tr>
  <tr><td colspan="2"><img src="assets/screenshots/audit.jpg" width="100%" alt="Searchable audit timeline with actor, module and record details"></td></tr>
</table>

The audit timeline can be searched by action, person or record and filtered by module. Team workload shows each employee's department, open assigned tasks and approved hours, with direct links to the task or employee screens when the list is empty.

<img src="assets/screenshots/workload.jpg" width="100%" alt="Team workload grouped by employee and department">

## Nexora apps

| App | Business area and local services | Screen folders | API contracts |
|---|---|---|---|
| **CRM** | Leads, customers, opportunities, quotations, contracts, support, segmentation and campaign planning. | [`frontend/apps/crm/screens/`](frontend/apps/crm/screens/) | [`backend/apps/crm/modules/`](backend/apps/crm/modules/) |
| **Logistics** | Shipments, tracking, fleet, drivers, dispatch, trips, customs paperwork, freight, deliveries and local route planning. | [`frontend/apps/logistics/screens/`](frontend/apps/logistics/screens/) | [`backend/apps/logistics/modules/`](backend/apps/logistics/modules/) |
| **Supply Chain** | Products and variants, warehouses, bins, lots, stock movements, supplier quotes, purchase/sales orders, returns and barcode desk. | [`frontend/apps/supply-chain/screens/`](frontend/apps/supply-chain/screens/) | [`backend/apps/supply-chain/modules/`](backend/apps/supply-chain/modules/) |
| **HRM** | Employee records, leave requests, payroll drafts and withholding estimates, company assets and timesheets. | [`frontend/apps/hrm/screens/`](frontend/apps/hrm/screens/) | [`backend/apps/hrm/modules/`](backend/apps/hrm/modules/) |
| **ERP** | Finance and accounting screens for invoices, payments, expenses, supplier bills, bank reconciliation, configurable approval policies and requests, accounts, journal entries and financial reports. | [`frontend/apps/erp/screens/`](frontend/apps/erp/screens/) | [`backend/apps/erp/modules/`](backend/apps/erp/modules/) |
| **Projects** | Projects, milestones, tasks, comments, task board, calendar and team workload. | [`frontend/apps/projects/screens/`](frontend/apps/projects/screens/) | [`backend/apps/projects/modules/`](backend/apps/projects/modules/) |
| **Platform** | Workspace, team access, roles, documents, notifications, analytics, reports, audit, local automation rules and integration setup records. | [`frontend/apps/platform/screens/`](frontend/apps/platform/screens/) | [`backend/apps/platform/modules/`](backend/apps/platform/modules/) |

These are domain modules within one local application. They are not separately deployed microservices. Each screen still has an independent folder, form definition and table columns. A custom screen also keeps its renderer beside its definition.

## Screens and user journeys

The screenshots below come from the running local app with sample workspace data. Each product has its own screen directory in [`frontend/apps/`](frontend/apps/); the screen registry connects those screens to the shared navigation and local API.

### Workspace overview

Start at the workspace dashboard to see cross-team counts and recent CRM, logistics, finance and project records. On phones, the menu button opens the module navigation; the dashboard cards reflow to two columns without horizontal scrolling.

<table>
  <tr>
    <td><img src="assets/screenshots/overview.jpg" width="100%" alt="Nexora workspace dashboard on desktop"></td>
    <td><img src="assets/screenshots/overview-mobile.jpg" width="100%" alt="Nexora workspace dashboard on a phone"></td>
  </tr>
  <tr><td align="center"><b>Desktop overview</b></td><td align="center"><b>Mobile overview</b></td></tr>
</table>

### CRM: qualify a lead

Add a prospect, follow its qualification status, then convert a qualified lead into a customer. Continue the relationship through opportunities, quotations, contracts and support tickets.

<img src="assets/screenshots/crm.jpg" width="100%" alt="CRM lead list with a qualified prospect">

### Supply chain and sales: prepare an order

Review the product catalog and warehouse stock, create a customer sales order, and fulfill it against available inventory. The order links to its customer, product and warehouse so the operations team can follow the same record.

<table>
  <tr>
    <td><img src="assets/screenshots/supply-chain.jpg" width="100%" alt="Nexora supply chain product catalog"></td>
    <td><img src="assets/screenshots/sales-orders.jpg" width="100%" alt="Nexora customer sales orders"></td>
  </tr>
</table>

### Logistics: deliver the order

Create a shipment from the customer order, assign a trip, vehicle and driver, then record tracking events and delivery proof. Shipment status remains visible to customer support and the workspace dashboard.

<img src="assets/screenshots/logistics.jpg" width="100%" alt="Nexora shipment operations list">

### HRM: manage the team

Keep employee, leave, timesheet, payroll and asset records in the HR app. Role-based screens scope staff access to the work they need.

<img src="assets/screenshots/hrm.jpg" width="100%" alt="Nexora employee directory">

### ERP: follow the money

Create and track customer invoices and payments; manage supplier bills, expenses, bank matching, journal entries and approval requests in the finance screens.

<img src="assets/screenshots/erp.jpg" width="100%" alt="Nexora invoice list">

### Projects: coordinate delivery work

Organize the rollout in a project, break it into tasks and milestones, and review progress, comments, timesheets, calendar and team workload.

<img src="assets/screenshots/projects.jpg" width="100%" alt="Nexora project list">

### Platform: assign access and update your profile

Choose from 30 department-grouped workspace roles, review the role on each team member, and let each user edit their profile photo and change their password in personal settings.

<table>
  <tr>
    <td><img src="assets/screenshots/platform-roles.jpg" width="100%" alt="Workspace roles grouped by department"></td>
    <td><img src="assets/screenshots/team-access.jpg" width="100%" alt="Team directory with roles and departments"></td>
  </tr>
  <tr>
    <td colspan="2"><img src="assets/screenshots/profile-settings.jpg" width="100%" alt="Profile photo and password settings"></td>
  </tr>
</table>

## Project structure

```text
frontend/
  apps/
    crm/screens/<screen>/{screen.js,render.js}
    hrm/screens/<screen>/{screen.js,render.js}
    erp/screens/<screen>/{screen.js,render.js}
    logistics/screens/<screen>/{screen.js,render.js}
    supply-chain/screens/<screen>/{screen.js,render.js}
    projects/screens/<screen>/{screen.js,render.js}
    platform/screens/<screen>/{screen.js,render.js}
  screens/index.js             # Screen registry
  app.js                        # Shared shell, navigation and API client
backend/
  apps/<app>/modules/<module>/api.js  # Per-module API contract
  modules/index.js              # Loads each app's API contracts
  server.js                     # Auth, tenant rules, workflows and JSON storage
assets/images/modules/          # App logos (local SVG)
data/nexora.json                # Created locally on the first save
test/                           # API workflow and app-folder coverage
```

## Appearance and sign-in

- Sign-in, workspace sign-up, invitation acceptance and password recovery share a responsive branded layout with a decorative product panel on wide screens.
- Form fields have clear labels and examples; password fields include a show/hide control.
- Workspace access includes 30 built-in roles grouped by department. Team invitations show the role's department and access list.
- Profile settings let each user change their name and photo (PNG/JPEG/WebP, up to 10 MB) and securely change their password with current, new and confirm fields.
- Choose one of 10 appearance models, including System default, light, dark and high-contrast options. System default follows the device setting.
- Fine-tune the look with 20 accent colors; appearance and color selections are saved in this browser.

## Run locally in VS Code

1. Install Node.js 20 or newer.
2. Open this folder in VS Code.
3. Optionally copy `.env.example` to `.env` to set the port or local JSON data path.
4. Run `npm start` in the integrated terminal (or `npm run dev` while editing).
5. Open <http://localhost:3000>, create a workspace and sign in as its owner.

The JSON database is created at `data/nexora.json` on the first write. Stop the server before copying this file for a backup. It contains business data and password hashes; keep it private. This storage is intended for one local instance and does not support concurrent multi-server writes or managed backups.

To add local sample records for an empty workspace, run `npm run seed:demo`. It fills all 65 module record groups and adds 30 role directory entries while preserving users and passwords. The command stops without changes if business records already exist, and it only runs once per database.

## App capabilities

### CRM

- Score leads from contact details and qualification; prevent duplicate lead/customer emails within an organization.
- Convert leads into customers, associate opportunities and quotations, print quotations through the browser PDF dialog, and track contract dates.
- Filter leads/customers with saved segments and plan email/SMS campaigns with manually entered metrics. Campaign sending is not connected.
- Track support ticket SLAs and add immutable author-stamped comments.

### Logistics

- Link shipments to customers and sales orders; create public tracking numbers and show saved shipment updates.
- Assign trips to available drivers and vehicles, prevent active assignment conflicts, and release resources when trips close.
- Capture a one-time GPS snapshot for an active assigned trip when the user permits browser location access.
- Store delivery signatures/photos as private local documents linked to shipments.
- Make a local route estimate from coordinate-tagged stops using nearest-next-stop ordering and straight-line distance. Road routing and carrier/customs connections are not active.

### Supply Chain

- Receive, issue, adjust and transfer variant-aware inventory between warehouses/bins. Posted movements are retained as history and stock cannot be issued below the available product and variant balances.
- Track expiry lots and variant-tagged movement balances. Purchase receipts and sales fulfillment carry the order variant into stock and check its available balance. Untagged legacy stock remains at product level.
- Add product lines to draft purchase/sales orders, receive purchase orders into stock, fulfill sales orders from stock and limit returns to received quantities.
- Record supplier quotes and enforce accepted quote supplier/product/pricing when linked to an order.
- Print local Code 39 labels and record scans for matching products, variants and shipments. Camera scanning uses browser `BarcodeDetector` support and local camera permission.

### HRM

- Maintain employee, payroll and asset records, plus project-linked timesheet entry and review.
- Generate monthly draft payroll from active employee salaries, apply a locally entered withholding estimate and other deductions, then follow Draft → Approved → Paid. The withholding estimate is not jurisdictional tax advice.
- Submit employee leave requests for HR approval; employees see their own requests, while HR manages the organization records. Overlapping pending or approved dates are blocked.

### ERP and Finance

- Create invoices and record payments against balances; draft supplier bills and record partial/full bill payments.
- Import bank statement rows from CSV, then match exact amount/direction against local payment records.
- Keep a chart of accounts and balanced debit/credit journal entries; local financial reports derive a trial balance, fiscal-year income statement and balance sheet from account balances and journal entries. Review them before statutory use.
- Configure active approver chains by record type and amount range; submitted requests advance to the next assigned approver and retain decision history. Branches can scope module records, linked documents, team invitations and inventory ledgers to assigned members.

### Projects

- Link tasks and milestones to projects, calculate project progress, and view timelines, task calendar and workload.
- Use task prerequisites and parent/child relationships; dependencies block early completion. Weekly/monthly recurring tasks create their next occurrence when completed.
- Keep task comments as immutable activity history and enter timesheets against employees, projects and tasks.

### Platform

- Create an organization, invite team members, manage built-in roles, edit your profile and photo, change your password, and store private documents locally.
- View role-scoped analytics/CSV reports, audit history, notifications and rule-based business insights.
- Store integration, email, carrier, AI and payment-provider setup metadata. Provider calls, email delivery and paid subscription renewals are not connected.

## API and data conventions

- API routes keep their stable names, for example `/api/employees`, `/api/leads` and `/api/stock_movements`.
- The shared API loader reads module contracts from each `backend/apps/<app>/modules/<module>/api.js` folder.
- Login, organization scoping, role checks and common field validation run in `backend/server.js`.
- Browser screens are registered in `frontend/screens/index.js`; product screens are served from `/apps/<app>/screens/...`.
- All data stays local in JSON. No PostgreSQL or other external database is used.

## Validation

Run `npm test` for API workflow, tenant-scope and app-folder checks. JavaScript syntax can be checked with Node.js. The test suite uses only built-in Node modules.

## Scope boundary

This local build prioritizes clear screens and simple code. It does not provide live email/SMS, continuous GPS, road maps, external carriers/customs, payment gateway charges, AI provider calls, OAuth/two-factor login, a durable job queue, managed backups, statutory financial reporting or jurisdiction-compliant payroll tax. Provider setup screens save local metadata only. The app uses a local JSON store by request rather than a PostgreSQL/Redis/Next.js production architecture.
