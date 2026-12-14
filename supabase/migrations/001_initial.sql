-- Starter schema only. Review policies and test with least-privilege roles before production.
create extension if not exists pgcrypto;

create table if not exists public.treatments (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  price_inr integer not null check (price_inr >= 0),
  duration_minutes integer,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.patients (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text,
  created_at timestamptz not null default now()
);

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  booking_code text unique not null,
  patient_id uuid references public.patients(id),
  treatment_id uuid references public.treatments(id),
  patient_name text not null,
  phone text not null,
  email text,
  appointment_date date not null,
  appointment_time text not null,
  total_amount_inr integer not null check (total_amount_inr >= 0),
  advance_amount_inr integer not null check (advance_amount_inr >= 0),
  payment_status text not null default 'pending' check (payment_status in ('pending','paid','failed','refunded')),
  status text not null default 'requested' check (status in ('requested','confirmed','cancelled','rescheduled','completed','no_show')),
  created_at timestamptz not null default now()
);

create table if not exists public.payment_events (
  id uuid primary key default gen_random_uuid(),
  appointment_id uuid not null references public.appointments(id),
  provider_event_id text unique,
  event_type text not null,
  verified boolean not null default false,
  payload_summary jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.notification_jobs (
  id uuid primary key default gen_random_uuid(),
  appointment_id uuid references public.appointments(id),
  channel text not null check (channel in ('whatsapp','google_sheets','email')),
  status text not null default 'queued' check (status in ('queued','sent','failed')),
  attempts integer not null default 0,
  last_error text,
  created_at timestamptz not null default now()
);

create index if not exists appointments_date_idx on public.appointments(appointment_date);
create index if not exists appointments_phone_idx on public.appointments(phone);

-- RLS enabled; production access policies must be created for authenticated staff
-- and backend service-role operations. Do not expose service_role key in frontend.
alter table public.treatments enable row level security;
alter table public.patients enable row level security;
alter table public.appointments enable row level security;
alter table public.payment_events enable row level security;
alter table public.notification_jobs enable row level security;

-- Public can read active treatment catalogue only.
create policy "Public reads active treatments" on public.treatments
for select to anon, authenticated using (active = true);

-- No public patient/appointment/payment policies intentionally included.
-- Configure staff role claims and policies before production use.
