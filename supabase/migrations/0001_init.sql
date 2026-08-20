create extension if not exists pgcrypto;

create type tier as enum ('free', 'ultra');
create type seat_type as enum ('individual', 'studio');
create type subscription_status as enum ('active', 'canceled', 'past_due', 'none');
create type purchase_source as enum ('superhive', 'gumroad', 'anvilstore', 'flutterwave');

create table licenses (
  id uuid primary key default gen_random_uuid(),
  owner_uid uuid not null references auth.users(id),
  license_key text not null unique,
  tier tier not null,
  seat_type seat_type not null,
  modules text[] not null default '{}',
  max_seats int not null,
  subscription_status subscription_status not null default 'none',
  subscription_renews_at timestamptz,
  flutterwave_customer_id text,
  flutterwave_subscription_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index licenses_owner_uid_idx on licenses(owner_uid);

create table seats (
  id uuid primary key default gen_random_uuid(),
  owner_uid uuid not null references auth.users(id),
  license_id uuid not null references licenses(id),
  machine_fingerprint text not null,
  active boolean not null default true,
  token_balance int not null default 15,
  token_period_start timestamptz not null default now(),
  last_issued_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index seats_license_id_idx on seats(license_id);
create index seats_license_active_idx on seats(license_id, active);

create table purchases (
  id uuid primary key default gen_random_uuid(),
  owner_uid uuid references auth.users(id),
  source purchase_source not null,
  external_receipt_id text not null unique,
  tier tier not null,
  seat_type seat_type not null,
  modules text[] not null default '{}',
  license_key text not null unique,
  redeemed boolean not null default false,
  created_at timestamptz not null default now()
);

create table rate_limits (
  key text primary key,
  window_start timestamptz not null,
  count int not null default 1
);

alter table licenses enable row level security;
alter table seats enable row level security;
alter table purchases enable row level security;

create policy "owner can read own licenses" on licenses
  for select using (auth.uid() = owner_uid);

create policy "owner can read own seats" on seats
  for select using (auth.uid() = owner_uid);

create policy "owner can read own purchases" on purchases
  for select using (auth.uid() = owner_uid);
