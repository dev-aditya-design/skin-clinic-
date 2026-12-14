-- Apply after 001_initial.sql. Admin authorization uses a server-managed app_metadata claim.
-- Never let a client set its own app_metadata role.
alter table public.appointments add column if not exists notes text;
alter table public.treatments add column if not exists image_url text;

create index if not exists appointments_created_at_idx on public.appointments(created_at desc);
create index if not exists appointments_status_date_idx on public.appointments(status, appointment_date);

-- Staff/admin policies: the trusted auth.users app_metadata claim must be assigned
-- through Supabase Admin API or a protected server process, not user-editable metadata.
create policy "Clinic admins read appointments" on public.appointments
for select to authenticated using ((auth.jwt() -> 'app_metadata' ->> 'clinic_role') = 'admin');
create policy "Clinic admins update appointments" on public.appointments
for update to authenticated using ((auth.jwt() -> 'app_metadata' ->> 'clinic_role') = 'admin')
with check ((auth.jwt() -> 'app_metadata' ->> 'clinic_role') = 'admin');
create policy "Clinic admins manage treatments" on public.treatments
for all to authenticated using ((auth.jwt() -> 'app_metadata' ->> 'clinic_role') = 'admin')
with check ((auth.jwt() -> 'app_metadata' ->> 'clinic_role') = 'admin');
create policy "Clinic admins read patients" on public.patients
for select to authenticated using ((auth.jwt() -> 'app_metadata' ->> 'clinic_role') = 'admin');
create policy "Clinic admins manage patients" on public.patients
for all to authenticated using ((auth.jwt() -> 'app_metadata' ->> 'clinic_role') = 'admin')
with check ((auth.jwt() -> 'app_metadata' ->> 'clinic_role') = 'admin');
create policy "Clinic admins read payment events" on public.payment_events
for select to authenticated using ((auth.jwt() -> 'app_metadata' ->> 'clinic_role') = 'admin');
create policy "Clinic admins read notification jobs" on public.notification_jobs
for select to authenticated using ((auth.jwt() -> 'app_metadata' ->> 'clinic_role') = 'admin');

-- No anonymous table-level appointment insert is granted. The Edge Function uses
-- service role on the server and creates requests in 'requested'/'pending' state.

create unique index if not exists treatments_name_unique_idx on public.treatments(name);
insert into public.treatments(name, description, price_inr, duration_minutes, active) values
 ('Hydra Facial','Illustrative catalogue entry; clinic must verify price and suitability.',2500,60,true),
 ('Carbon Laser Facial','Illustrative catalogue entry; clinic must verify price and suitability.',3000,45,true),
 ('Chemical Peel','Illustrative catalogue entry; clinic must verify price and suitability.',1800,45,true),
 ('Laser Hair Reduction','Illustrative catalogue entry; area-based price must be confirmed.',1500,45,true),
 ('Microneedling','Illustrative catalogue entry; clinic must verify price and suitability.',3500,60,true),
 ('Skin Consultation','Illustrative catalogue entry; clinic must verify price and suitability.',500,30,true)
on conflict (name) do nothing;
