'use client'

import { motion } from 'framer-motion'
import { LocationCard } from '@/components/location-card'
import { locations } from '@/data/locations'

export function LocationsSection() {
  return (
    <section id="lojas" className="py-24 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-medium uppercase tracking-widest text-secondary">
            Onde Estamos
          </span>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-medium text-foreground tracking-tight">
            As nossas lojas
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Três localizações em Lisboa para o receber com a mesma qualidade, 
            sabor autêntico e serviço de excelência.
          </p>
        </motion.div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {locations.map((location, index) => (
            <LocationCard key={location.id} location={location} index={index} />
          ))}
        </div>

        {/* Bottom Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12 text-muted-foreground"
        >
          Encerrado às segundas-feiras
        </motion.p>
      </div>
    </section>
  )
}
