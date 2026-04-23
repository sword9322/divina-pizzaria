'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ChevronRight, Leaf } from 'lucide-react'
import { menuItems, menuCategories } from '@/data/menu'
import { cn } from '@/lib/utils'

const previewCategories = ['pizzas', 'pastas', 'sobremesas']

export function MenuPreview() {
  const [activeCategory, setActiveCategory] = useState('pizzas')

  const filteredItems = menuItems
    .filter(item => item.category === activeCategory && item.featured)
    .slice(0, 4)

  const activeCategoryData = menuCategories.find(c => c.id === activeCategory)

  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="text-sm font-medium uppercase tracking-widest text-secondary">
            A Nossa Ementa
          </span>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-medium text-foreground tracking-tight">
            Sabores que inspiram
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Receitas tradicionais italianas preparadas com ingredientes frescos 
            e o carinho de quem ama cozinhar.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex items-center gap-2 p-1.5 rounded-full bg-muted/50 border border-border/50">
            {previewCategories.map((category) => {
              const categoryData = menuCategories.find(c => c.id === category)
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300",
                    activeCategory === category
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "text-muted-foreground hover:text-foreground hover:bg-background/80"
                  )}
                >
                  {categoryData?.name}
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Category Description */}
        <AnimatePresence mode="wait">
          <motion.p
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="text-center text-muted-foreground mb-12"
          >
            {activeCategoryData?.description}
          </motion.p>
        </AnimatePresence>

        {/* Menu Items Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group flex gap-5 p-5 rounded-2xl bg-card border border-border/50 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-500"
              >
                {/* Image */}
                {item.image && (
                  <div className="relative w-28 h-28 flex-shrink-0 rounded-xl overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="112px"
                    />
                  </div>
                )}

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex items-center gap-2">
                      <h3 className="font-serif text-lg font-medium text-foreground">
                        {item.name}
                      </h3>
                      {item.tags?.includes('vegetariano') && (
                        <Leaf className="w-4 h-4 text-green-600" />
                      )}
                    </div>
                    <div className="text-right flex-shrink-0">
                      <span className="font-medium text-primary">
                        {item.price.toFixed(2)}€
                      </span>
                      {item.priceFamily && (
                        <span className="block text-xs text-muted-foreground">
                          Familiar: {item.priceFamily.toFixed(2)}€
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                  {item.tags?.includes('especialidade') && (
                    <Badge variant="secondary" className="mt-2 text-xs">
                      Especialidade da casa
                    </Badge>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Button asChild size="lg" className="group">
            <Link href="/ementa">
              Ver ementa completa
              <ChevronRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
