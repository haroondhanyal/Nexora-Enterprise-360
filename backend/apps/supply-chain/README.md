# Nexora Supply Chain API modules

These per-module field contracts are loaded by the shared local API at startup. Routes retain stable `/api/<module-id>` names. Authentication, tenant scope, common validation and workflow checks are handled by `backend/server.js`.

| Module ID | Area | Route | Contract |
|---|---|---|---|
| `barcode_scans` | Barcode Scans | `/api/barcode_scans` | [`api.js`](./modules/barcode_scans/api.js) |
| `inventory_batches` | Inventory Batches | `/api/inventory_batches` | [`api.js`](./modules/inventory_batches/api.js) |
| `product_variants` | Product Variants | `/api/product_variants` | [`api.js`](./modules/product_variants/api.js) |
| `products` | Products | `/api/products` | [`api.js`](./modules/products/api.js) |
| `purchase_order_lines` | Purchase Order Lines | `/api/purchase_order_lines` | [`api.js`](./modules/purchase_order_lines/api.js) |
| `purchase_orders` | Purchase Orders | `/api/purchase_orders` | [`api.js`](./modules/purchase_orders/api.js) |
| `purchase_returns` | Purchase Returns | `/api/purchase_returns` | [`api.js`](./modules/purchase_returns/api.js) |
| `sales_order_lines` | Sales Order Lines | `/api/sales_order_lines` | [`api.js`](./modules/sales_order_lines/api.js) |
| `sales_orders` | Sales Orders | `/api/sales_orders` | [`api.js`](./modules/sales_orders/api.js) |
| `stock_movements` | Stock Movements | `/api/stock_movements` | [`api.js`](./modules/stock_movements/api.js) |
| `supplier_quotes` | Supplier Quotes | `/api/supplier_quotes` | [`api.js`](./modules/supplier_quotes/api.js) |
| `suppliers` | Suppliers | `/api/suppliers` | [`api.js`](./modules/suppliers/api.js) |
| `warehouse_locations` | Warehouse Locations | `/api/warehouse_locations` | [`api.js`](./modules/warehouse_locations/api.js) |
| `warehouses` | Warehouses | `/api/warehouses` | [`api.js`](./modules/warehouses/api.js) |
