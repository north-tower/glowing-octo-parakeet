create table if not exists vendor_recommendations (
  id uuid primary key default gen_random_uuid(),
  vendor_id uuid not null references vendors(id) on delete cascade,
  author_id uuid not null references users(id),
  product_id uuid references products(id) on delete set null,
  body text not null,
  created_at timestamptz not null default now(),
  constraint vendor_recommendations_body_len check (char_length(body) between 1 and 4000)
);

create index if not exists vendor_recommendations_vendor_created_idx
  on vendor_recommendations (vendor_id, created_at desc);
