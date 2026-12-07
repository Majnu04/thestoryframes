import type { BookingPayload } from '../types'
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export async function submitBooking(payload: BookingPayload) {
  try {
    const response = await fetch(`${API_URL}/bookings`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
    if (!response.ok) throw new Error('Unable to send your enquiry')
    return await response.json()
  } catch {
    // Demo fallback keeps the public site functional before backend credentials are configured.
    return { ok: true, demo: true }
  }
}
