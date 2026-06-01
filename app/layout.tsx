import FloatingChat from '@/components/FloatingChat'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import type { Metadata } from 'next'
import { Inter, Outfit } from 'next/font/google'
import './globals.css'

const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
})

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Osservis | Expert Auto & Bus Repair Services',
  description:
    'Professional repair and maintenance services for cars, minibuses, and buses. Trust Osservis for reliable automotive solutions and fleet management.',
  openGraph: {
    title: 'Osservis Auto Repair',
    description: 'Expert automotive and bus maintenance solutions.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${outfit.variable} antialiased min-h-screen flex flex-col font-sans`}
      >
        <Header />
        <main className="flex-grow pt-20 flex flex-col">{children}</main>
        <Footer />
        <FloatingChat />
      </body>
    </html>
  )
}
