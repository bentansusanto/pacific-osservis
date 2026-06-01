import ContactSection from '@/components/ContactSection'
import PageHeader from '@/components/PageHeader'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us | Osservis Auto Repair',
  description: 'Get in touch with Osservis for an auto repair estimate or to book an appointment.',
}

export default function ContactPage() {
  return (
    <div className="flex flex-col flex-grow bg-gray-50">
      <PageHeader title="Contact Us" breadcrumbs={[{ label: 'Contact', href: '/contact' }]} />
      <div className="flex-grow">
        <ContactSection />
      </div>
    </div>
  )
}
