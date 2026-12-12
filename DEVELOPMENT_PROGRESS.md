# Nexora Enterprise 360 · Development Progress

This project is a local, dependency-free application. Its database is the private JSON file `data/nexora.json`; it does not use PostgreSQL, SQL, Redis or an external database service.

The UI is organized into 7 product apps under `frontend/apps/` (CRM, Logistics, Supply Chain, HRM, ERP, Projects and Platform). Each of the 79 sidebar screens has its own app-owned folder with `screen.js` and, for custom layouts, a colocated `render.js`. The 63 record APIs are grouped by product under `backend/apps/<app>/modules/`; the shared tenant-safe router loads their contracts at startup. Per-app indexes are in each app's README, and the complete lists are in `frontend/screens/README.md` and `backend/modules/README.md`.

## Phase 1 · CRM foundation

### Implemented

- Responsive dashboard and separate CRM, sales, support and administration screens.
- Organization signup, login/logout, password hashing, sessions and organization-scoped API records.
- Password recovery with hashed, single-use tokens that expire after 30 minutes; the reset link is shown directly in local development because no email service is configured.
- Server-checked built-in roles, single-use expiring team invitations and member suspension.
- Private local document upload/download with organization-scoped access, file type allowlist and 2 MB size limit; files can link to a customer, shipment, project, task or ticket, and linked records cannot be deleted until links are removed.
- Task and support-ticket comments are author stamped, parent-record linked, tenant checked, and immutable after posting.
- Leads, customers, opportunities, quotations with local print-to-PDF, contracts and support tickets with create, edit, delete, search, filtering and pagination. Tickets carry optional SLA deadlines that trigger local overdue alerts.
- Lead CSV import with row-level validation and error summary. Customer segments dynamically filter leads/customers, and campaign planning records are linked to segments with manually entered performance counts.
- Lead scoring is calculated by the API from contact/source/qualification fields, and duplicate email checks are scoped to the organization.
- Lead conversion with duplicate-customer protection, organization settings and activity history.

## Phase 2 · Logistics and transportation

### Implemented

- Separate shipment, tracking, fleet, driver, dispatch, trip, freight and delivery screens. Local route plans can order coordinate-tagged stops with a nearest-next-stop heuristic and straight-line distance estimate; no road routing service is connected.
- Customer-linked shipments with generated tracking numbers and a public tracking page.
- Shipment freight and insurance costs; delivery records capture recipient signature name, drawn digital signature and optional photos, saved as private linked shipment documents.
- Active trips prevent duplicate shipment, vehicle and driver assignment; trip completion releases resources.
- Vehicle maintenance, fuel usage and driver attendance have organization-scoped records and role-checked APIs.
- Tracking events and delivery outcomes update shipment status; drivers only see their assigned shipments. Drivers can submit location updates only for an active assigned trip. A user-triggered browser GPS snapshot stores validated coordinates and accuracy, and tracking pages link recorded coordinates to OpenStreetMap.

## Phase 3 · Supply chain and warehouse

### Implemented in this local build

- Products with SKU, generated local barcode ID, category, units, prices, reorder level and on-hand quantity. The Barcode desk prints Code 39 labels and can scan codes with browser `BarcodeDetector` support; lookups match products, variants and shipments and write a local scan record. Variant stock is tracked and guarded on stock movements that name a variant; legacy and untagged stock remains at base-product level.
- Warehouses and configurable zone/aisle/shelf/bin locations, stock movement history, warehouse and bin balance reports, and low-stock alerts.
- Receive, issue, adjustment and inter-warehouse transfer movements; stock cannot be issued or transferred below zero. Receipt lots can carry expiry dates; tracked lot balances are reduced FIFO on issue/transfer and transferred with their expiry metadata.
- Inventory report includes an estimated stock value based on on-hand units times product cost price.
- Repeated movement names/source references are rejected. Posted movement history cannot be edited or deleted. Warehouse issues and transfers validate both source-bin ledger totals and product-wide stock; transfers can name source and destination bins.
- Suppliers, purchase orders and sales orders connected to same-organization products, warehouses and customers.
- Purchase and sales orders support extra product lines while in Draft. Receiving and fulfillment post one immutable stock movement per line; posted orders freeze their line items. Returns can point at a specific received line and enforce its remaining quantity.
- Supplier quote requests progress Draft → Requested → Received → Accepted/Rejected; accepted supplier/product/unit pricing is enforced when the quote is attached to a purchase order.
- Purchase returns can only use received purchase orders, cannot exceed received/remaining quantities or warehouse stock, and posting writes an immutable issue movement that cannot be edited or deleted.
- Purchase order receipt posts stock once. Sales orders progress through approval, picking, packing and fulfillment; fulfillment issues stock once.
- Optional sales-order linkage on shipments.

## Phase 4 · Project management and ERP

