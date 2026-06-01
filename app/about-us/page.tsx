import PageHeader from '@/components/PageHeader'
import StatsBar from '@/components/StatsBar'
import WhyChooseUs from '@/components/WhyChooseUs'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us | Osservis Auto Repair',
  description: 'Learn more about Osservis and our commitment to expert auto repair services.',
}

export default function AboutUsPage() {
  return (
    <div className="flex flex-col flex-grow bg-gray-50">
      <PageHeader title="About Us" breadcrumbs={[{ label: 'About Us', href: '/about-us' }]} />
      <div className="flex-grow">
        <WhyChooseUs />
        <div className="pb-24">
          <StatsBar />
        </div>
      </div>
    </div>
  )
}
