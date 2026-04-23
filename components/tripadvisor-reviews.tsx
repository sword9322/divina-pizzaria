'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import Link from 'next/link'

const reviews = [
  {
    id: 1,
    name: 'João M.',
    rating: 5,
    date: 'Março 2026',
    comment: 'Excelente pizza! A massa é fina e estaladiça, os ingredientes são frescos e o atendimento é impecável. O ambiente é acolhedor e familiar. Recomendo vivamente a Pizza Divina, a especialidade da casa.',
    avatar: 'JM'
  },
  {
    id: 2,
    name: 'Maria S.',
    rating: 5,
    date: 'Fevereiro 2026',
    comment: 'Fomos jantar em família e adorámos! A lasanha bolonhesa estava divinal, assim como a carbonara. Os preços são justos para a qualidade oferecida. Voltaremos com certeza!',
    avatar: 'MS'
  },
  {
    id: 3,
    name: 'António P.',
    rating: 5,
    date: 'Janeiro 2026',
    comment: 'Uma das melhores pizzarias da zona de Lisboa. O calzone de bacon e ovo é simplesmente espetacular. Pessoal muito simpático e prestável. Ambiente italiano autêntico.',
    avatar: 'AP'
  }
]

const TRIPADVISOR_URL = 'https://www.tripadvisor.pt/Restaurant_Review-g3135840-d5003103-Reviews-Restaurante_Divina_Pizza-Odivelas_Lisbon_District_Central_Portugal.html'

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-4 w-4 ${
            star <= rating
              ? 'fill-[#00aa6c] text-[#00aa6c]'
              : 'fill-muted text-muted'
          }`}
        />
      ))}
    </div>
  )
}

export function TripadvisorReviews() {
  return (
    <section className="relative overflow-hidden bg-background py-24 lg:py-32">
      {/* Decorative elements */}
      <div className="pointer-events-none absolute left-0 top-0 h-px w-full bg-border" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-border" />
      
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="font-serif text-sm uppercase tracking-[0.2em] text-primary/60">
            O que dizem os nossos clientes
          </span>
          
          <h2 className="mt-4 font-serif text-3xl font-light tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            <span className="text-balance">Avaliações dos Nossos</span>
            <br />
            <span className="italic text-primary">Clientes</span>
          </h2>
          
          <p className="mt-6 text-base leading-relaxed text-muted-foreground lg:text-lg">
            Mais de 200 avaliações no TripAdvisor comprovam a qualidade
            da nossa cozinha italiana tradicional
          </p>
        </motion.div>

        {/* Reviews Grid */}
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative h-full rounded-2xl border border-border/50 bg-card p-8 transition-all duration-300 hover:border-primary/20 hover:shadow-lg">
                  {/* Header */}
                <div className="mb-6 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 font-serif text-lg font-medium text-primary">
                    {review.avatar}
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">
                      {review.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {review.date}
                    </p>
                  </div>
                </div>
                
                {/* Rating */}
                <div className="mb-4">
                  <StarRating rating={review.rating} />
                </div>
                
                {/* Comment */}
                <p className="leading-relaxed text-muted-foreground">
                  {review.comment}
                </p>
                
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <Link
            href={TRIPADVISOR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full border-2 border-[#00aa6c] bg-[#00aa6c] px-8 py-4 font-medium text-white transition-all duration-300 hover:bg-[#00aa6c]/90 hover:shadow-lg"
          >
            {/* TripAdvisor Owl Icon */}
            <svg
              viewBox="0 0 32 32"
              className="h-6 w-6"
              fill="currentColor"
            >
              <path d="M16 4C9.373 4 4 9.373 4 16s5.373 12 12 12 12-5.373 12-12S22.627 4 16 4zm-4.5 17a3.5 3.5 0 110-7 3.5 3.5 0 010 7zm9 0a3.5 3.5 0 110-7 3.5 3.5 0 010 7z"/>
              <circle cx="11.5" cy="17" r="1.5"/>
              <circle cx="20.5" cy="17" r="1.5"/>
            </svg>
            <span>Ver Todas as Avaliações no TripAdvisor</span>
            <svg
              className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </Link>
          
          <p className="mt-4 text-sm text-muted-foreground">
            Deixe também a sua avaliação e ajude outros a descobrir a Divina Pizza
          </p>
        </motion.div>
      </div>
    </section>
  )
}
