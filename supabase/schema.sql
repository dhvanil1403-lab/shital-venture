-- ============================================================================
-- Shital Venture — Supabase (PostgreSQL) Schema & Row Level Security (RLS)
-- Run this first in: Supabase Dashboard -> SQL Editor -> New Query -> Run
-- ============================================================================

-- 1. Products (Admin-fixed rates, GST, margins)
create table if not exists public.products (
  sku text primary key,
  category text not null,
  name text not null,
  unit text not null,
  rate numeric(12, 2) not null default 0,
  gst_pct numeric(5, 2) not null default 12,
  margin_pct numeric(5, 2) not null default 20,
  tier text not null default 'fast',
  image_url text,
  is_active boolean not null default true,
  updated_at timestamptz not null default now()
);

-- 2. Customers (B2B CRM)
create table if not exists public.customers (
  id text primary key,
  name text not null,
  business text not null,
  segment text not null default 'General B2B',
  phone text not null,
  email text,
  city text not null default 'Gandhinagar',
  gstin text,
  payment_mode text not null default 'Advance',
  notes text,
  created_at timestamptz not null default now()
);

-- 3. Orders
create table if not exists public.orders (
  id text primary key,
  order_date date not null default current_date,
  customer_id text references public.customers(id) on delete set null,
  customer_name text not null,
  business text not null,
  phone text not null,
  city text not null default 'Gandhinagar',
  status text not null default 'New',
  payment_status text not null default 'Unpaid',
  payment_mode text not null default 'Advance',
  delivery_date date,
  notes text,
  subtotal numeric(12, 2) not null default 0,
  gst_total numeric(12, 2) not null default 0,
  grand_total numeric(12, 2) not null default 0,
  est_profit numeric(12, 2) not null default 0,
  created_at timestamptz not null default now()
);

-- 4. Order Line Items
create table if not exists public.order_items (
  id bigserial primary key,
  order_id text not null references public.orders(id) on delete cascade,
  sku text not null,
  name text not null,
  qty numeric(12, 2) not null,
  rate numeric(12, 2) not null,
  gst_pct numeric(5, 2) not null,
  margin_pct numeric(5, 2) not null default 0
);

-- 5. Enquiries & Referrals (submitted from static website)
create table if not exists public.enquiries (
  id text primary key,
  created_label text,
  type text not null check (type in ('Enquiry', 'Referral')),
  name text not null,
  business text not null,
  phone text not null,
  city text not null default 'Gandhinagar',
  segment text default 'General B2B',
  referred_by text default 'Website',
  message text not null,
  status text not null default 'New',
  created_at timestamptz not null default now()
);

-- Helpful indexes
create index if not exists idx_products_category on public.products(category);
create index if not exists idx_orders_date on public.orders(order_date desc);
create index if not exists idx_orders_status on public.orders(status);
create index if not exists idx_order_items_order_id on public.order_items(order_id);
create index if not exists idx_enquiries_created on public.enquiries(created_at desc);

-- ============================================================================
-- Row Level Security (RLS)
-- ============================================================================
alter table public.products enable row level security;
alter table public.customers enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.enquiries enable row level security;

-- PRODUCTS: Anyone can read active products; only authenticated Admin can manage
create policy "Public read active products"
  on public.products for select
  to anon, authenticated
  using (is_active = true);

create policy "Admin select all products"
  on public.products for select
  to authenticated
  using (true);

create policy "Admin insert products"
  on public.products for insert
  to authenticated
  with check (true);

create policy "Admin update products"
  on public.products for update
  to authenticated
  using (true)
  with check (true);

create policy "Admin delete products"
  on public.products for delete
  to authenticated
  using (true);

-- ENQUIRIES: Anyone can submit; only authenticated Admin can view/update/delete
create policy "Public submit enquiry"
  on public.enquiries for insert
  to anon, authenticated
  with check (true);

create policy "Admin select enquiries"
  on public.enquiries for select
  to authenticated
  using (true);

create policy "Admin update enquiries"
  on public.enquiries for update
  to authenticated
  using (true)
  with check (true);

create policy "Admin delete enquiries"
  on public.enquiries for delete
  to authenticated
  using (true);

-- CUSTOMERS: Public can create during checkout; only authenticated Admin can view/manage
create policy "Public insert customer"
  on public.customers for insert
  to anon, authenticated
  with check (true);

create policy "Admin select customers"
  on public.customers for select
  to authenticated
  using (true);

create policy "Admin update customers"
  on public.customers for update
  to authenticated
  using (true)
  with check (true);

create policy "Admin delete customers"
  on public.customers for delete
  to authenticated
  using (true);

-- ORDERS & ITEMS: Public can place orders; only authenticated Admin can view/manage
create policy "Public insert order"
  on public.orders for insert
  to anon, authenticated
  with check (true);

create policy "Admin select orders"
  on public.orders for select
  to authenticated
  using (true);

create policy "Admin update orders"
  on public.orders for update
  to authenticated
  using (true)
  with check (true);

create policy "Admin delete orders"
  on public.orders for delete
  to authenticated
  using (true);

create policy "Public insert order items"
  on public.order_items for insert
  to anon, authenticated
  with check (true);

create policy "Admin select order items"
  on public.order_items for select
  to authenticated
  using (true);

create policy "Admin update order items"
  on public.order_items for update
  to authenticated
  using (true)
  with check (true);

create policy "Admin delete order items"
  on public.order_items for delete
  to authenticated
  using (true);
