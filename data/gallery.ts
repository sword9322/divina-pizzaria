export interface GalleryImage {
  id: string
  src: string
  alt: string
  category: 'pizzas' | 'pastas' | 'sobremesas' | 'entradas' | 'ambiente' | 'bebidas' | 'saladas' | 'calzones'
  featured?: boolean
}

export const galleryImages: GalleryImage[] = [
  // Entradas
  {
    id: 'bruschetta',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-vvnvoKJ2M6ZSko02u1t1a5H7kZI6IW.png',
    alt: 'Bruschetta',
    category: 'entradas',
    featured: true
  },
  {
    id: 'pane-aglio',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-VufW4M8k7zbvlrHkKMUMDQpqwkBfWe.png',
    alt: "Pane All'Aglio",
    category: 'entradas',
    featured: true
  },
  // Pizzas
  {
    id: 'pizza-divina',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-80La0j6euDkbXhdfLK3IkfUwjN72QT.png',
    alt: 'Pizza Divina',
    category: 'pizzas',
    featured: true
  },
  // Massas
  {
    id: 'spaghetti-marinara',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-5Qq2uyoYLJmTH0DuBx9Cn4DJfQfhuB.png',
    alt: 'Spaghetti Marinara',
    category: 'pastas',
    featured: true
  },
  {
    id: 'lasagne-bolonhesa',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-WP8g3ZNnnk7S2zMCoRe8Bem1eSo6nI.png',
    alt: 'Lasagne Bolonhesa',
    category: 'pastas',
    featured: true
  },
  // Saladas
  {
    id: 'insalata-vercelli',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-lu2gMF0SGJbVx4zYUSN8AywMAVsWTY.png',
    alt: 'Insalata Vercelli',
    category: 'saladas',
    featured: true
  },
  {
    id: 'insalata-salmone',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-kGz5Dq1TmzjGTn14XSoTNLxwAT2whU.png',
    alt: 'Insalata Salmone',
    category: 'saladas',
    featured: true
  },
  // Calzones
  {
    id: 'calzone-bacon-uovo',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-zqBseTTTVtcpQkJTZorLFfqIHzRf4T.png',
    alt: 'Calzone di Bacon e Uovo',
    category: 'calzones',
    featured: true
  },
  // Sobremesas
  {
    id: 'tiramisu',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-7o0dWEkX3TIaXAf5nMmJxPlSJF1l5Q.png',
    alt: 'Tiramisù',
    category: 'sobremesas',
    featured: true
  },
  {
    id: 'pannacotta',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-95LWaez3AzUzy4VUYjboZCJLV08GCL.png',
    alt: 'Pannacotta con Frutti di Bosco',
    category: 'sobremesas',
    featured: true
  }
]
