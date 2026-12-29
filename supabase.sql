-- Run this once in the Supabase SQL editor.
-- Row level security is on with no rules, so only the server's service key can read or write.

create table if not exists items (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('rate', 'job', 'franchise', 'message')),
  data jsonb not null,
  created_at timestamptz not null default now()
);

create index if not exists items_kind_created on items (kind, created_at desc);
alter table items enable row level security;
