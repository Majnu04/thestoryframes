import { useState } from 'react'
import MasonryGallery from '../components/gallery/MasonryGallery'
import { gallery } from '../data/siteData'

export default function Portfolio(){const [filter,setFilter]=useState('All');const categories=['All','Weddings','Pre Wedding','Destination','Baby','Portraits','Events'];const items=filter==='All'?gallery:gallery.filter(i=>i.category===filter);return <><section className="page-hero"><p className="section-kicker">Portfolio</p><h1>Stories we have<br/><em>been privileged to frame.</em></h1></section><section className="portfolio-section"><div className="filters">{categories.map(category=><button className={filter===category?'active':''} key={category} onClick={()=>setFilter(category)}>{category}</button>)}</div><MasonryGallery items={items}/></section></>}
