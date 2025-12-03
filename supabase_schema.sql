create table if not exists products (
  id text primary key,
  title text not null,
  short_description text,
  price numeric not null,
  category text,
  image_url text,
  stock int default 0,
  created_at timestamptz default now()
);

create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  stripe_session_id text,
  total numeric,
  status text,
  shipping jsonb,
  created_at timestamptz default now()
);

create table if not exists order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references orders(id) on delete cascade,
  product_id text,
  qty int,
  unit_price numeric
);
