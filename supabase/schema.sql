create extension if not exists pgcrypto;

do $$
begin
  create type lead_status as enum ('new', 'reviewed', 'contacted', 'follow_up', 'closed');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type contact_type as enum ('call', 'email', 'in_person', 'other');
exception
  when duplicate_object then null;
end $$;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  google_place_id text not null unique,
  name text not null,
  address text not null,
  phone text,
  category text,
  google_maps_url text,
  website_status text not null default 'No Website Listed' check (website_status = 'No Website Listed'),
  status lead_status not null default 'new',
  notes text,
  last_checked_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.lead_contacts (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  contact_type contact_type not null default 'call',
  notes text,
  contacted_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

alter table public.leads enable row level security;
alter table public.lead_contacts enable row level security;

drop policy if exists "Service role can manage leads" on public.leads;
create policy "Service role can manage leads"
  on public.leads
  for all
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');

drop policy if exists "Service role can manage lead contacts" on public.lead_contacts;
create policy "Service role can manage lead contacts"
  on public.lead_contacts
  for all
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');

create index if not exists leads_status_idx on public.leads(status);
create index if not exists leads_last_checked_at_idx on public.leads(last_checked_at desc);
create index if not exists lead_contacts_lead_id_idx on public.lead_contacts(lead_id);
