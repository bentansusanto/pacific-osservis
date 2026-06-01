import { Quote, Star } from 'lucide-react'

const testimonials = [
  {
    content:
      "Osservis completely overhauled our minibus fleet's engines. They are running better than ever, and the downtime was minimal. The mechanics are truly experts in their field.",
    author: 'Sarah Jenkins',
    role: 'Logistics Manager',
    rating: 5,
  },
  {
    content:
      "I had a persistent electrical issue with my car that three other garages couldn't fix. The team at Osservis diagnosed and repaired it in a single afternoon. Highly recommended!",
    author: 'David Chen',
    role: 'Personal Client',
    rating: 5,
  },
  {
    content:
      "Transparent pricing, clear communication, and impeccable workmanship. It's rare to find an auto repair shop you can trust this much. They service all my family's vehicles.",
    author: 'Michael Rodriguez',
    role: 'Local Resident',
    rating: 5,
  },
]

export default function Testimonial() {
  return (
    <section
      id="testimonials"
      className="py-24 lg:py-32 bg-secondary text-white relative flex flex-col items-center"
    >
      {/* Background Video/Image Overlay via CSS/Tailwind (optimized for performance) */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-5 pointer-events-none transform-gpu" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-white/10 mb-6 backdrop-blur-sm">
            <span className="text-[11px] font-bold text-white uppercase tracking-widest flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Client Reviews
            </span>
          </div>
          <h2 className="text-fluid-h2 font-heading font-extrabold tracking-tight text-white leading-tight">
            Trusted by <span className="text-primary">Drivers</span> <br />& Fleet Owners
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-md p-8 lg:p-10 rounded-3xl border border-white/10 relative group hover:-translate-y-2 hover:bg-white/10 transition-all duration-300 shadow-lg"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-white/10 group-hover:text-primary/40 transition-colors duration-300" />

              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>

              <p className="text-fluid-body text-white/90 leading-relaxed mb-8 relative z-10">
                &quot;{testimonial.content}&quot;
              </p>

              <div>
                <div className="text-white font-heading font-bold text-base md:text-lg">{testimonial.author}</div>
                <div className="text-primary text-sm font-bold tracking-wider uppercase mt-1">
                  {testimonial.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
