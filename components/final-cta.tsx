'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { MapPin, ArrowRight } from 'lucide-react'
import { locations } from '@/data/locations'

export function FinalCTA() {
  return (
    <section id="contactos" className="py-24 lg:py-32 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          {/* Heading */}
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight">
            Pronto para uma
            <br />
            experiência italiana?
          </h2>
          <p className="mt-6 text-lg text-primary-foreground/80 leading-relaxed">
            Escolha a loja mais próxima e venha descobrir os sabores autênticos da cozinha italiana.
            Esperamos por si.
          </p>
        </motion.div>

        {/* Location Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          {locations.map((location) => (
            <Button
              key={location.id}
              asChild
              size="lg"
              variant="secondary"
              className="w-full sm:w-auto min-w-[180px] h-14 text-base font-medium bg-white text-primary hover:bg-white/90 transition-all duration-300 group"
            >
              <a href={`tel:${location.phones[0].replace(/\s/g, '')}`}>
                <MapPin className="w-4 h-4 mr-2" />
                {location.city}
              </a>
            </Button>
          ))}
        </motion.div>

        {/* Menu Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 text-center"
        >
          <Link
            href="/ementa"
            className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors group"
          >
            <span>Ou explore primeiro a nossa ementa</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
