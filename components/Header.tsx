'use client'

import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about-us' },
  { name: 'Services', href: '/services' },
  { name: 'Contact', href: '/contact' },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 transform-gpu ${
        isScrolled ? 'bg-background/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <nav
        className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between"
        aria-label="Global"
      >
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5 flex items-center gap-3">
            <span className="sr-only">Osservis</span>
            <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-lg shadow-md">
              <span className="text-white font-heading font-bold text-xl">O</span>
            </div>
            <span className="font-heading font-extrabold text-2xl tracking-tighter text-foreground uppercase">
              Osservis
            </span>
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex lg:gap-x-10">
          {navigation.map(item => (
            <Link
              key={item.name}
              href={item.href}
              className="text-[15px] font-semibold tracking-wide transition-colors text-foreground hover:text-primary"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:items-center lg:gap-6">
          <Link
            href="https://wa.me/6281234567890" // Placeholder WHATSAPP
            target="_blank"
            className="inline-flex items-center justify-center px-6 py-3 text-sm font-bold tracking-wide text-white uppercase transition-all duration-300 bg-primary hover:bg-primary/90 rounded-xl hover:shadow-lg hover:-translate-y-0.5"
          >
            Book a Service
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-foreground"
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">Open main menu</span>
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-secondary/80 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-background px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10 shadow-2xl animate-in slide-in-from-right">
            <div className="flex items-center justify-between">
              <Link href="/" className="-m-1.5 p-1.5 flex items-center gap-3">
                <div className="w-9 h-9 bg-primary flex items-center justify-center rounded-lg shadow-md">
                  <span className="text-white font-heading font-bold text-lg">O</span>
                </div>
                <span className="font-heading font-extrabold text-xl uppercase tracking-tighter text-foreground">
                  Osservis
                </span>
              </Link>
              <button
                type="button"
                className="-m-2.5 rounded-md p-2.5 text-foreground hover:text-primary transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Close menu</span>
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-8 flow-root">
              <div className="-my-6 divide-y divide-border">
                <div className="space-y-2 py-6">
                  {navigation.map(item => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="-mx-3 block px-3 py-3 text-base font-bold uppercase tracking-wider text-foreground hover:text-primary transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
                <div className="py-6 flex flex-col gap-4">
                  <Link
                    href="https://wa.me/6281234567890"
                    target="_blank"
                    className="flex w-full items-center justify-center gap-2 bg-primary px-3 py-4 text-sm font-bold uppercase tracking-wide text-white hover:bg-primary/90 transition-all duration-300 rounded-xl hover:shadow-lg hover:-translate-y-0.5"
                  >
                    Book a Service
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
