# Nexora API module catalog

Contracts are grouped by product app under `backend/apps/<app>/modules/<module>/api.js`. The shared router preserves stable API route names.

| Product app | Module | Route | Contract |
|---|---|---|---|---|
| Nexora CRM | `campaigns` | `/api/campaigns` | [`api.js`](../apps/crm/modules/campaigns/api.js) |
| Nexora CRM | `contracts` | `/api/contracts` | [`api.js`](../apps/crm/modules/contracts/api.js) |
| Nexora CRM | `customers` | `/api/customers` | [`api.js`](../apps/crm/modules/customers/api.js) |
| Nexora CRM | `leads` | `/api/leads` | [`api.js`](../apps/crm/modules/leads/api.js) |
| Nexora CRM | `opportunities` | `/api/opportunities` | [`api.js`](../apps/crm/modules/opportunities/api.js) |
| Nexora CRM | `quotations` | `/api/quotations` | [`api.js`](../apps/crm/modules/quotations/api.js) |
| Nexora CRM | `segments` | `/api/segments` | [`api.js`](../apps/crm/modules/segments/api.js) |
| Nexora CRM | `ticket_comments` | `/api/ticket_comments` | [`api.js`](../apps/crm/modules/ticket_comments/api.js) |
| Nexora CRM | `tickets` | `/api/tickets` | [`api.js`](../apps/crm/modules/tickets/api.js) |
| Nexora Logistics | `customs_documents` | `/api/customs_documents` | [`api.js`](../apps/logistics/modules/customs_documents/api.js) |
| Nexora Logistics | `deliveries` | `/api/deliveries` | [`api.js`](../apps/logistics/modules/deliveries/api.js) |
| Nexora Logistics | `driver_attendance` | `/api/driver_attendance` | [`api.js`](../apps/logistics/modules/driver_attendance/api.js) |
| Nexora Logistics | `drivers` | `/api/drivers` | [`api.js`](../apps/logistics/modules/drivers/api.js) |
| Nexora Logistics | `fleet` | `/api/fleet` | [`api.js`](../apps/logistics/modules/fleet/api.js) |
| Nexora Logistics | `freight` | `/api/freight` | [`api.js`](../apps/logistics/modules/freight/api.js) |
| Nexora Logistics | `fuel_records` | `/api/fuel_records` | [`api.js`](../apps/logistics/modules/fuel_records/api.js) |
| Nexora Logistics | `maintenance` | `/api/maintenance` | [`api.js`](../apps/logistics/modules/maintenance/api.js) |
| Nexora Logistics | `route_plans` | `/api/route_plans` | [`api.js`](../apps/logistics/modules/route_plans/api.js) |
| Nexora Logistics | `shipments` | `/api/shipments` | [`api.js`](../apps/logistics/modules/shipments/api.js) |
| Nexora Logistics | `tracking` | `/api/tracking` | [`api.js`](../apps/logistics/modules/tracking/api.js) |
| Nexora Logistics | `trips` | `/api/trips` | [`api.js`](../apps/logistics/modules/trips/api.js) |
| Nexora Supply Chain | `barcode_scans` | `/api/barcode_scans` | [`api.js`](../apps/supply-chain/modules/barcode_scans/api.js) |
| Nexora Supply Chain | `inventory_batches` | `/api/inventory_batches` | [`api.js`](../apps/supply-chain/modules/inventory_batches/api.js) |
| Nexora Supply Chain | `product_variants` | `/api/product_variants` | [`api.js`](../apps/supply-chain/modules/product_variants/api.js) |
| Nexora Supply Chain | `products` | `/api/products` | [`api.js`](../apps/supply-chain/modules/products/api.js) |
| Nexora Supply Chain | `purchase_order_lines` | `/api/purchase_order_lines` | [`api.js`](../apps/supply-chain/modules/purchase_order_lines/api.js) |
| Nexora Supply Chain | `purchase_orders` | `/api/purchase_orders` | [`api.js`](../apps/supply-chain/modules/purchase_orders/api.js) |
| Nexora Supply Chain | `purchase_returns` | `/api/purchase_returns` | [`api.js`](../apps/supply-chain/modules/purchase_returns/api.js) |
| Nexora Supply Chain | `sales_order_lines` | `/api/sales_order_lines` | [`api.js`](../apps/supply-chain/modules/sales_order_lines/api.js) |
| Nexora Supply Chain | `sales_orders` | `/api/sales_orders` | [`api.js`](../apps/supply-chain/modules/sales_orders/api.js) |
| Nexora Supply Chain | `stock_movements` | `/api/stock_movements` | [`api.js`](../apps/supply-chain/modules/stock_movements/api.js) |
| Nexora Supply Chain | `supplier_quotes` | `/api/supplier_quotes` | [`api.js`](../apps/supply-chain/modules/supplier_quotes/api.js) |
| Nexora Supply Chain | `suppliers` | `/api/suppliers` | [`api.js`](../apps/supply-chain/modules/suppliers/api.js) |
| Nexora Supply Chain | `warehouse_locations` | `/api/warehouse_locations` | [`api.js`](../apps/supply-chain/modules/warehouse_locations/api.js) |
| Nexora Supply Chain | `warehouses` | `/api/warehouses` | [`api.js`](../apps/supply-chain/modules/warehouses/api.js) |
| Nexora HRM | `assets` | `/api/assets` | [`api.js`](../apps/hrm/modules/assets/api.js) |
| Nexora HRM | `employees` | `/api/employees` | [`api.js`](../apps/hrm/modules/employees/api.js) |
| Nexora HRM | `leave_requests` | `/api/leave_requests` | [`api.js`](../apps/hrm/modules/leave_requests/api.js) |
| Nexora HRM | `payroll` | `/api/payroll` | [`api.js`](../apps/hrm/modules/payroll/api.js) |
| Nexora HRM | `timesheets` | `/api/timesheets` | [`api.js`](../apps/hrm/modules/timesheets/api.js) |
| Nexora ERP | `accounts` | `/api/accounts` | [`api.js`](../apps/erp/modules/accounts/api.js) |
| Nexora ERP | `approval_policies` | `/api/approval_policies` | [`api.js`](../apps/erp/modules/approval_policies/api.js) |
| Nexora ERP | `approval_requests` | `/api/approval_requests` | [`api.js`](../apps/erp/modules/approval_requests/api.js) |
| Nexora ERP | `bank_accounts` | `/api/bank_accounts` | [`api.js`](../apps/erp/modules/bank_accounts/api.js) |
| Nexora ERP | `bank_transactions` | `/api/bank_transactions` | [`api.js`](../apps/erp/modules/bank_transactions/api.js) |
| Nexora ERP | `branches` | `/api/branches` | [`api.js`](../apps/erp/modules/branches/api.js) |
| Nexora ERP | `expenses` | `/api/expenses` | [`api.js`](../apps/erp/modules/expenses/api.js) |
| Nexora ERP | `invoices` | `/api/invoices` | [`api.js`](../apps/erp/modules/invoices/api.js) |
| Nexora ERP | `journal_entries` | `/api/journal_entries` | [`api.js`](../apps/erp/modules/journal_entries/api.js) |
| Nexora ERP | `payments` | `/api/payments` | [`api.js`](../apps/erp/modules/payments/api.js) |
| Nexora ERP | `supplier_bill_payments` | `/api/supplier_bill_payments` | [`api.js`](../apps/erp/modules/supplier_bill_payments/api.js) |
| Nexora ERP | `supplier_bills` | `/api/supplier_bills` | [`api.js`](../apps/erp/modules/supplier_bills/api.js) |
| Nexora Projects | `project_milestones` | `/api/project_milestones` | [`api.js`](../apps/projects/modules/project_milestones/api.js) |
| Nexora Projects | `projects` | `/api/projects` | [`api.js`](../apps/projects/modules/projects/api.js) |
| Nexora Projects | `task_comments` | `/api/task_comments` | [`api.js`](../apps/projects/modules/task_comments/api.js) |
| Nexora Projects | `tasks` | `/api/tasks` | [`api.js`](../apps/projects/modules/tasks/api.js) |
| Nexora Platform | `ai_providers` | `/api/ai_providers` | [`api.js`](../apps/platform/modules/ai_providers/api.js) |
| Nexora Platform | `automations` | `/api/automations` | [`api.js`](../apps/platform/modules/automations/api.js) |
| Nexora Platform | `carrier_connections` | `/api/carrier_connections` | [`api.js`](../apps/platform/modules/carrier_connections/api.js) |
| Nexora Platform | `email_channels` | `/api/email_channels` | [`api.js`](../apps/platform/modules/email_channels/api.js) |
| Nexora Platform | `integrations` | `/api/integrations` | [`api.js`](../apps/platform/modules/integrations/api.js) |
| Nexora Platform | `payment_gateways` | `/api/payment_gateways` | [`api.js`](../apps/platform/modules/payment_gateways/api.js) |
| Nexora Platform | `roles` | `/api/roles` | [`api.js`](../apps/platform/modules/roles/api.js) |
| Nexora Platform | `subscriptions` | `/api/subscriptions` | [`api.js`](../apps/platform/modules/subscriptions/api.js) |
| Nexora Platform | `team` | `/api/team` | [`api.js`](../apps/platform/modules/team/api.js) |
