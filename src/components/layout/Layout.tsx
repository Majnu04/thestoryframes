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
      <footer>
        <div className="footer-brand">
          <img className="footer-logo" src={tsfLogo} alt="TSF — The Story Frames" />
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
          <a href="tel:+919000000000">+91 90000 00000</a>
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
          <a href="https://wa.me/919000000000" aria-label="WhatsApp">
            <MessageCircle />
          </a>
        </div>
        <div className="copyright">
          © 2026 TSF — The Story Frames. All rights reserved.
        </div>
      </footer>
    </>
  )
}
