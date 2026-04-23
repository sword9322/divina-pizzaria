'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Phone, Clock, MapPin, ExternalLink, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Location } from '@/data/locations'

interface LocationCardProps {
  location: Location
  index: number
}

export function LocationCard({ location, index }: LocationCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group relative bg-card rounded-2xl overflow-hidden border border-border/50 hover:border-primary/20 transition-all duration-500 hover:shadow-xl hover:shadow-primary/5"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={location.image}
          alt={`Interior do restaurante ${location.name}`}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* City Badge */}
        <div className="absolute top-4 left-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-primary text-sm font-medium shadow-lg">
            <MapPin className="w-3.5 h-3.5" />
            {location.city}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 lg:p-8">
        {/* Header */}
        <h3 className="font-serif text-2xl font-medium text-foreground mb-4">
          {location.name}
        </h3>

        {/* Details */}
        <div className="space-y-4 mb-6">
          {/* Address */}
          <div className="flex items-start gap-3 text-muted-foreground">
            <MapPin className="w-4 h-4 mt-1 text-primary/70 flex-shrink-0" />
            <div>
              <p className="text-foreground">{location.address}</p>
              <p className="text-sm">{location.postalCode}</p>
            </div>
          </div>

          {/* Hours */}
          <div className="flex items-start gap-3 text-muted-foreground">
            <Clock className="w-4 h-4 mt-1 text-primary/70 flex-shrink-0" />
            <div>
              <p className="text-foreground font-medium">{location.hours.days}</p>
              <p className="text-sm">Almoço: {location.hours.lunch}</p>
              <p className="text-sm">Jantar: {location.hours.dinner}</p>
            </div>
          </div>

          {/* Phones */}
          <div className="flex items-start gap-3 text-muted-foreground">
            <Phone className="w-4 h-4 mt-1 text-primary/70 flex-shrink-0" />
            <div className="space-y-1">
              {location.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s/g, '')}`}
                  className="block text-foreground hover:text-primary transition-colors"
                >
                  {phone}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button asChild className="flex-1 group/btn">
            <a href={`tel:${location.phones[0].replace(/\s/g, '')}`}>
              <Phone className="w-4 h-4 mr-2" />
              Ligar
            </a>
          </Button>
          <Button asChild variant="outline" className="flex-1">
            <a href={location.mapsUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4 mr-2" />
              Direções
            </a>
          </Button>
        </div>

        {/* Menu Link */}
        <a
          href={location.menuUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex items-center justify-center gap-2 py-3 text-sm font-medium text-primary hover:text-primary/80 transition-colors group/link"
        >
          Ver ementa completa
          <ChevronRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
        </a>
      </div>
    </motion.article>
  )
}
