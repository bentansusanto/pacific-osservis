import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const portfolioItems = [
  {
    title: 'Engine Diagnostics',
    category: 'Advanced Diagnosis',
    image:
      'https://images.unsplash.com/photo-1503370621431-314fe8f4c40b?auto=format&fit=crop&q=80&w=1000',
    link: '#diagnostics',
  },
  {
    title: 'Fleet Overhaul',
    category: 'Bus Maintenance',
    image:
      'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=1000',
    link: '#overhaul',
  },
  {
    title: 'Engine Rebuild',
    category: 'Major Repairs',
    image:
      'https://images.unsplash.com/photo-1486262715619-670810a0445f?auto=format&fit=crop&q=80&w=1000',
    link: '#rebuild',
  },
]

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-gray-100 mb-6">
              <span className="text-[11px] font-bold text-secondary uppercase tracking-widest flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                Inside Our Garage
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-secondary leading-tight">
              State-of-the-Art <br />
              <span className="text-secondary/50">Facilities & Work</span>
            </h2>
          </div>

          <Link
            href="#gallery"
            className="group inline-flex items-center text-sm font-bold text-secondary uppercase tracking-wider hover:text-primary transition-colors pb-2 border-b-2 border-primary"
          >
            View Full Gallery
            <ArrowUpRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {portfolioItems.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl aspect-[4/5] bg-gray-100 cursor-pointer"
            >
              {/* Image */}
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay Gradient (always visible on mobile, darkens on hover) */}
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Content Content positioned at bottom */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <div className="bg-primary/90 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded w-max mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  {item.category}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center mt-4 opacity-0 group-hover:opacity-100 transition-all duration-300 delay-100">
                  <ArrowUpRight className="w-5 h-5 text-secondary" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
