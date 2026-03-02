import PageHeader from '@/components/PageHeader'
import Portfolio from '@/components/Portfolio'
import Testimonial from '@/components/Testimonial'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Our Garage | Osservis Auto Repair',
  description:
    'Take a look inside our state-of-the-art auto repair facilities and some of our recent work.',
}

export default function OurGaragePage() {
  return (
    <>
      <PageHeader title="Our Garage" breadcrumbs={[{ label: 'Our Garage', href: '/our-garage' }]} />
      <Portfolio />
      <Testimonial />
    </>
  )
}
