const stats = [
  {
    value: '15+',
    label: 'Years Experience',
    delay: '0',
  },
  {
    value: '50k+',
    label: 'Vehicles Repaired',
    delay: '100',
  },
  {
    value: '10k+',
    label: 'Happy Clients',
    delay: '200',
  },
  {
    value: '20+',
    label: 'Certified Mechanics',
    delay: '300',
  },
]

export default function StatsBar() {
  return (
    <section className="relative z-20 -mt-16 lg:-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-primary shadow-2xl rounded-2xl md:rounded-[2.5rem] overflow-hidden">
        {/* Decorative Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff1a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff1a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 divide-x-0 md:divide-x divide-white/20 relative">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`p-8 lg:p-12 text-center group hover:bg-white/5 transition-colors duration-500 animate-in fade-in slide-in-from-bottom-8`}
              style={{ animationDelay: `${stat.delay}ms`, animationFillMode: 'both' }}
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-white tracking-tight mb-2 group-hover:scale-110 transition-transform duration-500">
                {stat.value}
              </div>
              <div className="text-sm md:text-base font-bold text-white/80 uppercase tracking-widest">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
