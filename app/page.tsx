import ContactSection from '@/components/ContactSection'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import StatsBar from '@/components/StatsBar'
import Testimonial from '@/components/Testimonial'
import WhyChooseUs from '@/components/WhyChooseUs'

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <WhyChooseUs />
      <StatsBar />
      <Testimonial />
      <ContactSection />
    </>
  )
}
