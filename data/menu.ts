export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  priceFamily?: number
  category: string
  image?: string
  tags?: ('vegetariano' | 'picante' | 'sem-gluten' | 'sem-lactose' | 'especialidade')[]
  featured?: boolean
}

export interface MenuCategory {
  id: string
  name: string
  description?: string
  icon?: string
}

export const menuCategories: MenuCategory[] = [
  { id: 'pizzas', name: 'Pizzas', description: 'Disponíveis em 30cm e 40cm' },
  { id: 'pastas', name: 'Massas', description: 'Massas frescas ao estilo italiano' },
  { id: 'entradas', name: 'Entradas', description: 'Para começar bem a refeição' },
  { id: 'saladas', name: 'Saladas', description: 'Frescas e saborosas' },
  { id: 'risottos', name: 'Risottos', description: 'Cremosos e reconfortantes' },
  { id: 'calzones', name: 'Calzones', description: 'Pizza dobrada recheada' },
  { id: 'carnes', name: 'Carnes', description: 'Grelhados e especialidades' },
  { id: 'sobremesas', name: 'Sobremesas', description: 'O final perfeito' },
  { id: 'bebidas', name: 'Bebidas', description: 'Para acompanhar' }
]

export const menuItems: MenuItem[] = [
  // Pizzas
  {
    id: 'margherita',
    name: 'Margherita',
    description: 'Molho de tomate e queijo mozzarella',
    price: 9.30,
    priceFamily: 17.20,
    category: 'pizzas',
    tags: ['vegetariano']
  },
  {
    id: 'pizza-divina',
    name: 'Pizza Divina',
    description: 'Molho de tomate, mozzarella, presunto, bacon, pimento, cogumelos e ovo',
    price: 12.50,
    priceFamily: 22.50,
    category: 'pizzas',
    tags: ['especialidade'],
    featured: true,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-80La0j6euDkbXhdfLK3IkfUwjN72QT.png'
  },
  {
    id: 'pizza-siciliana',
    name: 'Pizza Siciliana',
    description: 'Molho de tomate, mozzarella, anchovas, alcaparras e azeitonas',
    price: 11.80,
    priceFamily: 21.00,
    category: 'pizzas'
  },
  {
    id: 'pizza-vegetariana',
    name: 'Pizza Vegetariana',
    description: 'Molho de tomate, mozzarella, legumes grelhados da época',
    price: 10.90,
    priceFamily: 19.80,
    category: 'pizzas',
    tags: ['vegetariano']
  },
  {
    id: 'pizza-palermo',
    name: 'Pizza Palermo',
    description: 'Molho de tomate, mozzarella, presunto, bacon, ovo e azeitonas',
    price: 12.00,
    priceFamily: 21.50,
    category: 'pizzas',
    featured: true
  },
  // Massas
  {
    id: 'spaghetti-carbonara',
    name: 'Spaghetti Carbonara',
    description: 'Spaghetti com molho de natas, bacon, gema de ovo e queijo parmesão',
    price: 11.50,
    category: 'pastas',
    featured: true,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-JvM3BilUbsVmi4yCj2RbR2P8VY8iGo.png'
  },
  {
    id: 'spaghetti-marinara',
    name: 'Spaghetti Marinara',
    description: 'Spaghetti com camarão envolto em bacon e molho de tomate',
    price: 14.50,
    category: 'pastas',
    featured: true,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-5Qq2uyoYLJmTH0DuBx9Cn4DJfQfhuB.png'
  },
  {
    id: 'linguini-gamberi',
    name: 'Linguini Gamberi',
    description: 'Linguini com camarões salteados em azeite, alho e ervas',
    price: 15.90,
    category: 'pastas',
    featured: true,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-dRCLVwODGfNYHIxcYWEXqlFuvsGqvP.png'
  },
  {
    id: 'linguini-funghi',
    name: 'Linguini Funghi',
    description: 'Linguini com cogumelos salteados, espinafres e molho de natas',
    price: 11.90,
    category: 'pastas',
    tags: ['vegetariano'],
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-NgE5RmfKhokEQ4RX1vt4O7GAAg3gsb.png'
  },
  {
    id: 'lasagne-bolonhesa',
    name: 'Lasagne Bolonhesa',
    description: 'Lasanha tradicional com molho bolonhesa e bechamel',
    price: 12.50,
    category: 'pastas',
    featured: true,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-WP8g3ZNnnk7S2zMCoRe8Bem1eSo6nI.png'
  },
  {
    id: 'lasagne-vegetariana',
    name: 'Lasagne Vegetariana',
    description: 'Lasanha com legumes grelhados, espinafres e molho bechamel',
    price: 11.90,
    category: 'pastas',
    tags: ['vegetariano']
  },
  {
    id: 'ravioli-vitello',
    name: 'Ravioli con Vitello e Verdure',
    description: 'Ravioli recheado com vitela e legumes em molho de manteiga e sálvia',
    price: 13.90,
    category: 'pastas',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-omZHAH5NNaPHCMmL1iIb5cEr7cnpN3.png'
  },
  // Entradas
  {
    id: 'bruschetta',
    name: 'Bruschetta',
    description: 'Pão torrado com tomate, manjericão, alho e azeite',
    price: 6.50,
    category: 'entradas',
    tags: ['vegetariano'],
    featured: true,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-vvnvoKJ2M6ZSko02u1t1a5H7kZI6IW.png'
  },
  {
    id: 'pane-aglio',
    name: "Pane All'Aglio",
    description: 'Pão de alho tradicional com ervas aromáticas',
    price: 4.90,
    category: 'entradas',
    tags: ['vegetariano'],
    featured: true,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-VufW4M8k7zbvlrHkKMUMDQpqwkBfWe.png'
  },
  // Saladas
  {
    id: 'insalata-vercelli',
    name: 'Insalata Vercelli',
    description: 'Alface, tomate, ovo, camarão, ananás e delícias do mar',
    price: 10.90,
    category: 'saladas',
    featured: true,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-lu2gMF0SGJbVx4zYUSN8AywMAVsWTY.png'
  },
  {
    id: 'insalata-salmone',
    name: 'Insalata Salmone',
    description: 'Mix de folhas, salmão fumado, penne, queijo feta, rúcula e vinagrete',
    price: 12.50,
    category: 'saladas',
    featured: true,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-kGz5Dq1TmzjGTn14XSoTNLxwAT2whU.png'
  },
  {
    id: 'insalata-verona',
    name: 'Insalata Verona',
    description: 'Frango grelhado, maçã, milho, ananás, amêndoas laminadas e mix de folhas',
    price: 11.90,
    category: 'saladas',
    featured: true,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-q6o0P0ozgVhJVk69iFRL3lsnz2eOE2.png'
  },
  // Calzones
  {
    id: 'calzone-bacon-uovo',
    name: 'Calzone di Bacon e Uovo',
    description: 'Massa de pizza recheada com bacon, ovo, mozzarella e molho de tomate',
    price: 11.90,
    category: 'calzones',
    featured: true,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-zqBseTTTVtcpQkJTZorLFfqIHzRf4T.png'
  },
  // Carnes
  {
    id: 'pollo-milanese',
    name: 'Pollo Milanese',
    description: 'Escalope de frango panado servido com esparguete napolitano',
    price: 12.90,
    category: 'carnes'
  },
  {
    id: 'bistecca-pollo',
    name: 'Bistecca di Pollo',
    description: 'Peito de frango grelhado com legumes da época',
    price: 11.90,
    category: 'carnes'
  },
  // Sobremesas
  {
    id: 'tiramisu',
    name: 'Tiramisù',
    description: 'O clássico italiano com mascarpone, café e cacau',
    price: 5.50,
    category: 'sobremesas',
    featured: true,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-7o0dWEkX3TIaXAf5nMmJxPlSJF1l5Q.png'
  },
  {
    id: 'pannacotta',
    name: 'Pannacotta con Frutti di Bosco',
    description: 'Creme italiano com calda de frutos vermelhos',
    price: 5.00,
    category: 'sobremesas',
    featured: true,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-95LWaez3AzUzy4VUYjboZCJLV08GCL.png'
  },
  {
    id: 'mousse-lima',
    name: 'Mousse de Lima',
    description: 'Mousse leve e refrescante de lima',
    price: 4.50,
    category: 'sobremesas'
  },
  {
    id: 'tarte-maca',
    name: 'Tarte de Maçã',
    description: 'Tarte de maçã caseira servida com gelado de baunilha',
    price: 5.50,
    category: 'sobremesas'
  },
  // Bebidas
  {
    id: 'sangria-frutos',
    name: 'Sangria de Frutos Vermelhos',
    description: 'Sangria caseira com frutos vermelhos frescos (jarro)',
    price: 12.00,
    category: 'bebidas',
    featured: true
  }
]

export const allergenInfo = {
  title: 'Informação sobre Alergénios',
  description: 'Dispomos de informação detalhada sobre a existência das seguintes substâncias nos nossos produtos:',
  allergens: [
    'Glúten',
    'Crustáceos',
    'Ovos',
    'Peixe',
    'Amendoim',
    'Soja',
    'Leite',
    'Frutas de casca rija',
    'Aipo',
    'Mostarda',
    'Sésamo',
    'Dióxido de enxofre e sulfitos',
    'Tremoços',
    'Moluscos'
  ],
  note: 'Solicite informação detalhada ao nosso staff.'
}
