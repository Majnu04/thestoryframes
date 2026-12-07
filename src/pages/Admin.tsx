import { useState } from 'react'
import { Images, CalendarDays, MessageSquare, Settings, Video, UserRound } from 'lucide-react'

export default function Admin() {
  const [logged, setLogged] = useState(false)
  const [tab, setTab] = useState('Enquiries')

  if (!logged) return (
    <main className="admin-login">
      <form onSubmit={e => { e.preventDefault(); setLogged(true) }}>
        <span className="admin-monogram">TSF</span>
        <h1>Studio access</h1>
        <label>Email<input type="email" required defaultValue="studio@thestoryframes.com" /></label>
        <label>Password<input type="password" required defaultValue="tsfadmin" /></label>
        <button className="orange-btn">Enter dashboard</button>
      </form>
    </main>
  )

  const tabs = [
    ['Enquiries', MessageSquare], ['Bookings', CalendarDays], ['Portfolio', Images],
    ['Videos', Video], ['Testimonials', UserRound], ['Settings', Settings]
  ] as const

  return (
    <main className="admin">
      <aside>
        <h2>TSF</h2>
        {tabs.map(([name, Icon]) => (
          <button key={name} onClick={() => setTab(name)} className={tab === name ? 'active' : ''}>
            <Icon size={18} />{name}
          </button>
        ))}
        <button onClick={() => setLogged(false)}>Sign out</button>
      </aside>
      <section>
        <header><div><small>TSF Studio</small><h1>{tab}</h1></div></header>
        <div className="admin-empty">
          <h2>{tab} management</h2>
          <p>This interface is ready to connect to MongoDB Atlas through the Express API.</p>
          <button className="orange-btn">Add new</button>
        </div>
      </section>
    </main>
  )
}
