import {
  CheckCircle2,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Settings,
  Twitter,
  Wrench,
} from 'lucide-react'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground pt-16 lg:pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand & About */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary flex items-center justify-center">
                <span className="text-white font-bold text-xl">O</span>
              </div>
              <span className="font-extrabold text-2xl tracking-tighter text-white uppercase">
                Osservis
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-secondary-foreground/70">
              Professional automotive repair and maintenance services for personal cars, minibuses,
              and commercial bus fleets. We keep you safely on the road.
            </p>
            <div className="flex space-x-4 pt-2">
              <Link
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary transition-colors"
              >
                <span className="sr-only">Facebook</span>
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary transition-colors"
              >
                <span className="sr-only">Instagram</span>
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary transition-colors"
              >
                <span className="sr-only">Twitter</span>
                <Twitter className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:pl-8">
            <h3 className="text-base md:text-lg font-bold text-white mb-6 uppercase tracking-wider relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-primary"></span>
            </h3>
            <ul role="list" className="space-y-3 relative">
              {[
                { name: 'About Us', href: '/about-us' },
                { name: 'Our Services', href: '/services' },
                { name: 'Client Reviews', href: '/#testimonials' },
                { name: 'Contact Us', href: '/contact' },
              ].map(link => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-secondary-foreground/70 hover:text-primary transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/50 group-hover:bg-primary transition-colors" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="text-base md:text-lg font-bold text-white mb-6 uppercase tracking-wider relative inline-block">
              Our Services
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-primary"></span>
            </h3>
            <ul role="list" className="space-y-3">
              {[
                { name: 'Engine Diagnostics & Repair', icon: Settings },
                { name: 'Oil Change & Lubrication', icon: CheckCircle2 },
                { name: 'Bus & Fleet Maintenance', icon: Wrench },
                { name: 'AC & Electrical Systems', icon: CheckCircle2 },
                { name: 'Brake & Suspension Service', icon: CheckCircle2 },
                { name: 'Preventive Maintenance', icon: CheckCircle2 },
              ].map(service => (
                <li key={service.name}>
                  <Link
                    href="#"
                    className="group flex items-center gap-3 text-sm text-secondary-foreground/70 hover:text-white transition-colors"
                  >
                    <service.icon className="w-4 h-4 text-primary" />
                    <span>{service.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-base md:text-lg font-bold text-white mb-6 uppercase tracking-wider relative inline-block">
              Get in Touch
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-primary"></span>
            </h3>
            <ul role="list" className="space-y-4">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-secondary-foreground/50 uppercase tracking-wider font-bold mb-1">
                    Our Workshop
                  </span>
                  <span className="text-sm text-white leading-relaxed">
                    123 Mechanic Avenue, Auto District, Jakarta 12345
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-secondary-foreground/50 uppercase tracking-wider font-bold mb-1">
                    Call Us
                  </span>
                  <span className="text-sm text-white">+62 812 3456 7890</span>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-secondary-foreground/50 uppercase tracking-wider font-bold mb-1">
                    Email Us
                  </span>
                  <span className="text-sm text-white">service@osservis.com</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5 bg-secondary-foreground/5 text-center">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <p className="text-sm text-secondary-foreground/60">
            &copy; {new Date().getFullYear()} Osservis Auto Repair. All rights reserved. Designed
            with precision.
          </p>
        </div>
      </div>
    </footer>
  )
}
