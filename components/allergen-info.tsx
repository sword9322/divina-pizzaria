'use client'

import { motion } from 'framer-motion'
import { AlertCircle, Info } from 'lucide-react'
import { allergenInfo } from '@/data/menu'

export function AllergenInfo() {
  return (
    <section id="alergenios" className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-border/50 bg-card p-8 lg:p-12"
        >
          {/* Header */}
          <div className="flex items-start gap-4 mb-8">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-secondary" />
            </div>
            <div>
              <h2 className="font-serif text-2xl lg:text-3xl font-medium text-foreground">
                {allergenInfo.title}
              </h2>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                {allergenInfo.description}
              </p>
            </div>
          </div>

          {/* Allergens Grid */}
          <div className="flex flex-wrap gap-2 mb-8">
            {allergenInfo.allergens.map((allergen) => (
              <span
                key={allergen}
                className="inline-flex items-center px-4 py-2 rounded-full bg-muted/50 text-foreground text-sm font-medium border border-border/50"
              >
                {allergen}
              </span>
            ))}
          </div>

          {/* Note */}
          <div className="flex items-center gap-3 p-4 rounded-xl bg-primary/5 border border-primary/10">
            <Info className="w-5 h-5 text-primary flex-shrink-0" />
            <p className="text-sm text-muted-foreground">
              {allergenInfo.note}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
