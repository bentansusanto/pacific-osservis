import { ChevronRight } from 'lucide-react'
import Link from 'next/link'

interface PageHeaderProps {
  title: string
  breadcrumbs: { label: string; href: string }[]
}

export default function PageHeader({ title, breadcrumbs }: PageHeaderProps) {
  return (
    <section className="bg-secondary text-white py-20 lg:py-28 relative overflow-hidden mt-16 md:mt-20">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-10 mix-blend-overlay pointer-events-none" />

      {/* Decorative gradient */}
      <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-primary/10 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
          {title}
        </h1>

        <div className="flex items-center flex-wrap justify-center gap-2 text-sm font-bold uppercase tracking-wider text-white/70">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>

          {breadcrumbs.map((crumb, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <ChevronRight className="w-4 h-4 text-white/40" />
              {idx === breadcrumbs.length - 1 ? (
                <span className="text-primary">{crumb.label}</span>
              ) : (
                <Link href={crumb.href} className="hover:text-primary transition-colors">
                  {crumb.label}
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
