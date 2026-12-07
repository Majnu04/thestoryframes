import type { GalleryItem, ServiceItem } from '../types'

export const services: ServiceItem[] = [
  { title: 'Wedding Photography', slug: 'wedding-photography', image: 'https://images.pexels.com/photos/265856/pexels-photo-265856.jpeg?auto=compress&cs=tinysrgb&w=1200', description: 'Every sacred vow and Telugu or Andhra celebration preserved with editorial artistry.' },
  { title: 'Pre & Post Wedding', slug: 'pre-post-wedding', image: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=1200', description: 'Intimate pre-wedding stories across Andhra Pradesh and Telangana, before and after the day.' },
  { title: 'Destination Weddings', slug: 'destination-weddings', image: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=1200', description: 'Seamless cinematic coverage for celebrations across India and beyond.' },
  { title: 'Baby Photography', slug: 'baby-photography', image: 'https://images.unsplash.com/photo-1544126592-8079ddc22c3a?auto=format&fit=crop&w=1200&q=85', description: 'Tiny gestures and fleeting expressions, frozen forever.' },
  { title: 'Fashion & Portraits', slug: 'fashion-portraits', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=85', description: 'Confident portraits shaped by light, mood and personality.' },
  { title: 'Event Photography', slug: 'event-photography', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85', description: 'Honest, energetic coverage of the moments that bring people together.' },
]

export const gallery: GalleryItem[] = [
  { id: 1, title: 'Sacred golden vows', category: 'Weddings', height: 'tall', src: 'https://images.pexels.com/photos/265856/pexels-photo-265856.jpeg?auto=compress&cs=tinysrgb&w=1200' },
  { id: 2, title: 'Romance in Telangana', category: 'Pre Wedding', height: 'normal', src: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=1200' },
  { id: 3, title: 'Little wonder', category: 'Baby', height: 'tall', src: 'https://images.unsplash.com/photo-1544126592-8079ddc22c3a?auto=format&fit=crop&w=1200&q=88' },
  { id: 4, title: 'Editorial grace', category: 'Portraits', height: 'wide', src: 'https://images.pexels.com/photos/2959192/pexels-photo-2959192.jpeg?auto=compress&cs=tinysrgb&w=1200' },
  { id: 5, title: 'The celebration', category: 'Events', height: 'normal', src: 'https://images.pexels.com/photos/169198/pexels-photo-169198.jpeg?auto=compress&cs=tinysrgb&w=1200' },
  { id: 6, title: 'A Telugu promise', category: 'Weddings', height: 'tall', src: 'https://images.pexels.com/photos/3014856/pexels-photo-3014856.jpeg?auto=compress&cs=tinysrgb&w=1200' },
  { id: 7, title: 'Andhra destination story', category: 'Destination', height: 'normal', src: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=1200' },
  { id: 8, title: 'A forever memory', category: 'Weddings', height: 'wide', src: 'https://images.pexels.com/photos/2253879/pexels-photo-2253879.jpeg?auto=compress&cs=tinysrgb&w=1200' },
  { id: 9, title: 'Modern muse', category: 'Portraits', height: 'tall', src: 'https://images.pexels.com/photos/1139743/pexels-photo-1139743.jpeg?auto=compress&cs=tinysrgb&w=1200' },
  { id: 10, title: 'The first dance', category: 'Weddings', height: 'normal', src: 'https://images.pexels.com/photos/1244627/pexels-photo-1244627.jpeg?auto=compress&cs=tinysrgb&w=1200' },
]

export const films = [
  { title: 'A Love Written in Light', image: 'https://images.pexels.com/photos/265856/pexels-photo-265856.jpeg?auto=compress&cs=tinysrgb&w=1400', video: 'https://www.youtube.com/embed/ysz5S6PUM-U' },
  { title: 'Into the Forever', image: 'https://images.pexels.com/photos/3014856/pexels-photo-3014856.jpeg?auto=compress&cs=tinysrgb&w=1400', video: 'https://www.youtube.com/embed/aqz-KE-bpKQ' },
  { title: 'The Beginning of Us', image: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=1400', video: 'https://www.youtube.com/embed/ScMzIvxBSi4' },
]
