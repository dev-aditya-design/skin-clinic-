# Skin Treatment — clinic website + secure booking starter

Responsive React + TypeScript + Vite clinic website for Dr. Deepak Kumar, MBBS, Rampur. This is a **starter/demo**, not a fully deployed production clinic system. Verify clinic details, doctor credentials, treatment catalogue/prices, consent text, privacy policy and operating hours before publishing.

## Run locally
1. Install Node.js 20+.
2. Extract ZIP and open this folder in VS Code.
3. Run `npm install`, then `npm run dev`.
4. Open the localhost address Vite prints (usually http://localhost:5173).
5. Production compile check: `npm run build`.

## What's updated
- Booking modal can submit to a configured Supabase Edge Function; without `VITE_BOOKING_ENDPOINT`, it deliberately stays in preview/demo mode.
- Secure server-side `request-appointment` Edge Function validates fields and fetches the active treatment price from the database (does not trust price sent by browser), then stores a request as `requested` and payment as `pending`.
- Added migration 002 with staff-only RLS policies driven by trusted `app_metadata.clinic_role=admin`, notes field, indexes, and starter treatment rows.
- Clear user-facing pending-payment and pending-clinic-confirmation messaging; no fake payment success.

## Supabase setup
1. Create/use your Supabase project.
2. Apply migrations in order: `supabase/migrations/001_initial.sql`, then `002_secure_booking_and_staff_policies.sql`.
3. Deploy function `request-appointment` using Supabase CLI or dashboard. Set function secrets through Supabase secrets, including `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (Supabase provides these in hosted Edge Functions). **Never put service-role key in `.env`, VITE_ variables, browser code, GitHub, or this ZIP.**
4. Set `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_BOOKING_ENDPOINT` in local `.env` / hosting environment. The anon/publishable key is intended for browser use; service role is not.
5. `BOOKING_ALLOWED_ORIGIN` may be set as a function secret to your exact production origin. CORS `*` is a development default; restrict it before launch.
6. Configure abuse controls (CAPTCHA/Turnstile and rate limiting) in front of public booking before accepting real patient data. Edge Function endpoint is public by design and should not be left unprotected in production.

## Admin authorization
- RLS policies only grant staff access to authenticated users whose **trusted JWT app_metadata** includes `clinic_role: "admin"`.
- Set this claim only through a protected Supabase Admin API/server process. Do not use `user_metadata`, public signup, or client-side role editing to assign admin.
- Create the staff account privately, assign the claim server-side, then test select/update policies with a non-admin account and anon account. This ZIP does **not** include a finished admin dashboard UI or password; the RLS foundation is included.

## Payments and appointment state
- Requests are not confirmations. They start at `status=requested`, `payment_status=pending`.
- The displayed 20% advance is an illustrative calculated amount; manually verify any UPI transfer in the receiving bank/UPI app before staff changes payment status. Screenshot alone is not proof. No gateway/webhook or automatic payment verification is implemented.
- Do not expose patient data publicly. Confirm consent, retention, privacy notice, secure backups, and staff access before launch.

## Not yet implemented
- Admin dashboard UI, staff invitation/claim workflow UI
- Automatic slot locking/availability and duplicate-booking protection
- Verified UPI reconciliation or Razorpay/webhook payments
- WhatsApp/email notifications, Google Sheets sync
- Production rate limiting/CAPTCHA and full security/privacy review
- Hosting/deployment and real clinic content verification

## Notes
The page currently uses illustrative treatment amounts and representative image assets. Review and replace them with clinic-approved content before public launch.
