export interface GalleryItem { id: number; title: string; category: string; src: string; height?: 'tall' | 'wide' | 'normal' }
export interface ServiceItem { title: string; slug: string; image: string; description: string }
export interface BookingPayload { name: string; email: string; phone: string; service: string; date: string; message: string }
