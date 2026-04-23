'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { menuItems, menuCategories, allergenInfo } from '@/data/menu'
import { cn } from '@/lib/utils'
import { Leaf, Flame, AlertCircle, ChevronLeft, Phone } from 'lucide-react'

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].id)

  const filteredItems = useMemo(() => {
    return menuItems.filter(item => item.category === activeCategory)
  }, [activeCategory])

  const activeCategoryData = menuCategories.find(c => c.id === activeCategory)

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-background pt-20">
        {/* Page Header */}
        <section className="relative bg-primary py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            {/* Back Link */}
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors mb-8"
            >
              <ChevronLeft className="w-4 h-4" />
              Voltar ao início
            </Link>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-primary-foreground tracking-tight">
                A Nossa Ementa
              </h1>
              <p className="mt-6 text-lg text-primary-foreground/80 leading-relaxed">
                Receitas tradicionais italianas preparadas com ingredientes frescos, 
                selecionados diariamente para garantir o sabor autêntico que nos define.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Menu Content */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-[280px_1fr] lg:gap-12">
              {/* Sidebar - Desktop */}
              <aside className="hidden lg:block">
                <div className="sticky top-28">
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-6">
                    Categorias
                  </h2>
                  <ScrollArea className="h-[calc(100vh-200px)]">
                    <nav className="space-y-1 pr-4">
                      {menuCategories.map((category) => {
                        const itemCount = menuItems.filter(i => i.category === category.id).length
                        return (
                          <button
                            key={category.id}
                            onClick={() => setActiveCategory(category.id)}
                            className={cn(
                              "w-full flex items-center justify-between py-3 px-4 rounded-xl text-left transition-all duration-300",
                              activeCategory === category.id
                                ? "bg-primary text-primary-foreground shadow-md"
                                : "text-foreground hover:bg-muted"
                            )}
                          >
                            <span className="font-medium">{category.name}</span>
                            <span className={cn(
                              "text-sm",
                              activeCategory === category.id
                                ? "text-primary-foreground/70"
                                : "text-muted-foreground"
                            )}>
                              {itemCount}
                            </span>
                          </button>
                        )
                      })}
                    </nav>
                  </ScrollArea>
                </div>
              </aside>

              {/* Mobile Category Select */}
              <div className="lg:hidden mb-8 -mx-6 px-6 pb-4 overflow-x-auto">
                <div className="inline-flex items-center gap-2 p-1.5 rounded-full bg-muted/50 border border-border/50">
                  {menuCategories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      className={cn(
                        "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300",
                        activeCategory === category.id
                          ? "bg-primary text-primary-foreground shadow-md"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Menu Items */}
              <div className="flex-1">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCategory}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Category Header */}
                    <div className="mb-8 pb-6 border-b border-border">
                      <h2 className="font-serif text-3xl lg:text-4xl font-medium text-foreground">
                        {activeCategoryData?.name}
                      </h2>
                      {activeCategoryData?.description && (
                        <p className="mt-2 text-muted-foreground">
                          {activeCategoryData.description}
                        </p>
                      )}
                    </div>

                    {/* Items List */}
                    <div className="space-y-6">
                      {filteredItems.map((item, index) => (
                        <motion.article
                          key={item.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: index * 0.05 }}
                          className="group flex gap-6 p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-500"
                        >
                          {/* Image */}
                          {item.image && (
                            <div className="relative w-24 h-24 lg:w-32 lg:h-32 flex-shrink-0 rounded-xl overflow-hidden">
                              <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                sizes="(max-width: 1024px) 96px, 128px"
                              />
                            </div>
                          )}

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-4 mb-3">
                              <div>
                                <div className="flex items-center gap-2 flex-wrap">
                                  <h3 className="font-serif text-xl lg:text-2xl font-medium text-foreground">
                                    {item.name}
                                  </h3>
                                  {item.tags?.includes('vegetariano') && (
                                    <span className="inline-flex items-center gap-1 text-green-600" title="Vegetariano">
                                      <Leaf className="w-4 h-4" />
                                    </span>
                                  )}
                                  {item.tags?.includes('picante') && (
                                    <span className="inline-flex items-center gap-1 text-red-500" title="Picante">
                                      <Flame className="w-4 h-4" />
                                    </span>
                                  )}
                                </div>
                                {item.tags?.includes('especialidade') && (
                                  <Badge variant="secondary" className="mt-2 text-xs">
                                    Especialidade da casa
                                  </Badge>
                                )}
                              </div>

                              {/* Prices */}
                              <div className="text-right flex-shrink-0">
                                <div className="font-serif text-xl lg:text-2xl font-medium text-primary">
                                  {item.price.toFixed(2)}€
                                </div>
                                {item.priceFamily && (
                                  <div className="text-sm text-muted-foreground mt-1">
                                    <span className="text-xs uppercase tracking-wider">Familiar</span>
                                    <span className="ml-2 font-medium text-foreground">
                                      {item.priceFamily.toFixed(2)}€
                                    </span>
                                  </div>
                                )}
                              </div>
                            </div>

                            <p className="text-muted-foreground leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </motion.article>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* Allergen Notice */}
        <section className="py-12 lg:py-16 bg-muted/30">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <div className="rounded-2xl border border-border/50 bg-card p-8">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-medium text-foreground mb-2">
                    {allergenInfo.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {allergenInfo.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {allergenInfo.allergens.slice(0, 6).map((allergen) => (
                      <span
                        key={allergen}
                        className="inline-flex items-center px-3 py-1 rounded-full bg-muted/50 text-foreground text-xs font-medium border border-border/50"
                      >
                        {allergen}
                      </span>
                    ))}
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-muted/50 text-muted-foreground text-xs font-medium border border-border/50">
                      +{allergenInfo.allergens.length - 6} mais
                    </span>
                  </div>
                  <p className="mt-4 text-sm text-primary font-medium">
                    {allergenInfo.note}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-16 lg:py-20 bg-primary text-primary-foreground">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
            <h2 className="font-serif text-3xl lg:text-4xl font-medium mb-4">
              Pronto para reservar?
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Ligue para uma das nossas lojas e reserve a sua mesa. 
              Teremos todo o gosto em recebê-lo.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="w-full sm:w-auto min-w-[180px] bg-white text-primary hover:bg-white/90"
              >
                <a href="tel:219318372">
                  <Phone className="w-4 h-4 mr-2" />
                  Odivelas
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="w-full sm:w-auto min-w-[180px] bg-white text-primary hover:bg-white/90"
              >
                <a href="tel:219823410">
                  <Phone className="w-4 h-4 mr-2" />
                  Loures
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="w-full sm:w-auto min-w-[180px] bg-white text-primary hover:bg-white/90"
              >
                <a href="tel:214216013">
                  <Phone className="w-4 h-4 mr-2" />
                  Oeiras
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
