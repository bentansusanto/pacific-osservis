import ContactSection from '@/components/ContactSection'
import Hero from '@/components/Hero'
import Portfolio from '@/components/Portfolio'
import Services from '@/components/Services'
import StatsBar from '@/components/StatsBar'
import Testimonial from '@/components/Testimonial'
import WhyChooseUs from '@/components/WhyChooseUs'

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Portfolio />
      <WhyChooseUs />
      <StatsBar />
      <Testimonial />
      <ContactSection />
    </>
  )
}
