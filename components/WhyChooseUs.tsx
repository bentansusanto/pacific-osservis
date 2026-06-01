import { BadgeDollarSign, Settings, ShieldCheck, Star } from 'lucide-react'
import Image from 'next/image'

const features = [
  {
    title: 'Certified Mechanics',
    description:
      'Highly trained professionals dedicated to diagnosing and repairing your vehicle accurately.',
    icon: Star,
  },
  {
    title: 'Genuine Spare Parts',
    description:
      'We use only OEM and high-quality aftermarket parts to ensure longevity and performance.',
    icon: ShieldCheck,
  },
  {
    title: 'Transparent Pricing',
    description:
      'No hidden fees. We provide clear, detailed estimates before beginning any repair work.',
    icon: BadgeDollarSign,
  },
  {
    title: 'Modern Equipment',
    description:
      'Our garage is equipped with the latest diagnostic tools and state-of-the-art repair machinery.',
    icon: Settings,
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-32 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Column: Overlapping Images */}
          <div className="relative order-2 lg:order-1 h-[600px] w-full hidden md:block">
            {/* Main Background Image */}
            <div className="absolute top-0 right-0 w-[85%] h-[80%] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200"
                alt="Garage Facility"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-secondary/10" />
            </div>

            {/* Overlapping Smaller Image */}
            <div className="absolute bottom-0 left-0 w-[60%] h-[55%] rounded-3xl overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] border-8 border-gray-50 z-10">
              <Image
                src="https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&q=80&w=800"
                alt="Mechanic diagnosing vehicle"
                fill
                className="object-cover"
              />
            </div>

            {/* Accent Dot Pattern (Decorative) */}
            <div className="absolute -top-8 -left-8 w-32 h-32 bg-[radial-gradient(#F59E0B_2px,transparent_2px)] [background-size:16px_16px] opacity-20 -z-10" />
          </div>

          {/* Right Column: Features Content */}
          <div className="order-1 lg:order-2">
            <div className="mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-gray-200/50 mb-6">
                <span className="text-[11px] font-bold text-secondary uppercase tracking-widest flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  About Osservis
                </span>
              </div>
              <h2 className="text-fluid-h2 font-heading font-extrabold tracking-tight text-secondary leading-tight">
                Excellence in <span className="text-secondary/50">Every Repair</span>
              </h2>
              <p className="mt-6 text-fluid-body text-muted-foreground leading-relaxed">
                We don&apos;t just fix vehicles; we restore reliability and peace of mind. Discover the
                difference of partnering with dedicated automotive industry professionals.
              </p>
            </div>

            {/* 2x2 Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10">
              {features.map((feature, index) => (
                <div key={index} className="flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 border border-primary/20 shadow-sm">
                    <feature.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-lg md:text-xl font-heading font-bold text-secondary mb-3">{feature.title}</h3>
                  <p className="text-fluid-body text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
