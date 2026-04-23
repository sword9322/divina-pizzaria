export interface Location {
  id: string
  name: string
  city: string
  address: string
  postalCode: string
  phones: string[]
  hours: {
    days: string
    lunch: string
    dinner: string
  }
  menuUrl: string
  mapsUrl: string
  image: string
  coordinates: {
    lat: number
    lng: number
  }
}

export const locations: Location[] = [
  {
    id: 'odivelas',
    name: 'Divina Pizza Odivelas',
    city: 'Odivelas',
    address: 'Av. Magalhães Coutinho 15 2',
    postalCode: '2675-374 Odivelas',
    phones: ['219 318 372', '920 093 091'],
    hours: {
      days: 'Terça a Domingo',
      lunch: '12h00 - 15h00',
      dinner: '19h00 - 23h00'
    },
    menuUrl: 'https://divinapizza.rest/',
    mapsUrl: 'https://maps.google.com/?q=Av.+Magalhães+Coutinho+15,+Odivelas',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-MJfvvMbCFdeAGXPQiThvtJvbR71n57.png',
    coordinates: {
      lat: 38.7933,
      lng: -9.1853
    }
  },
  {
    id: 'loures',
    name: 'Divina Pizza Loures',
    city: 'Loures',
    address: 'Av. Diogo Cão 24 1',
    postalCode: '2670-457 Loures',
    phones: ['219 823 410', '920 469 549'],
    hours: {
      days: 'Terça a Domingo',
      lunch: '12h00 - 15h00',
      dinner: '19h00 - 23h00'
    },
    menuUrl: 'https://divinapizza.eu/',
    mapsUrl: 'https://maps.google.com/?q=Av.+Diogo+Cão+24,+Loures',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xHCzMnHeMH8zS830mjS6N73T1lnkNp.png',
    coordinates: {
      lat: 38.8308,
      lng: -9.1694
    }
  },
  {
    id: 'oeiras',
    name: 'Divina Pizza Oeiras',
    city: 'Oeiras',
    address: 'R. António Variações 2 A',
    postalCode: '2740-315 Porto Salvo',
    phones: ['214 216 013'],
    hours: {
      days: 'Terça a Domingo',
      lunch: '12h00 - 15h00',
      dinner: '19h00 - 23h00'
    },
    menuUrl: 'https://divinapizza.rest/',
    mapsUrl: 'https://maps.google.com/?q=R.+António+Variações+2+A,+Porto+Salvo',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-i4cHIZxJz7oG3b9lzEbMB7qWJncmmx.png',
    coordinates: {
      lat: 38.7267,
      lng: -9.3108
    }
  }
]
