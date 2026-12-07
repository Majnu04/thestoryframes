import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Portfolio from './pages/Portfolio'
import Films from './pages/Films'
import Contact from './pages/Contact'
import Admin from './pages/Admin'

export default function App() {
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/admin')
  if (isAdmin) return <Admin />
  return <Layout><AnimatePresence mode="wait"><motion.div key={location.pathname} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.35}}><Routes location={location}><Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/services" element={<Services />} /><Route path="/services/:slug" element={<Services />} /><Route path="/wedding-photography" element={<Services />} /><Route path="/pre-post-wedding" element={<Services />} /><Route path="/destination-weddings" element={<Services />} /><Route path="/baby-photography" element={<Services />} /><Route path="/fashion-portraits" element={<Services />} /><Route path="/event-photography" element={<Services />} /><Route path="/portfolio" element={<Portfolio />} /><Route path="/films" element={<Films />} /><Route path="/contact" element={<Contact />} /><Route path="*" element={<Home />} /></Routes></motion.div></AnimatePresence></Layout>
}
