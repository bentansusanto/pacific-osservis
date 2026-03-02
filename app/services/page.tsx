import PageHeader from '@/components/PageHeader'
import Services from '@/components/Services'
import StatsBar from '@/components/StatsBar'
import WhyChooseUs from '@/components/WhyChooseUs'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Our Services | Osservis Auto Repair',
  description:
    'Explore our comprehensive range of auto repair and maintenance services for cars, minibuses, and buses.',
}

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Our Services" breadcrumbs={[{ label: 'Services', href: '/services' }]} />
      <Services />
      <WhyChooseUs />
      <div className="pb-24">
        <StatsBar />
      </div>
    </>
  )
}
