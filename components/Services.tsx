import { ArrowRight, Disc, Settings, Wrench, Zap } from 'lucide-react'
import Link from 'next/link'

const services = [
  {
    title: 'Engine Diagnostics & Repair',
    description:
      'Comprehensive engine scanning, tuning, and major overhauls for all vehicle types including cars and buses.',
    icon: Settings,
    href: '#code-services-engine',
  },
  {
    title: 'Bus & Fleet Maintenance',
    description:
      'Dedicated servicing programs designed to keep commercial fleets and minibuses operating safely at maximum efficiency.',
    icon: Wrench,
    href: '#code-services-fleet',
  },
  {
    title: 'AC & Electrical Systems',
    description:
      'Expert troubleshooting, regassing, and repair for automotive air conditioning and complex electrical wiring systems.',
    icon: Zap,
    href: '#code-services-ac',
  },
  {
    title: 'Brake & Suspension Service',
    description:
      'Precision brake pad replacements, rotor machining, alignments, and suspension repairs to ensure your total on-road safety.',
    icon: Disc,
    href: '#code-services-brakes',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-32 bg-gray-50 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-gray-200/50 mb-6">
            <span className="text-[11px] font-bold text-secondary uppercase tracking-widest flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Our Core Services
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-secondary leading-tight">
            Expert Repair Solutions <br />
            <span className="text-secondary/60">For Every Vehicle</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            From individual passenger cars to large commercial bus fleets, Osservis provides a
            comprehensive suite of automotive repair and maintenance services engineered to
            guarantee your safety and performance.
          </p>
        </div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white p-8 lg:p-12 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col items-start"
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-8 group-hover:bg-primary transition-colors duration-300">
                <service.icon
                  className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300"
                  strokeWidth={1.5}
                />
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-secondary mb-4 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-8 flex-grow">
                {service.description}
              </p>

              {/* Link */}
              <Link
                href={service.href}
                className="inline-flex items-center text-sm font-bold text-secondary uppercase tracking-wider group-hover:text-primary transition-colors"
                aria-label={`Read more about ${service.title}`}
              >
                Read More
                <ArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Background Accent */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-white to-transparent pointer-events-none" />
    </section>
  )
}