### Implemented in this local build

- Projects with a separate milestone screen, plus tasks with assignments, priorities, due dates and project progress calculated from completed tasks. Tasks support parent/child subtasks, same-project prerequisites, dependency-cycle checks, completion gates and weekly/monthly recurrence.
- Task comments and support-ticket comments record the author, enforce same-organization parent links and remain immutable as activity history.
- Kanban-style task board that updates task statuses through the same tenant-scoped API as the task list.
- Project timeline and task due-date calendar rendered from saved project/task records.
- Team workload screen totals open assigned tasks and approved timesheet hours per employee.
- Employee, project and task-linked timesheets.
- Project expenses, customer invoices and payment records; invoice balance status updates from recorded payments.
- Local chart-of-accounts records and account-coded journal lines.
- Balanced journal records with separate debit and credit account codes and one shared amount.
- Basic local financial screen derives account balances and net income from journal entries; it is not a full general ledger or compliant financial statement.
- Draft → submitted → reviewed expense and timesheet workflows; payroll calculates entered base pay less deductions and moves Draft → Approved → Paid.
- Supplier bills with approval and partial/full payment history, local bank accounts, statement CSV import and exact-payment reconciliation. One-to-three-step approval requests can approve supported purchase orders, supplier bills, expenses, timesheets or payroll records. Separate screens exist for branches, customs paperwork, saved route plans and provider setup metadata. Branch records are not yet used for data isolation; provider metadata does not connect to external services. Employee, payroll-period and company-asset records; built-in finance, project, supply-chain and HR roles.

## Phase 5 · Enterprise intelligence (local subset)

### Implemented

- Analytics screen derives counts and totals from the signed-in user's organization records.
- CSV reports export role-visible local module records.
- Audit log screen shows organization activity provided by the API.
- In-app notification center stores automation-triggered notifications and operational alerts per organization/user; it checks overdue tasks, invoices and shipments, expiring contracts/licenses, and low stock at sign-in and every 15 minutes.
- Business insights screen provides deterministic low-stock, overdue invoice, shipment and task summaries; it does not call an AI model.
- Organization-scoped automation rule, subscription and integration registry records with owner/admin API access. An active automation rule can write an audit event for a supported local trigger.
- Local subscription seat limits are checked when issuing team invitations. Organization settings store currency, timezone and fiscal-year start.

### Not implemented

- Automation rules support audit-event actions for a small set of local API events. Scheduled checks cover operational reminders only; arbitrary scheduled workflows and email/SMS delivery are not implemented. Subscription records do not charge or renew. Integration records do not call third-party services.
- No AI provider, natural-language reporting or predictive model is connected.

## Architecture and local data

- Plain HTML, CSS and JavaScript under `frontend/`, with shared screen, form and table helpers.
- One Node.js API at `backend/server.js`, using only Node built-in modules.
- Local brand images under `assets/images/`, served by the same local server.
- The server creates `data/nexora.json` on first write. The directory is ignored by Git and the file is written with private permissions.
- Existing Phase 1/2 JSON data is kept when the added Phase 3/4 record groups are initialized. Relative `NEXORA_DATA_FILE` paths resolve inside the project folder.
- Keep a backup by stopping the server and copying `data/nexora.json` to a safe local location.

## Validation

- JavaScript syntax checks pass for the app, API and workflow suite.
- `npm test` checks navigation/schema consistency, Phase 1–5 business workflows, quote acceptance, multi-product receiving/fulfillment and line-level returns, comment immutability and tenant links, linked documents, automation events, and organization isolation.

## Remaining scope

This provides local workflows across Phases 1–4 plus selected Phase 5 screens, not full completion of the production master prompt. Email campaign delivery and campaign performance tracking are manual. Continuous GPS and live carrier/map/customs services are absent; GPS is a user-triggered snapshot. Local route plans can estimate straight-line distance and order stops by a nearest-next-stop heuristic; they do not use road networks. Customs records are stored locally. Delivery signatures and photos are stored as linked private documents. Code 39 label printing, supported browser camera scanning, bank statement CSV import and variant-aware stock movements are available; QR generation and variant-aware order fulfillment remain incomplete. Configurable approval policies/escalations, general-ledger posting/compliant financial statements, tax payroll and compliance remain incomplete; exact-payment bank reconciliation, 1–3 step approval requests and a basic journal-derived summary are available. Arbitrary scheduled automation rules, paid subscription billing and live integrations are not implemented; provider setup screens store local metadata. Operational alerts run every 15 minutes, with local registries, audit notifications and rule-based summaries. Authentication lacks email verification, email delivery, OAuth and 2FA. The master prompt's PostgreSQL/Redis/Next.js stack is intentionally not used because this build was directed to stay local with simple Node.js and JSON storage. This JSON file is for one local instance and has no managed backup or multi-instance transaction support.
