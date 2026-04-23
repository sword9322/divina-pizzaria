'use client'

import { motion } from 'framer-motion'
import { Utensils, Award, Users, MapPin } from 'lucide-react'

const values = [
  {
    icon: Utensils,
    title: 'Qualidade Superior',
    description: 'Ingredientes frescos selecionados diariamente para garantir o sabor autêntico da cozinha italiana.'
  },
  {
    icon: Award,
    title: 'Serviço de Excelência',
    description: 'Equipa dedicada a proporcionar uma experiência gastronómica memorável em cada visita.'
  },
  {
    icon: Users,
    title: 'Ambiente Acolhedor',
    description: 'Espaços pensados para famílias, casais e grupos de amigos. Sempre com boa disposição.'
  },
  {
    icon: MapPin,
    title: 'Três Localizações',
    description: 'Odivelas, Loures e Oeiras. A mesma qualidade e serviço, mais perto de si.'
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut'
    }
  }
}

export function ValueProps() {
  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="text-sm font-medium uppercase tracking-widest text-secondary">
            A Nossa Essência
          </span>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-medium text-foreground tracking-tight">
            O que nos distingue
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Na Divina Pizza, cada detalhe importa. Da seleção dos ingredientes ao serviço à mesa, 
            tudo é pensado para oferecer uma experiência italiana genuína.
          </p>
        </motion.div>

        {/* Values Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6"
        >
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              variants={itemVariants}
              className="group relative"
            >
              <div className="relative p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/20 transition-all duration-500 hover:shadow-lg hover:shadow-primary/5 h-full">
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500">
                  <value.icon className="w-6 h-6" />
                </div>
                
                {/* Content */}
                <h3 className="font-serif text-xl font-medium text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>

                {/* Decorative number */}
                <span className="absolute top-6 right-6 font-serif text-6xl font-medium text-primary/5 group-hover:text-primary/10 transition-colors duration-500">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
