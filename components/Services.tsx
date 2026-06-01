import { ArrowRight, Disc, Settings, Wrench, Zap, Droplets, ShieldCheck } from 'lucide-react'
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
    title: 'Oil Change & Lubrication',
    description:
      'Premium synthetic oil changes, filter replacements, and complete fluid checks to keep your engine running smoothly.',
    icon: Droplets,
    href: '#code-services-oil',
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
  {
    title: 'Preventive Maintenance',
    description:
      'Thorough vehicle inspections, scheduled maintenance, and tune-ups to prevent breakdowns and extend vehicle life.',
    icon: ShieldCheck,
    href: '#code-services-maintenance',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-32 bg-gray-50 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 max-w-3xl mx-auto text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6 ring-1 ring-primary/20">
            <span className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Our Core Services
            </span>
          </div>
          <h2 className="text-fluid-h2 font-heading font-extrabold tracking-tight text-secondary leading-tight">
            Expert Repair Solutions <br className="hidden sm:block" />
            <span className="text-secondary/60">For Every Vehicle</span>
          </h2>
          <p className="mt-6 text-fluid-body text-muted-foreground leading-relaxed max-w-2xl">
            From individual passenger cars to large commercial bus fleets, Osservis provides a
            comprehensive suite of automotive repair and maintenance services engineered to
            guarantee your safety and performance.
          </p>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-white p-8 lg:p-10 rounded-3xl shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-gray-100 flex flex-col items-start overflow-hidden"
            >
              {/* Decorative Blob */}
              <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/20 transition-colors duration-500 pointer-events-none" />
              {/* Icon */}
              <div className="relative w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 group-hover:bg-primary transition-colors duration-500 shadow-sm">
                <service.icon
                  className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-500 relative z-10"
                  strokeWidth={1.5}
                />
              </div>

              {/* Content */}
              <h3 className="text-xl md:text-2xl font-heading font-bold text-secondary mb-4 group-hover:text-primary transition-colors relative z-10">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-8 flex-grow relative z-10">
                {service.description}
              </p>

              {/* Link */}
              <Link
                href={service.href}
                className="inline-flex items-center text-sm font-bold text-secondary uppercase tracking-wider group-hover:text-primary transition-colors relative z-10"
                aria-label={`Read more about ${service.title}`}
              >
                Read More
                <div className="ml-3 w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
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
