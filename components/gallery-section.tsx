'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { X } from 'lucide-react'
import { galleryImages } from '@/data/gallery'

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const selectedImageData = galleryImages.find(img => img.id === selectedImage)

  return (
    <section id="galeria" className="py-24 lg:py-32 bg-muted/30">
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
            Galeria
          </span>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-medium text-foreground tracking-tight">
            Momentos de sabor
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Uma amostra dos nossos pratos favoritos, preparados com dedicação todos os dias.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
          {galleryImages.map((image, index) => (
            <motion.button
              key={image.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setSelectedImage(image.id)}
              className={`group relative overflow-hidden rounded-2xl ${
                image.featured ? 'row-span-2 aspect-[3/4]' : 'aspect-square'
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-white text-sm font-medium">{image.alt}</p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Lightbox */}
        <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-4xl p-0 bg-transparent border-0 shadow-none">
            <DialogTitle className="sr-only">
              {selectedImageData?.alt || 'Imagem da galeria'}
            </DialogTitle>
            <AnimatePresence>
              {selectedImageData && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="relative"
                >
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="absolute -top-12 right-0 p-2 text-white/80 hover:text-white transition-colors"
                  >
                    <X className="w-6 h-6" />
                    <span className="sr-only">Fechar</span>
                  </button>
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                    <Image
                      src={selectedImageData.src}
                      alt={selectedImageData.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 896px"
                    />
                  </div>
                  <p className="mt-4 text-center text-white/90">
                    {selectedImageData.alt}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}
