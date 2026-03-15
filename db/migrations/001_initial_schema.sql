-- Deframe Operations OS - initial schema
-- Inventory is movement-based only. No static stock columns.

create extension if not exists "pgcrypto";

create type order_status as enum (
  'pending',
  'confirmed',
  'delivered',
  'returned',
  'exchange',
  'cancelled'
);

create type courier_status as enum (
  'not_assigned',
  'assigned',
  'in_transit',
  'delivered',
  'returned'
);

create type payment_method as enum (
  'cod',
  'card',
  'wallet',
  'bank_transfer'
);

create type movement_type as enum (
  'produced',
  'return_in',
  'exchange_in',
  'sold',
  'exchange_out',
  'damaged',
  'personal_use',
  'adjustment'
);

create type expense_category as enum (
  'fabric',
  'manufacturing',
  'packaging',
  'marketing',
  'shipping',
  'miscellaneous'
);

create type return_reason as enum (
  'size_issue',
  'quality_issue',
  'courier_refusal',
  'changed_mind',
  'damaged_item'
);

create table products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  code text unique,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table product_colors (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  color_name text not null,
  unique (product_id, color_name)
);

create table variants (
  id uuid primary key default gen_random_uuid(),
  product_color_id uuid not null references product_colors(id) on delete cascade,
  size text not null,
  sku text not null unique,
  reorder_point int not null default 10,
  created_at timestamptz not null default now(),
  unique (product_color_id, size)
);

create table customers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text,
  email text,
  city text,
  address text,
  created_at timestamptz not null default now()
);

create table orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  customer_id uuid references customers(id),
  customer_name text not null,
  city text,
  payment_method payment_method not null,
  status order_status not null default 'pending',
  courier_status courier_status not null default 'not_assigned',
  subtotal numeric(12,2) not null default 0,
  shipping_fee numeric(12,2) not null default 0,
  discount numeric(12,2) not null default 0,
  total_amount numeric(12,2) not null default 0,
  ordered_at timestamptz not null default now(),
  delivered_at timestamptz
);

create table order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  variant_id uuid not null references variants(id),
  quantity int not null check (quantity > 0),
  unit_price numeric(12,2) not null,
  line_total numeric(12,2) not null,
  created_at timestamptz not null default now()
);

create table production_batches (
  id uuid primary key default gen_random_uuid(),
  batch_name text not null unique,
  production_date date not null,
  notes text,
  created_at timestamptz not null default now()
);

create table production_batch_items (
  id uuid primary key default gen_random_uuid(),
  batch_id uuid not null references production_batches(id) on delete cascade,
  variant_id uuid not null references variants(id),
  units_produced int not null check (units_produced > 0),
  cost_per_unit numeric(12,2) not null check (cost_per_unit >= 0),
  total_production_cost numeric(12,2) generated always as (units_produced * cost_per_unit) stored,
  created_at timestamptz not null default now()
);

create table inventory_movements (
  id uuid primary key default gen_random_uuid(),
  variant_id uuid not null references variants(id),
  movement_type movement_type not null,
  quantity int not null check (quantity > 0),
  unit_cost numeric(12,2),
  reference_type text,
  reference_id uuid,
  movement_at timestamptz not null default now(),
  notes text
);

create index idx_inventory_movements_variant_time on inventory_movements (variant_id, movement_at desc);
create index idx_inventory_movements_type on inventory_movements (movement_type);

create table expenses (
  id uuid primary key default gen_random_uuid(),
  expense_date date not null,
  category expense_category not null,
  amount numeric(12,2) not null check (amount >= 0),
  description text,
  created_at timestamptz not null default now()
);

create table returns (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  order_item_id uuid references order_items(id) on delete set null,
  variant_id uuid not null references variants(id),
  quantity int not null check (quantity > 0),
  reason return_reason not null,
  return_city text,
  return_date date not null,
  restocked boolean not null default true,
  notes text,
  created_at timestamptz not null default now()
);

-- Inventory availability from movement stream
create view v_variant_stock as
select
  v.id as variant_id,
  v.sku,
  coalesce(sum(case when im.movement_type in ('produced', 'return_in', 'exchange_in') then im.quantity else 0 end), 0)
  - coalesce(sum(case when im.movement_type in ('sold', 'exchange_out', 'damaged', 'personal_use') then im.quantity else 0 end), 0)
  + coalesce(sum(case when im.movement_type = 'adjustment' then im.quantity else 0 end), 0) as stock_remaining
from variants v
left join inventory_movements im on im.variant_id = v.id
group by v.id, v.sku;

-- Weighted average production cost per variant
create view v_variant_weighted_cost as
select
  variant_id,
  case
    when sum(units_produced) = 0 then 0
    else sum(total_production_cost) / sum(units_produced)
  end::numeric(12,2) as weighted_avg_unit_cost
from production_batch_items
group by variant_id;

-- Finance snapshot view
create view v_finance_summary as
with delivered_sales as (
  select oi.id, oi.variant_id, oi.quantity, oi.line_total
  from order_items oi
  join orders o on o.id = oi.order_id
  where o.status = 'delivered'
),
sales_agg as (
  select coalesce(sum(line_total), 0)::numeric(12,2) as revenue from delivered_sales
),
cogs_agg as (
  select coalesce(sum(ds.quantity * coalesce(vwc.weighted_avg_unit_cost, 0)), 0)::numeric(12,2) as cogs
  from delivered_sales ds
  left join v_variant_weighted_cost vwc on vwc.variant_id = ds.variant_id
),
expense_agg as (
  select coalesce(sum(amount), 0)::numeric(12,2) as expenses from expenses
)
select
  s.revenue,
  c.cogs,
  (s.revenue - c.cogs)::numeric(12,2) as gross_profit,
  e.expenses,
  (s.revenue - c.cogs - e.expenses)::numeric(12,2) as net_profit
from sales_agg s
cross join cogs_agg c
cross join expense_agg e;
