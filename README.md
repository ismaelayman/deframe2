# Deframe Operations OS

Internal SaaS-style operating system for Deframe to manage orders, inventory, production, finance, returns, customers, and analytics.

## Tech Stack
- Next.js + React
- TailwindCSS
- Next.js API Routes
- PostgreSQL (Supabase)
- Recharts

## Foundation Delivered
- Modular dashboard shell with sidebar navigation and key module pages.
- Architecture blueprint and domain data-flow documentation.
- PostgreSQL schema + analytics views with movement-based inventory accounting.

## Run
```bash
npm install
npm run dev
```

Then open: `http://localhost:3000/dashboard`

## Important Domain Rules
- SKU hierarchy: `Product -> Color -> Size (variant)`.
- Inventory is **movement-derived only** from `inventory_movements`.
- Production batches feed stock via `produced` movements.
- Finance computes Revenue, COGS, Gross Profit, Expenses, Net Profit.

## Docs
- Architecture & module design: `docs/architecture.md`
- SQL schema migration: `db/migrations/001_initial_schema.sql`
