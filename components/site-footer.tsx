'use client'

import Link from 'next/link'
import { Facebook, Instagram, Mail, Phone } from 'lucide-react'
import { locations } from '@/data/locations'

const navigation = {
  main: [
    { name: 'Início', href: '/' },
    { name: 'Ementa', href: '/ementa' },
    { name: 'Lojas', href: '/#lojas' },
    { name: 'Galeria', href: '/#galeria' },
    { name: 'Alergénios', href: '/#alergenios' },
  ],
  legal: [
    { name: 'Política de Privacidade', href: '/privacidade' },
    { name: 'Política de Cookies', href: '/cookies' },
    { name: 'Termos e Condições', href: '/termos' },
  ]
}

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex flex-col items-start">
              <div className="flex flex-col items-center justify-center w-14 h-14 rounded bg-primary-foreground mb-6">
                <span className="text-[9px] font-bold tracking-wider leading-none text-primary">DIVINA</span>
                <span className="text-[9px] font-bold tracking-wider leading-none text-primary">PIZZA</span>
                <div className="flex gap-[1px] mt-0.5">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-[2px] h-2.5 bg-primary" />
                  ))}
                </div>
              </div>
              <p className="text-background/70 text-sm leading-relaxed max-w-xs">
                Cozinha italiana autêntica desde 2007. 
                Qualidade, tradição e serviço de excelência em cada refeição.
              </p>
              <p className="mt-4 text-xs text-background/50">
                Marca registada no INPI desde 02/08/2007
                <br />
                Registo n.º 413176
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-background/50 mb-6">
              Navegação
            </h3>
            <ul className="space-y-3">
              {navigation.main.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-background/70 hover:text-background transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-background/50 mb-6">
              Lojas
            </h3>
            <ul className="space-y-4">
              {locations.map((location) => (
                <li key={location.id}>
                  <p className="font-medium text-background">{location.city}</p>
                  <a
                    href={`tel:${location.phones[0].replace(/\s/g, '')}`}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {location.phones[0]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours & Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-background/50 mb-6">
              Horário
            </h3>
            <div className="space-y-4 text-sm">
              <div>
                <p className="font-medium text-background">Terça a Domingo</p>
                <p className="text-background/70">Almoço: 12h00 - 15h00</p>
                <p className="text-background/70">Jantar: 19h00 - 23h00</p>
              </div>
              <div>
                <p className="text-background/50">Encerrado às segundas-feiras</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-background/50">
              © {new Date().getFullYear()} Divina Pizza. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-6">
              {navigation.legal.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-xs text-background/50 hover:text-background/70 transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
