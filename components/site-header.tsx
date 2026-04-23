'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Início', href: '/' },
  { name: 'Ementa', href: '/ementa' },
  { name: 'Lojas', href: '/#lojas' },
  { name: 'Galeria', href: '/#galeria' },
  { name: 'Contactos', href: '/#contactos' },
]

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        isScrolled
          ? 'bg-background/95 backdrop-blur-md shadow-sm border-b border-border/50'
          : 'bg-transparent'
      )}
    >
      <nav className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className={cn(
              "flex flex-col items-center justify-center w-12 h-12 rounded transition-colors duration-300",
              isScrolled ? "bg-primary" : "bg-white/90"
            )}>
              <span className={cn(
                "text-[8px] font-bold tracking-wider leading-none",
                isScrolled ? "text-primary-foreground" : "text-primary"
              )}>DIVINA</span>
              <span className={cn(
                "text-[8px] font-bold tracking-wider leading-none",
                isScrolled ? "text-primary-foreground" : "text-primary"
              )}>PIZZA</span>
              <div className={cn(
                "flex gap-[1px] mt-0.5",
                isScrolled ? "text-primary-foreground" : "text-primary"
              )}>
                {[...Array(5)].map((_, i) => (
                  <div key={i} className={cn(
                    "w-[2px] h-2",
                    isScrolled ? "bg-primary-foreground" : "bg-primary"
                  )} />
                ))}
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "relative px-4 py-2 text-sm font-medium transition-colors duration-300 group",
                  isScrolled 
                    ? "text-foreground hover:text-primary" 
                    : "text-white/90 hover:text-white"
                )}
              >
                {item.name}
                <span className={cn(
                  "absolute bottom-0 left-4 right-4 h-[2px] scale-x-0 transition-transform duration-300 origin-left group-hover:scale-x-100",
                  isScrolled ? "bg-primary" : "bg-white"
                )} />
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <Button
              asChild
              variant={isScrolled ? "default" : "secondary"}
              className={cn(
                "font-medium transition-all duration-300",
                !isScrolled && "bg-white text-primary hover:bg-white/90"
              )}
            >
              <Link href="/ementa">Ver Ementa</Link>
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "transition-colors",
                  isScrolled ? "text-foreground" : "text-white"
                )}
              >
                <Menu className="h-6 w-6" />
                <span className="sr-only">Abrir menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-sm bg-background p-0">
              <SheetTitle className="sr-only">Menu de navegação</SheetTitle>
              <div className="flex flex-col h-full">
                {/* Mobile Header */}
                <div className="flex items-center justify-between p-6 border-b border-border">
                  <div className="flex flex-col items-center justify-center w-12 h-12 rounded bg-primary">
                    <span className="text-[8px] font-bold tracking-wider leading-none text-primary-foreground">DIVINA</span>
                    <span className="text-[8px] font-bold tracking-wider leading-none text-primary-foreground">PIZZA</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsOpen(false)}
                  >
                    <X className="h-6 w-6" />
                  </Button>
                </div>

                {/* Mobile Navigation */}
                <nav className="flex-1 p-6">
                  <ul className="space-y-1">
                    {navigation.map((item) => (
                      <li key={item.name}>
                        <Link
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className="flex items-center py-4 text-lg font-medium text-foreground hover:text-primary transition-colors border-b border-border/50"
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>

                {/* Mobile Footer */}
                <div className="p-6 space-y-4 border-t border-border bg-muted/30">
                  <Button asChild className="w-full" size="lg">
                    <Link href="/ementa" onClick={() => setIsOpen(false)}>
                      Ver Ementa
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full" size="lg">
                    <a href="tel:219318372">
                      <Phone className="w-4 h-4 mr-2" />
                      Ligar Agora
                    </a>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}
