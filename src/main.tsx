import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, CalendarDays, Check, Clock3, Menu, ShieldCheck, Sparkles, Star, X, Phone, Mail, MapPin, ChevronDown } from 'lucide-react'
import './styles.css'

type Treatment = { name: string; category: string; price: number; duration: string; description: string; image: string }
const treatments: Treatment[] = [
  { name: 'Hydra Facial', category: 'Hydration & glow', price: 2500, duration: '45–60 min', description: 'A refreshing facial experience focused on hydration and skin freshness. Suitability is assessed before treatment.', image: 'photo-157019 baño' },
  { name: 'Carbon Laser Facial', category: 'Skin rejuvenation', price: 3000, duration: '45 min', description: 'A clinic-based cosmetic procedure that requires professional assessment and appropriate aftercare.', image: 'photo-1616394584738-fc6e612e71b9' },
  { name: 'Chemical Peel', category: 'Texture & tone', price: 1800, duration: '30–45 min', description: 'A customized peel option selected according to skin type, concerns and clinical assessment.', image: 'photo-155 is' },
  { name: 'Laser Hair Reduction', category: 'Laser treatments', price: 1500, duration: '20–45 min', description: 'Area-specific consultation and treatment planning. Package and area pricing may vary.', image: 'photo-1616683693504-3ea7e9ad6fec' },
  { name: 'Microneedling', category: 'Skin texture', price: 3500, duration: '45–60 min', description: 'A professional procedure requiring suitability screening and a personalized treatment plan.', image: 'photo-1616394584738-fc6e612e71b9' },
  { name: 'Skin Consultation', category: 'Personalized care', price: 500, duration: '20–30 min', description: 'Discuss skin concerns, history and goals with the clinician and understand appropriate next steps.', image: 'photo-1612349317150-e413f6a5b16d' },
]
const money = (n:number) => n.toLocaleString('en-IN', { style:'currency', currency:'INR', maximumFractionDigits:0 })
function App() {
  const [bookingOpen, setBookingOpen] = useState(false)
  const [selected, setSelected] = useState<Treatment>(treatments[0])
  const [sent, setSent] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [bookingCode, setBookingCode] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [form, setForm] = useState({name:'', phone:'', email:'', date:'', time:'10:30 AM', notes:''})
  const openBooking = (t?:Treatment) => { if(t) setSelected(t); setSent(false); setBookingOpen(true) }
  const submit = async (e:React.FormEvent) => {
    e.preventDefault()
    setSubmitError('')
    const endpoint = import.meta.env.VITE_BOOKING_ENDPOINT as string | undefined
    if (!endpoint) { setSent(true); return }
    setSubmitting(true)
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          treatment_name: selected.name, patient_name: form.name.trim(),
          phone: form.phone.trim(), email: form.email.trim() || null,
          appointment_date: form.date, appointment_time: form.time,
          notes: form.notes.trim() || null
        })
      })
      const payload = await response.json().catch(()=>({}))
      if (!response.ok) throw new Error(payload.error || 'Booking request could not be submitted.')
      setBookingCode(payload.booking_code || '')
      setSent(true)
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to submit booking.')
    } finally { setSubmitting(false) }
  }
  const whatsapp = 'https://wa.me/919389427705?text=' + encodeURIComponent('Hello Skin Treatment, I would like to enquire about an appointment.')
  return <div>
    <div className="demo-bar">PORTFOLIO DEMO · Illustrative prices and booking flow · Not accepting live appointments</div>
    <header className="header">
      <a href="#home" className="brand"><span className="brand-mark">S<span>.</span></span><span><b>SKIN TREATMENT</b><small>DERMATOLOGY · AESTHETICS</small></span></a>
      <nav className={mobileOpen?'nav nav-open':'nav'}>
        <a href="#about" onClick={()=>setMobileOpen(false)}>About</a><a href="#treatments" onClick={()=>setMobileOpen(false)}>Treatments</a><a href="#doctor" onClick={()=>setMobileOpen(false)}>Doctor</a><a href="#journey" onClick={()=>setMobileOpen(false)}>Your Journey</a><a href="#contact" onClick={()=>setMobileOpen(false)}>Contact</a>
      </nav>
      <button className="btn btn-dark header-cta" onClick={()=>openBooking()}>Book a Visit <ArrowUpRight size={16}/></button>
      <button className="menu-toggle" aria-label="Toggle menu" onClick={()=>setMobileOpen(!mobileOpen)}>{mobileOpen?<X/>:<Menu/>}</button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span/> SKIN HEALTH, CONSIDERED</div>
          <h1>Care for your skin.<br/><i>Confidence</i> in yourself.</h1>
          <p className="hero-text">Thoughtful skin consultations and personalized aesthetic care, guided by your unique skin goals.</p>
          <div className="hero-actions"><button className="btn btn-dark" onClick={()=>openBooking()}>Book a consultation <ArrowUpRight size={17}/></button><a className="text-link" href="#treatments">Explore treatments <span>↗</span></a></div>
          <div className="hero-note"><ShieldCheck size={17}/><span>Personalized care · Clear guidance · Patient-first approach</span></div>
        </div>
        <div className="hero-visual">
          <img src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1200&q=85" alt="Calm modern skincare treatment setting"/>
          <div className="image-caption"><span>THE SKIN TREATMENT EXPERIENCE</span><b>Care, with intention.</b></div>
          <div className="floating-card"><Sparkles size={18}/><span><b>Your skin, your plan</b><small>Personalized consultation</small></span></div>
        </div>
      </section>

      <section className="trust-strip"><div><span className="strip-num">01</span><b>Personalized consultations</b></div><div><span className="strip-num">02</span><b>Thoughtful treatment planning</b></div><div><span className="strip-num">03</span><b>Comfort-focused experience</b></div></section>

      <section className="section about" id="about">
        <div className="section-kicker">A LITTLE ABOUT US <span>—</span> 01</div>
        <div className="about-grid"><div><h2>Good skin care starts<br/>with <i>being understood.</i></h2></div><div className="about-copy"><p>At Skin Treatment, every skin journey begins with a conversation. Our approach centers on understanding your concerns, discussing suitable options and helping you make informed decisions about your care.</p><p>From everyday skin concerns to aesthetic treatment enquiries, the focus is on thoughtful consultation, realistic expectations and a plan tailored to the individual.</p><a href="#doctor" className="text-link">Meet your doctor <span>↗</span></a></div></div>
        <div className="values"><article><span>01 / LISTEN</span><h3>Understand first</h3><p>Your concerns, routine and goals are part of the conversation.</p></article><article><span>02 / PERSONALIZE</span><h3>Care that fits</h3><p>Treatment options are discussed based on individual assessment.</p></article><article><span>03 / GUIDE</span><h3>Clarity at every step</h3><p>Understand the process, aftercare and realistic expectations.</p></article></div>
      </section>

      <section className="treatments section" id="treatments">
        <div className="section-kicker">EXPLORE OUR SERVICES <span>—</span> 02</div>
        <div className="section-heading"><div><h2>Skin care, thoughtfully <i>curated.</i></h2><p>Explore sample services and indicative demo pricing.</p></div><span className="price-note">*Prices require clinic confirmation</span></div>
        <div className="treatment-grid">{treatments.map((t,i)=><article className="treatment-card" key={t.name}>
          <div className="treatment-img"><img
  src={[
    "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=80"
  ][i]}
  alt={t.name}
  onError={(e) => {
    e.currentTarget.style.visibility = "hidden";
  }}
/><span className="service-index">0{i+1}</span></div>
          <div className="treatment-info"><span className="category">{t.category}</span><h3>{t.name}</h3><p>{t.description}</p><div className="treatment-meta"><span><Clock3 size={14}/> {t.duration}</span><b>{money(t.price)}<small> onwards</small></b></div><button className="card-book" onClick={()=>openBooking(t)}>Enquire & book <ArrowUpRight size={16}/></button></div>
        </article>)}</div>
        <p className="clinical-note">Treatment suitability, final pricing and session recommendations are determined by the clinic after consultation. Procedures may not be appropriate for everyone.</p>
      </section>

      <section className="doctor section" id="doctor"><div className="doctor-photo"><img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=1000&q=85" alt="Representative medical consultation image"/><span>Representative image · Replace with verified doctor portrait</span></div><div className="doctor-copy"><div className="section-kicker">YOUR CLINICIAN <span>—</span> 03</div><h2>Meet<br/><i>Dr. Deepak Kumar</i></h2><div className="qualification">MBBS</div><p>Consultation-led care with time to discuss your skin concerns, understand options and make informed choices.</p><p className="small-disclaimer">Doctor profile and qualification details should be verified by the clinic before publication. No specialist credential is implied.</p><button className="btn btn-dark" onClick={()=>openBooking()}>Book consultation <ArrowUpRight size={16}/></button></div></section>

      <section className="journey section" id="journey"><div className="section-kicker">THE EXPERIENCE <span>—</span> 04</div><div className="section-heading"><h2>A considered approach<br/>to <i>your skin journey.</i></h2><p>Simple, clear and centered around you.</p></div><div className="journey-steps"><article><span>01</span><h3>Make an appointment</h3><p>Choose a service enquiry and a preferred date and time.</p></article><article><span>02</span><h3>Have a conversation</h3><p>Share your concerns and discuss suitable next steps with the clinician.</p></article><article><span>03</span><h3>Understand your plan</h3><p>Review options, expected care, pricing and aftercare guidance.</p></article><article><span>04</span><h3>Stay connected</h3><p>Ask about follow-up appointments and ongoing care when appropriate.</p></article></div></section>

      <section className="quote-section"><div className="quote-mark">“</div><h2>Skin care should feel<br/>like <i>care, not pressure.</i></h2><p>Clear information. Thoughtful choices. A personal approach.</p></section>

      <section className="faq section"><div className="section-kicker">GOOD TO KNOW <span>—</span> 05</div><div className="faq-grid"><h2>A few things<br/><i>you may wonder.</i></h2><div>{[['How do I book an appointment?','Choose Book a Visit, enter your preferred details and submit an enquiry. In this demo, it does not create a live clinic booking.'],['Are these treatment prices final?','No. These are illustrative portfolio prices and must be confirmed by the clinic before publishing.'],['Is every treatment suitable for everyone?','No. Suitability depends on individual assessment, medical history and clinician advice.'],['Can I contact the clinic directly?','Yes. Use the phone or WhatsApp enquiry link below to contact the clinic.']].map(([q,a])=><details key={q}><summary>{q}<ChevronDown size={18}/></summary><p>{a}</p></details>)}</div></div></section>

      <section className="contact section" id="contact"><div className="contact-panel"><div><div className="section-kicker light">LET'S START A CONVERSATION <span>—</span> 06</div><h2>Your skin deserves<br/><i>a thoughtful start.</i></h2><p>Reach out to enquire about consultations and services.</p><button className="btn btn-light" onClick={()=>openBooking()}>Request an appointment <ArrowUpRight size={16}/></button></div><div className="contact-details"><a href="tel:9389427705"><Phone size={17}/><span><small>CALL THE CLINIC</small>9389427705</span></a><a href="mailto:dev.adi.xo@gmail.com"><Mail size={17}/><span><small>EMAIL</small>dev.adi.xo@gmail.com</span></a><div><MapPin size={17}/><span><small>VISIT</small>Civil Lines, Near Police Line<br/>Jwala Nagar, Rampur, UP</span></div><a href={whatsapp} target="_blank" rel="noreferrer"><ArrowUpRight size={17}/><span><small>WHATSAPP ENQUIRY</small>Chat with the clinic</span></a></div></div></section>
    </main>
    <footer><a href="#home" className="brand"><span className="brand-mark">S<span>.</span></span><span><b>SKIN TREATMENT</b><small>DERMATOLOGY · AESTHETICS</small></span></a><span>© {new Date().getFullYear()} Skin Treatment · Rampur</span><span>Privacy · Terms · Cancellation policy</span></footer>
    <a className="whatsapp-float" href={whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp enquiry">WA</a>

    {bookingOpen&&<div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Appointment enquiry"><div className="booking-modal"><button className="modal-close" onClick={()=>setBookingOpen(false)} aria-label="Close"><X/></button>{sent?<div className="success"><div className="success-icon"><Check/></div><div className="section-kicker">DEMO ENQUIRY</div><h2>Thank you, {form.name}.</h2><p>{bookingCode ? 'Your appointment request has been received. Payment is pending manual verification.' : 'Your appointment enquiry has been previewed successfully.'}</p><div className="booking-summary"><b>{selected.name}</b><span>{form.date} · {form.time}</span><span>{bookingCode ? 'Booking reference: '+bookingCode : 'Illustrative total: '+money(selected.price)}</span><span>{bookingCode ? 'Advance due (UPI, verify manually): '+money(selected.price*.2) : '20% advance example: '+money(selected.price*.2)}</span></div><p className="small-disclaimer">{bookingCode ? 'Request saved as pending. This does not confirm your appointment or verify payment. Clinic staff must review it.' : 'No live appointment was created, payment was taken, or message sent. Configure VITE_BOOKING_ENDPOINT to enable server-side booking.'}</p><button className="btn btn-dark full" onClick={()=>setBookingOpen(false)}>Close</button></div>:<><div className="section-kicker">YOUR FIRST STEP</div><h2>Request an <i>appointment.</i></h2><p className="modal-sub">Share your preferred details. This is a demonstration booking form.</p><form onSubmit={submit}><label>Selected service<select value={selected.name} onChange={e=>setSelected(treatments.find(t=>t.name===e.target.value)||treatments[0])}>{treatments.map(t=><option key={t.name}>{t.name}</option>)}</select></label><div className="form-row"><label>Your name<input required minLength={2} value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Full name"/></label><label>Mobile number<input required pattern="[0-9+ ]{10,15}" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="Phone number"/></label></div><label>Email (optional)<input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label><div className="form-row"><label>Preferred date<input required type="date" min={new Date().toISOString().slice(0,10)} value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/></label><label>Preferred time<select value={form.time} onChange={e=>setForm({...form,time:e.target.value})}>{['10:00 AM','10:30 AM','11:00 AM','11:30 AM','12:00 PM','12:30 PM','2:00 PM','2:30 PM','3:00 PM','3:30 PM','4:00 PM','4:30 PM','5:00 PM'].map(t=><option key={t}>{t}</option>)}</select></label></div><label>Anything you'd like us to know? (optional)<textarea rows={2} value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Share a brief enquiry (avoid sensitive medical details)"/></label><div className="advance-box"><div><span>{selected.name}</span><b>{money(selected.price)}</b></div><div><span>Illustrative 20% advance</span><b>{money(selected.price*.2)}</b></div><small>Payment is not enabled in this prototype.</small></div>{submitError&&<p className="form-error" role="alert">{submitError}</p>}<button className="btn btn-dark full" type="submit" disabled={submitting}>{submitting?'Submitting securely…':(import.meta.env.VITE_BOOKING_ENDPOINT?'Send appointment request':'Preview booking request')} <ArrowUpRight size={16}/></button><p className="form-legal">By submitting, you agree to be contacted regarding this enquiry. Demo only; no data is transmitted.</p></form></>}</div></div>}
  </div>
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>)