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
        <MessageCircle size={27} />
        <span>WhatsApp</span>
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
