import { useState, type FormEvent } from 'react'
import { submitBooking } from '../../services/api'

export default function BookingForm() {
  const [status, setStatus] = useState<'idle'|'loading'|'success'|'error'>('idle')
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setStatus('loading')
    const data = new FormData(e.currentTarget)
    try { await submitBooking({ name: String(data.get('name')), email: String(data.get('email')), phone: String(data.get('phone')), service: String(data.get('service')), date: String(data.get('date')), message: String(data.get('message')) }); setStatus('success'); e.currentTarget.reset() } catch { setStatus('error') }
  }
  return <form className="booking-form" onSubmit={handleSubmit}><div className="form-grid"><label>Name<input name="name" required placeholder="Your name" /></label><label>Email<input name="email" type="email" required placeholder="you@example.com" /></label><label>Phone<input name="phone" required placeholder="+91" /></label><label>Service<select name="service"><option>Wedding Photography</option><option>Pre & Post Wedding</option><option>Destination Wedding</option><option>Baby Photography</option><option>Fashion & Portraits</option><option>Event Photography</option></select></label><label>Date<input name="date" type="date" /></label></div><label>Tell us about your story<textarea name="message" required placeholder="Venue, date, atmosphere, and anything you imagine..." /></label><button className="orange-btn" disabled={status === 'loading'}>{status === 'loading' ? 'Sending...' : 'Send enquiry'}</button>{status === 'success' && <p className="form-success">Thank you — we'll be in touch shortly.</p>}{status === 'error' && <p className="form-error">Please try again or reach us on WhatsApp.</p>}</form>
}
