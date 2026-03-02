import { ArrowRight, Play, Wrench } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Content (Text) */}
          <div className="lg:col-span-6 z-10 space-y-8 animate-in slide-in-from-left duration-700 fade-in py-10 lg:py-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-primary font-bold text-xs tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Premium Auto Service
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1]">
              REDEFINING YOUR <br />
              <span className="text-primary block mt-2">VEHICLE'S PERFORMANCE</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
              From routine maintenance to complex engine repairs, Osservis provides top-tier
              servicing for cars, minibuses, and commercial buses. Get back on the road safely and
              with confidence.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="#services"
                className="group inline-flex items-center justify-center px-8 py-4 text-sm font-bold tracking-wide text-white uppercase transition-all bg-secondary hover:bg-secondary/90"
              >
                Explore Services
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#contact"
                className="group inline-flex items-center justify-center px-8 py-4 text-sm font-bold tracking-wide text-white uppercase transition-all bg-primary hover:bg-primary/90"
              >
                <Wrench className="mr-2 h-4 w-4" />
                Book a Repair
              </Link>
            </div>
          </div>

          {/* Right Content (Image & Overlay) */}
          <div className="lg:col-span-6 relative h-[500px] lg:h-[700px] w-full rounded-l-[4rem] overflow-hidden ml-auto max-w-2xl shadow-2xl animate-in slide-in-from-right duration-700 fade-in delay-200">
            {/* Main Background Image */}
            <Image
              src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=2000"
              alt="Mechanic working on an engine"
              fill
              className="object-cover object-center scale-105 hover:scale-100 transition-transform duration-1000"
              priority
            />
            {/* Dark gradient overlay for contrast */}
            <div className="absolute inset-0 bg-gradient-to-r from-background/20 to-transparent" />

            {/* Overlapping Info Box (Renovation style) */}
            <div className="absolute bottom-0 left-0 bg-secondary flex items-stretch shadow-2xl transform -translate-x-4 lg:-translate-x-12 translate-y-4 lg:translate-y-8 rounded-tr-3xl overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
              {/* Play Button Area */}
              <div className="bg-primary p-6 lg:p-8 flex items-center justify-center cursor-pointer group-hover:bg-white group-hover:text-primary transition-colors">
                <Play
                  className="w-8 h-8 text-white group-hover:text-primary ml-1"
                  fill="currentColor"
                />
              </div>
              {/* Stats/Text Area */}
              <div className="px-6 lg:px-8 py-6 flex flex-col justify-center min-w-[200px]">
                <span className="text-3xl font-extrabold text-white">15+</span>
                <span className="text-xs font-bold text-white/70 uppercase tracking-widest mt-1">
                  Years Experience
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Background Element */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[40rem] h-[40rem] bg-primary/5 rounded-full blur-3xl -z-10" />
    </section>
  )
}
