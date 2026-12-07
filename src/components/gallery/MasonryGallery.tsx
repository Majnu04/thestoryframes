import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import type { GalleryItem } from '../../types'

export default function MasonryGallery({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState<number | null>(null)
  const move = (step: number) => setActive(current => current === null ? null : (current + step + items.length) % items.length)
  return <><div className="masonry">{items.map((item, index) => <motion.button key={item.id} className={`masonry-item ${item.height || ''}`} onClick={() => setActive(index)} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}><img src={item.src} alt={item.title} loading="lazy" /><span><small>{item.category}</small>{item.title}</span></motion.button>)}</div><AnimatePresence>{active !== null && <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)}><button className="lightbox-close" aria-label="Close" onClick={() => setActive(null)}><X /></button><button className="lightbox-nav prev" aria-label="Previous" onClick={e => { e.stopPropagation(); move(-1) }}><ChevronLeft /></button><motion.img key={items[active].id} initial={{ scale: .94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} src={items[active].src} alt={items[active].title} onClick={e => e.stopPropagation()} /><button className="lightbox-nav next" aria-label="Next" onClick={e => { e.stopPropagation(); move(1) }}><ChevronRight /></button></motion.div>}</AnimatePresence></>
}
