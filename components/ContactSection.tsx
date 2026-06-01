import { ArrowRight, Clock, Mail, MapPin, PhoneCall } from 'lucide-react'

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-gray-50 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="bg-white rounded-[2.5rem] shadow-md overflow-hidden flex flex-col lg:flex-row border border-gray-100 relative z-10">
          {/* Left Side - Contact Info (Dark Theme) */}
          <div className="lg:w-2/5 bg-secondary text-white p-10 lg:p-16 relative overflow-hidden flex flex-col justify-between">
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-primary/20 rounded-full blur-2xl pointer-events-none transform-gpu" />
            <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-primary/10 rounded-full blur-2xl pointer-events-none transform-gpu" />

            <div className="relative z-10 mb-12">
              <h3 className="text-3xl font-heading font-extrabold mb-4">Get in Touch</h3>
              <p className="text-white/70 leading-relaxed text-sm lg:text-base">
                Ready to schedule a service or need a repair estimate? Our expert technicians are
                standing by to assist you.
              </p>
            </div>

            <div className="space-y-8 relative z-10 flex-grow">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <PhoneCall className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white/50 uppercase tracking-wider mb-1">
                    Call Us 24/7
                  </h4>
                  <p className="text-base md:text-lg font-semibold">+62 812 3456 7890</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white/50 uppercase tracking-wider mb-1">
                    Email Support
                  </h4>
                  <p className="text-base md:text-lg font-semibold">service@osservis.com</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white/50 uppercase tracking-wider mb-1">
                    Visit Garage
                  </h4>
                  <p className="text-base text-white/90 leading-relaxed max-w-[200px]">
                    123 Mechanic Avenue, Auto District, Jakarta 12345
                  </p>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="relative z-10 mt-12 pt-8 border-t border-white/10">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-5 h-5 text-primary" />
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                  Business Hours
                </h4>
              </div>
              <ul className="space-y-2 text-sm text-white/70">
                <li className="flex justify-between">
                  <span>Monday - Friday</span> <span>08:00 - 18:00</span>
                </li>
                <li className="flex justify-between">
                  <span>Saturday</span> <span>09:00 - 15:00</span>
                </li>
                <li className="flex justify-between text-primary font-semibold">
                  <span>Sunday</span> <span>Closed</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Side - Contact Form (Light Theme) */}
          <div className="lg:w-3/5 p-10 lg:p-16 bg-white">
            <h3 className="text-3xl font-heading font-extrabold text-secondary mb-2">Book a Service</h3>
            <p className="text-muted-foreground mb-8 text-sm">
              Fill out the form below and we&apos;ll confirm your appointment shortly.
            </p>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="text-sm font-bold text-secondary uppercase tracking-wider"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    placeholder="John Doe"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="phone"
                    className="text-sm font-bold text-secondary uppercase tracking-wider"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    placeholder="+62 812 3456 7890"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="text-sm font-bold text-secondary uppercase tracking-wider"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="service"
                    className="text-sm font-bold text-secondary uppercase tracking-wider"
                  >
                    Service Required
                  </label>
                  <select
                    id="service"
                    defaultValue=""
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-secondary appearance-none cursor-pointer"
                  >
                    <option value="" disabled>
                      Select a service...
                    </option>
                    <option value="engine">Engine Diagnostics & Repair</option>
                    <option value="fleet">Bus/Fleet Maintenance</option>
                    <option value="electrical">AC & Electrical Systems</option>
                    <option value="brakes">Brake & Suspension Service</option>
                    <option value="general">General Servicing/Oil Change</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="message"
                  className="text-sm font-bold text-secondary uppercase tracking-wider"
                >
                  Message Details
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Describe the issue or specify your vehicle model..."
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all resize-none"
                ></textarea>
              </div>

              <button
                type="button"
                className="group flex items-center justify-center w-full px-8 py-4 text-sm font-bold tracking-wide text-white uppercase transition-all duration-300 bg-primary hover:bg-primary/90 mt-4 rounded-xl hover:shadow-lg hover:-translate-y-0.5"
              >
                Submit Request
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
