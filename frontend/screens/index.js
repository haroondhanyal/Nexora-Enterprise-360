import { render as render0 } from '../apps/platform/screens/dashboard/render.js';
import { render as render1 } from '../apps/platform/screens/activity/render.js';
import { render as render2 } from '../apps/platform/screens/organization/render.js';
import { render as render3 } from '../apps/logistics/screens/dispatch/render.js';
import { render as render4 } from '../apps/supply-chain/screens/inventory_report/render.js';
import { render as render5 } from '../apps/platform/screens/roles/render.js';
import { render as render6 } from '../apps/platform/screens/analytics/render.js';
import { render as render7 } from '../apps/platform/screens/reports/render.js';
import { render as render8 } from '../apps/platform/screens/audit/render.js';
import { render as render9 } from '../apps/platform/screens/ai_center/render.js';
import { render as render10 } from '../apps/platform/screens/notifications/render.js';
import { render as render11 } from '../apps/projects/screens/task_board/render.js';
import { render as render12 } from '../apps/erp/screens/financial_report/render.js';
import { render as render13 } from '../apps/projects/screens/project_calendar/render.js';
import { render as render14 } from '../apps/projects/screens/project_timeline/render.js';
import { render as render15 } from '../apps/projects/screens/workload/render.js';
import { render as render16 } from '../apps/platform/screens/documents/render.js';
import { render as render17 } from '../apps/crm/screens/segments/render.js';
import { render as render18 } from '../apps/crm/screens/campaigns/render.js';
import { render as render19 } from '../apps/supply-chain/screens/barcode_scans/render.js';
import { render as render20 } from '../apps/logistics/screens/route_plans/render.js';
import { render as render21 } from '../apps/platform/screens/profile_settings/render.js';
import { screen as screen0 } from '../apps/platform/screens/dashboard/screen.js';
import { screen as screen1 } from '../apps/platform/screens/activity/screen.js';
import { screen as screen2 } from '../apps/crm/screens/leads/screen.js';
import { screen as screen3 } from '../apps/crm/screens/customers/screen.js';
import { screen as screen4 } from '../apps/crm/screens/opportunities/screen.js';
import { screen as screen5 } from '../apps/crm/screens/quotations/screen.js';
import { screen as screen6 } from '../apps/crm/screens/contracts/screen.js';
import { screen as screen7 } from '../apps/crm/screens/tickets/screen.js';
import { screen as screen8 } from '../apps/crm/screens/segments/screen.js';
import { screen as screen9 } from '../apps/crm/screens/campaigns/screen.js';
import { screen as screen10 } from '../apps/logistics/screens/shipments/screen.js';
import { screen as screen11 } from '../apps/logistics/screens/tracking/screen.js';
import { screen as screen12 } from '../apps/logistics/screens/fleet/screen.js';
import { screen as screen13 } from '../apps/logistics/screens/drivers/screen.js';
import { screen as screen14 } from '../apps/logistics/screens/maintenance/screen.js';
import { screen as screen15 } from '../apps/logistics/screens/fuel_records/screen.js';
import { screen as screen16 } from '../apps/logistics/screens/driver_attendance/screen.js';
import { screen as screen17 } from '../apps/logistics/screens/dispatch/screen.js';
import { screen as screen18 } from '../apps/logistics/screens/trips/screen.js';
import { screen as screen19 } from '../apps/logistics/screens/freight/screen.js';
import { screen as screen20 } from '../apps/logistics/screens/deliveries/screen.js';
import { screen as screen21 } from '../apps/supply-chain/screens/products/screen.js';
import { screen as screen22 } from '../apps/supply-chain/screens/warehouses/screen.js';
import { screen as screen23 } from '../apps/supply-chain/screens/warehouse_locations/screen.js';
import { screen as screen24 } from '../apps/supply-chain/screens/inventory_report/screen.js';
import { screen as screen25 } from '../apps/supply-chain/screens/stock_movements/screen.js';
import { screen as screen26 } from '../apps/supply-chain/screens/suppliers/screen.js';
import { screen as screen27 } from '../apps/supply-chain/screens/purchase_orders/screen.js';
import { screen as screen28 } from '../apps/supply-chain/screens/sales_orders/screen.js';
import { screen as screen29 } from '../apps/projects/screens/projects/screen.js';
import { screen as screen30 } from '../apps/projects/screens/project_timeline/screen.js';
import { screen as screen31 } from '../apps/projects/screens/tasks/screen.js';
import { screen as screen32 } from '../apps/projects/screens/task_board/screen.js';
import { screen as screen33 } from '../apps/projects/screens/project_calendar/screen.js';
import { screen as screen34 } from '../apps/projects/screens/workload/screen.js';
import { screen as screen35 } from '../apps/hrm/screens/timesheets/screen.js';
import { screen as screen36 } from '../apps/erp/screens/expenses/screen.js';
import { screen as screen37 } from '../apps/erp/screens/invoices/screen.js';
import { screen as screen38 } from '../apps/erp/screens/payments/screen.js';
import { screen as screen39 } from '../apps/hrm/screens/employees/screen.js';
import { screen as screen40 } from '../apps/hrm/screens/payroll/screen.js';
import { screen as screen41 } from '../apps/hrm/screens/assets/screen.js';
import { screen as screen42 } from '../apps/erp/screens/accounts/screen.js';
import { screen as screen43 } from '../apps/erp/screens/financial_report/screen.js';
import { screen as screen44 } from '../apps/erp/screens/journal_entries/screen.js';
import { screen as screen45 } from '../apps/platform/screens/team/screen.js';
import { screen as screen46 } from '../apps/platform/screens/roles/screen.js';
import { screen as screen47 } from '../apps/platform/screens/organization/screen.js';
import { screen as screen48 } from '../apps/platform/screens/documents/screen.js';
import { screen as screen49 } from '../apps/platform/screens/notifications/screen.js';
import { screen as screen50 } from '../apps/platform/screens/analytics/screen.js';
import { screen as screen51 } from '../apps/platform/screens/reports/screen.js';
import { screen as screen52 } from '../apps/platform/screens/automations/screen.js';
import { screen as screen53 } from '../apps/platform/screens/subscriptions/screen.js';
import { screen as screen54 } from '../apps/platform/screens/integrations/screen.js';
import { screen as screen55 } from '../apps/platform/screens/audit/screen.js';
import { screen as screen56 } from '../apps/platform/screens/ai_center/screen.js';

