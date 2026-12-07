import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import tsfLogo from '../../Elegant TSF Story Frames Badge.png'

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className={`logo ${light ? 'logo-light' : ''}`} aria-label="TSF — The Story Frames, home">
      <img className="logo-image" src={tsfLogo} alt="TSF monogram" />
      <span className="logo-text" aria-hidden="true">
        <strong><span>The</span> Story</strong>
        <span className="logo-subtitle"><i />Frames<i /></span>
      </span>
    </Link>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const links = [['Home','/'],['About','/about'],['Services','/services'],['Portfolio','/portfolio'],['Films','/films'],['Contact','/contact']]
  return <header className="navbar"><Logo /><nav className={open ? 'nav-links open' : 'nav-links'}>{links.map(([label, to]) => <NavLink key={to} to={to} onClick={() => setOpen(false)}>{label}</NavLink>)}</nav><Link className="book-now" to="/contact">Book us now</Link><button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button></header>
}
