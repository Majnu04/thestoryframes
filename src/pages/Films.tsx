import { useState } from 'react'
import { Play, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { films } from '../data/siteData'

export default function Films(){const [video,setVideo]=useState<string|null>(null);return <><section className="page-hero"><p className="section-kicker">Cinematic films</p><h1>Where moments move.</h1></section><section className="all-films">{films.map((film,i)=><motion.article key={film.title} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}}><button onClick={()=>setVideo(film.video)}><img src={film.image} alt={film.title} loading="lazy"/><span><Play fill="currentColor"/></span></button><small>Film 0{i+1}</small><h2>{film.title}</h2></motion.article>)}</section><AnimatePresence>{video&&<motion.div className="video-modal" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><button aria-label="Close video" onClick={()=>setVideo(null)}><X/></button><iframe src={video} title="TSF film" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen/></motion.div>}</AnimatePresence></>}
