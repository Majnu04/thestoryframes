import { MessageCircle } from 'lucide-react'
import BookingForm from '../components/forms/BookingForm'

export default function Contact() {
  return (
    <>
      <section className="contact-hero">
        <div>
          <p className="section-kicker">Get in touch</p>
          <h1>Let's create<br/><em>something honest.</em></h1>
        </div>
        <div className="contact-aside">
          <p>Tell us where you are, when you are celebrating, and how you imagine the day feeling.</p>
          <a href="https://wa.me/917036632163?text=Hi%20TSF%2C%20I%20would%20like%20to%20make%20an%20enquiry" target="_blank" rel="noreferrer">
            <MessageCircle/> Quick WhatsApp chat
          </a>
        </div>
      </section>
      <section className="contact-content">
        <BookingForm />
        <aside>
          <h3>Studio</h3>
          <p>Andhra Pradesh & Telangana<br/>Available across India & worldwide</p>
          <h3>Contact</h3>
          <p>
            <a href="tel:+917036632163">+91 70366 32163</a><br/>
            <a href="tel:+917893804498">+91 78938 04498</a><br/>
            <a href="mailto:hello@thestoryframes.com">hello@thestoryframes.com</a>
          </p>
        </aside>
      </section>
    </>
  )
}