import { screen as screen_project_milestones } from '../apps/projects/screens/project_milestones/screen.js';
import { screen as screen_supplier_quotes } from '../apps/supply-chain/screens/supplier_quotes/screen.js';
import { screen as screen_purchase_returns } from '../apps/supply-chain/screens/purchase_returns/screen.js';
import { screen as screen_task_comments } from '../apps/projects/screens/task_comments/screen.js';
import { screen as screen_ticket_comments } from '../apps/crm/screens/ticket_comments/screen.js';
import { screen as screen_purchase_order_lines } from '../apps/supply-chain/screens/purchase_order_lines/screen.js';
import { screen as screen_sales_order_lines } from '../apps/supply-chain/screens/sales_order_lines/screen.js';
import { screen as screen_product_variants } from '../apps/supply-chain/screens/product_variants/screen.js';
import { screen as screen_inventory_batches } from '../apps/supply-chain/screens/inventory_batches/screen.js';
import { screen as screen_approval_requests } from '../apps/erp/screens/approval_requests/screen.js';
import { screen as screen_bank_accounts } from '../apps/erp/screens/bank_accounts/screen.js';
import { screen as screen_bank_transactions } from '../apps/erp/screens/bank_transactions/screen.js';
import { screen as screen_supplier_bills } from '../apps/erp/screens/supplier_bills/screen.js';
import { screen as screen_supplier_bill_payments } from '../apps/erp/screens/supplier_bill_payments/screen.js';
import { screen as screen_customs_documents } from '../apps/logistics/screens/customs_documents/screen.js';
import { screen as screen_route_plans } from '../apps/logistics/screens/route_plans/screen.js';
import { screen as screen_branches } from '../apps/erp/screens/branches/screen.js';
import { screen as screen_email_channels } from '../apps/platform/screens/email_channels/screen.js';
import { screen as screen_carrier_connections } from '../apps/platform/screens/carrier_connections/screen.js';
import { screen as screen_ai_providers } from '../apps/platform/screens/ai_providers/screen.js';
import { screen as screen_payment_gateways } from '../apps/platform/screens/payment_gateways/screen.js';
import { screen as screen_barcode_scans } from '../apps/supply-chain/screens/barcode_scans/screen.js';
import { screen as screen_leave_requests } from '../apps/hrm/screens/leave_requests/screen.js';
import { screen as screen_approval_policies } from '../apps/erp/screens/approval_policies/screen.js';
import { screen as screen_profile_settings } from '../apps/platform/screens/profile_settings/screen.js';
export const screens = {
  'profile_settings': screen_profile_settings,
  'barcode_scans': screen_barcode_scans,
  'leave_requests': screen_leave_requests,
  'approval_policies': screen_approval_policies,
  'customs_documents': screen_customs_documents,
  'route_plans': screen_route_plans,
  'branches': screen_branches,
  'email_channels': screen_email_channels,
  'carrier_connections': screen_carrier_connections,
  'ai_providers': screen_ai_providers,
  'payment_gateways': screen_payment_gateways,
  'product_variants': screen_product_variants,
  'inventory_batches': screen_inventory_batches,
  'approval_requests': screen_approval_requests,
  'bank_accounts': screen_bank_accounts,
  'bank_transactions': screen_bank_transactions,
  'supplier_bills': screen_supplier_bills,
  'supplier_bill_payments': screen_supplier_bill_payments,
  'project_milestones': screen_project_milestones,
  'purchase_order_lines': screen_purchase_order_lines,
  'sales_order_lines': screen_sales_order_lines,
  'supplier_quotes': screen_supplier_quotes,
  'purchase_returns': screen_purchase_returns,
  'task_comments': screen_task_comments,
  'ticket_comments': screen_ticket_comments,
  'dashboard': screen0,
  'activity': screen1,
  'leads': screen2,
  'customers': screen3,
  'opportunities': screen4,
  'quotations': screen5,
  'contracts': screen6,
  'tickets': screen7,
  'segments': screen8,
  'campaigns': screen9,
  'shipments': screen10,
  'tracking': screen11,
  'fleet': screen12,
  'drivers': screen13,
  'maintenance': screen14,
  'fuel_records': screen15,
  'driver_attendance': screen16,
  'dispatch': screen17,
  'trips': screen18,
  'freight': screen19,
  'deliveries': screen20,
  'products': screen21,
  'warehouses': screen22,
  'warehouse_locations': screen23,
  'inventory_report': screen24,
  'stock_movements': screen25,
  'suppliers': screen26,
  'purchase_orders': screen27,
  'sales_orders': screen28,
  'projects': screen29,
  'project_timeline': screen30,
  'tasks': screen31,
  'task_board': screen32,
  'project_calendar': screen33,
  'workload': screen34,
  'timesheets': screen35,
  'expenses': screen36,
  'invoices': screen37,
  'payments': screen38,
  'employees': screen39,
  'payroll': screen40,
  'assets': screen41,
  'accounts': screen42,
  'financial_report': screen43,
  'journal_entries': screen44,
  'team': screen45,
  'roles': screen46,
  'organization': screen47,
  'documents': screen48,
  'notifications': screen49,
  'analytics': screen50,
  'reports': screen51,
  'automations': screen52,
  'subscriptions': screen53,
  'integrations': screen54,
  'audit': screen55,
  'ai_center': screen56
};
export const screenRenderers = {
  'dashboard': render0,
  'activity': render1,
  'organization': render2,
  'dispatch': render3,
  'inventory_report': render4,
  'roles': render5,
  'analytics': render6,
  'reports': render7,
  'audit': render8,
  'ai_center': render9,
  'notifications': render10,
  'task_board': render11,
  'financial_report': render12,
  'project_calendar': render13,
  'project_timeline': render14,
  'workload': render15,
  'documents': render16,
  'segments': render17,
  'campaigns': render18,
  'barcode_scans': render19,
  'route_plans': render20,
  'profile_settings': render21
};
export const definitions = Object.fromEntries(Object.entries(screens).filter(([,screen])=>screen.definition).map(([id,screen])=>[id,screen.definition]));
export const columns = Object.fromEntries(Object.entries(screens).filter(([,screen])=>screen.columns).map(([id,screen])=>[id,screen.columns]));

