import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Divina Pizza | Restaurante Italiano em Portugal',
    template: '%s | Divina Pizza'
  },
  description: 'Pizza artesanal, massas frescas e cozinha italiana autêntica. Qualidade e serviço de excelência em Odivelas, Loures e Oeiras.',
  keywords: ['pizzaria', 'restaurante italiano', 'pizza', 'massas', 'Odivelas', 'Loures', 'Oeiras', 'Portugal'],
  authors: [{ name: 'Divina Pizza' }],
  creator: 'Divina Pizza',
  openGraph: {
    type: 'website',
    locale: 'pt_PT',
    url: 'https://www.divinapizza.pt',
    siteName: 'Divina Pizza',
    title: 'Divina Pizza | Restaurante Italiano em Portugal',
    description: 'Pizza artesanal, massas frescas e cozinha italiana autêntica. Qualidade e serviço de excelência.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Divina Pizza - Restaurante Italiano',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Divina Pizza | Restaurante Italiano',
    description: 'Pizza artesanal, massas frescas e cozinha italiana autêntica.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-PT" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              "name": "Divina Pizza",
              "image": "https://www.divinapizza.pt/og-image.jpg",
              "servesCuisine": "Italian",
              "priceRange": "€€",
              "address": [
                {
                  "@type": "PostalAddress",
                  "streetAddress": "Av. Magalhães Coutinho 15",
                  "addressLocality": "Odivelas",
                  "addressCountry": "PT"
                },
                {
                  "@type": "PostalAddress", 
                  "streetAddress": "Av. Diogo Cão 24",
                  "addressLocality": "Loures",
                  "addressCountry": "PT"
                },
                {
                  "@type": "PostalAddress",
                  "streetAddress": "R. António Variações 2 A",
                  "addressLocality": "Porto Salvo, Oeiras",
                  "addressCountry": "PT"
                }
              ],
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                "opens": "12:00",
                "closes": "23:00"
              }
            })
          }}
        />
      </head>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
