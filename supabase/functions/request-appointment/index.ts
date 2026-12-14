import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const cors = {
  'Access-Control-Allow-Origin': Deno.env.get('BOOKING_ALLOWED_ORIGIN') || '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Content-Type': 'application/json'
}
const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: cors })
const allowedTimes = new Set(['10:00 AM','10:30 AM','11:00 AM','11:30 AM','12:00 PM','12:30 PM','2:00 PM','2:30 PM','3:00 PM','3:30 PM','4:00 PM','4:30 PM','5:00 PM'])

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (req.method !== 'POST') return reply({ error: 'Method not allowed' }, 405)
  const supabaseUrl = Deno.env.get('SUPABASE_URL')
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
  if (!supabaseUrl || !serviceKey) return reply({ error: 'Server configuration missing' }, 500)
  let body: Record<string, unknown>
  try { body = await req.json() } catch { return reply({ error: 'Invalid JSON' }, 400) }
  const name = String(body.patient_name || '').trim()
  const phone = String(body.phone || '').replace(/[\s()-]/g, '')
  const email = body.email ? String(body.email).trim().slice(0, 254) : null
  const date = String(body.appointment_date || '')
  const time = String(body.appointment_time || '')
  const treatmentName = String(body.treatment_name || '').trim()
  const notes = body.notes ? String(body.notes).trim().slice(0, 500) : null
  if (name.length < 2 || name.length > 100) return reply({ error: 'Enter a valid name.' }, 400)
  if (!/^\+?[0-9]{10,15}$/.test(phone)) return reply({ error: 'Enter a valid phone number.' }, 400)
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply({ error: 'Enter a valid email.' }, 400)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < new Date().toISOString().slice(0,10)) return reply({ error: 'Choose a valid future date.' }, 400)
  if (!allowedTimes.has(time)) return reply({ error: 'Choose an available listed time.' }, 400)
  if (!treatmentName || treatmentName.length > 120) return reply({ error: 'Choose a treatment.' }, 400)

  const db = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false } })
  const { data: treatment, error: treatmentError } = await db.from('treatments').select('id,name,price_inr,active').eq('name', treatmentName).eq('active', true).maybeSingle()
  if (treatmentError) return reply({ error: 'Could not verify selected treatment.' }, 500)
  if (!treatment) return reply({ error: 'Treatment is unavailable. Please contact the clinic.' }, 400)
  const bookingCode = 'ST-' + crypto.randomUUID().slice(0, 8).toUpperCase()
  const { error } = await db.from('appointments').insert({
    booking_code: bookingCode, treatment_id: treatment.id, patient_name: name, phone, email,
    appointment_date: date, appointment_time: time, notes,
    total_amount_inr: treatment.price_inr, advance_amount_inr: Math.ceil(treatment.price_inr * 0.2),
    payment_status: 'pending', status: 'requested'
  })
  if (error) return reply({ error: 'Appointment request could not be saved.' }, 500)
  return reply({ booking_code: bookingCode, status: 'requested', payment_status: 'pending', message: 'Request received; clinic confirmation is pending.' }, 201)
})
