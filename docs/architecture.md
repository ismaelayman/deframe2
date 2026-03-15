# Deframe Operations OS - Architecture Blueprint

## 1) Full System Architecture

### Application style
- **Monolithic modular SaaS app** built with Next.js App Router.
- **Frontend + backend in one repository** (Next.js UI + API routes) for fast iteration by one founder and smooth expansion to a small team.
- **Supabase/PostgreSQL** as the system of record.
- **Module boundaries** are organized by domain folders and shared service layers.

### High-level layers
1. **Presentation Layer**
   - Next.js pages, reusable UI components, dashboard cards/charts.
   - TailwindCSS-based design system.
2. **API Layer**
   - Next.js API routes (`/api/orders`, `/api/inventory`, etc.).
   - Input validation, auth checks, orchestration.
3. **Domain Layer**
   - Business logic per module:
     - orders lifecycle
     - inventory movement engine
     - production-to-stock sync
     - finance aggregation engine
     - returns analytics
4. **Data Layer**
   - PostgreSQL schema with relational constraints.
   - SQL views/materialized views for analytics and KPI performance.

### Modules
- Dashboard
- Orders
- Inventory
- Production
- Finance
- Returns
- Customers
- Analytics

## 2) Folder Structure

```txt
src/
  app/
    dashboard/
    orders/
    inventory/
    production/
    finance/
    returns/
    customers/
    analytics/
    api/
      orders/
      inventory/
      finance/
  components/
    layout/
    ui/
    dashboard/
    orders/
    inventory/
    finance/
  lib/
    navigation.ts
  types/
    domain.ts
docs/
  architecture.md
db/
  migrations/
    001_initial_schema.sql
```

## 3) Database Schema (Core)

### Core entities
- `products` (style-level entity, e.g., Checks Zip Up)
- `product_colors` (product -> color level)
- `variants` (color -> size/SKU level)
- `customers`
- `orders`
- `order_items`
- `production_batches`
- `production_batch_items`
- `inventory_movements` (single source of truth for stock)
- `expenses`
- `returns`

### Required inventory principle
No static stock fields. Current stock is computed from movement sums grouped by `variant_id`.

## 4) Data Flow Between Modules

1. **Production -> Inventory**
   - Create production batch -> insert batch items -> generate `produced` movements.
2. **Orders -> Inventory + Finance**
   - Order creation stores `orders` + `order_items`.
   - On delivered/confirmed sale recognition, write `sold` movement.
   - Revenue recognized from order totals.
3. **Returns -> Inventory + Finance**
   - Return record created with reason.
   - If item comes back to stock: write `return_in` movement.
   - Finance adjusts net revenue and return KPIs.
4. **Exchanges -> Inventory**
   - Old item out: `exchange_out`.
   - New item in: `exchange_in`.
5. **Inventory -> Dashboard/Alerts/Analytics**
   - KPIs and alerts query movement-derived stock + thresholds.
6. **Expenses -> Finance**
   - Expenses categorized and attached to time periods for P&L.

## 5) Technology Stack Decisions

- **Next.js + React**: unified fullstack workflow, fast route-based module development.
- **TailwindCSS**: fast professional SaaS interface with consistent spacing/typography.
- **Next.js API routes**: simple backend endpoints with close coupling to UI modules.
- **Supabase Postgres**: robust relational model + SQL views + auth/storage expansion path.
- **Recharts**: lightweight dashboard analytics charts for trend visibility.

## 6) Key Entities and Relationships

- Product hierarchy:
  - `products (1) -> product_colors (N) -> variants (N)`
- Commercial:
  - `customers (1) -> orders (N) -> order_items (N)`
  - `order_items (N) -> variants (1)`
- Production:
  - `production_batches (1) -> production_batch_items (N) -> variants (1)`
- Inventory:
  - `variants (1) -> inventory_movements (N)`
- Returns:
  - `orders (1) -> returns (N)` and `order_items (1) -> returns (N)`
- Finance:
  - `expenses` independent but period-linked for reporting.

## 7) Inventory Accounting Method

Movement-driven perpetual inventory:

`stock_remaining = produced + return_in + exchange_in - sold - exchange_out - damaged - personal_use (+/- adjustment)`

- Production contributes cost layers and quantity.
- COGS uses **weighted average unit cost** per variant (initially) for simplicity and auditability.
- Inventory value = `stock_remaining * weighted_avg_unit_cost`.

## 8) Order and Inventory Interaction

- Orders start as pending/manual entry.
- Inventory should not be reduced at draft stage unless reservation is enabled.
- On successful fulfillment status transition (`delivered`), generate `sold` movements for each item variant quantity.
- Cancels before fulfillment should not create `sold` movement.
- Exchange creates paired movement rows to preserve audit trail.

## 9) Finance Calculation Logic

- **Revenue**: sum of delivered order item totals (less discounts/refunds if tracked).
- **COGS**: sum of `sold_qty * weighted_avg_unit_cost` by variant at sale time.
- **Gross Profit** = `Revenue - COGS`.
- **Expenses** = sum by category (fabric, manufacturing, packaging, marketing, shipping, misc).
- **Net Profit** = `Gross Profit - Expenses`.
- **Cashflow (basic phase)** = cash in from paid orders - cash out (expenses + supplier/production payouts).

## Dashboard KPIs / Alerts

### KPI cards
- Revenue
- Gross profit
- Net profit
- Units sold
- Return rate
- Sell-through
- Inventory value
- Orders delivered / pending

### Alerts
- Low stock
- High return rate
- Orders pending too long
- SKU almost sold out
- Inventory mismatch

