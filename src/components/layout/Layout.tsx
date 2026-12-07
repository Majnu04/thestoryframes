import type { ReactNode } from 'react'
import Navbar from '../navigation/Navbar'
import { Instagram, Facebook, Youtube, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import tsfLogo from '../../Elegant TSF Story Frames Badge.png'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <a
        className="floating-whatsapp"
        href="https://wa.me/917036632163?text=Hello%20Welcome%20to%20The%20Story%20Frames"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with The Story Frames on WhatsApp"
      >
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16.04 3C8.86 3 3.02 8.84 3.02 16.02c0 2.29.6 4.53 1.74 6.5L3 29l6.64-1.74a13 13 0 0 0 6.4 1.66h.01C23.23 28.92 29 23.08 29 15.9 29 8.72 23.22 3 16.04 3Zm7.63 18.37c-.33.93-1.93 1.78-2.68 1.89-.69.1-1.58.14-2.55-.16-.59-.18-1.35-.44-2.32-.86-4.08-1.76-6.74-5.86-6.94-6.13-.2-.27-1.66-2.21-1.66-4.21 0-2 .99-2.99 1.38-3.4.33-.35.72-.44.96-.44h.69c.22.01.52-.08.81.62.29.7 1 2.43 1.09 2.61.1.18.16.39.03.63-.13.24-.19.39-.38.6-.19.21-.4.47-.57.63-.19.19-.39.39-.17.76.22.37.97 1.61 2.09 2.61 1.44 1.28 2.65 1.68 3.02 1.87.37.19.59.16.81-.1.22-.27.93-1.09 1.18-1.46.25-.37.5-.31.84-.19.34.12 2.17 1.02 2.54 1.21.37.19.62.28.71.44.09.16.09.93-.24 1.87Z" fill="currentColor" />
        </svg>
      </a>
      <footer>
        <div className="footer-brand">
          <div className="footer-logo-lockup">
            <img className="footer-logo" src={tsfLogo} alt="TSF monogram" />
            <span className="footer-logo-text">
              <strong>TSF</strong>
              <span>The Story Frames</span>
            </span>
          </div>
          <p>
            Moments captured.
            <br />
            Stories preserved.
          </p>
        </div>
        <div>
          <h4>Explore</h4>
          <Link to="/about">Our story</Link>
          <Link to="/services">Services</Link>
          <Link to="/portfolio">Portfolio</Link>
          <Link to="/films">Films</Link>
        </div>
        <div>
          <h4>Connect</h4>
          <p>Andhra Pradesh & Telangana</p>
          <a href="tel:+917036632163">+91 70366 32163</a>
          <a href="tel:+917893804498">+91 78938 04498</a>
          <a href="mailto:hello@thestoryframes.com">hello@thestoryframes.com</a>
        </div>
        <div className="footer-social">
          <a href="#" aria-label="Instagram">
            <Instagram />
          </a>
          <a href="#" aria-label="Facebook">
            <Facebook />
          </a>
          <a href="#" aria-label="YouTube">
            <Youtube />
          </a>
          <a href="https://wa.me/917036632163" aria-label="WhatsApp">
            <MessageCircle />
          </a>
        </div>
        <div className="copyright">
          © 2026 TSF — The Story Frames. All rights reserved.{' '}
          <span>
            Designed by{' '}
            <a
              href="https://elitedigitalsolutions.co.in/"
              target="_blank"
              rel="noreferrer"
            >
              Elite Digital Solutions
            </a>
          </span>
        </div>
      </footer>
    </>
  )
}
