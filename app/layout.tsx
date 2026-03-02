import FloatingChat from '@/components/FloatingChat'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-grow pt-20">{children}</main>
        <Footer />
        <FloatingChat />
      </body>
    </html>
  )
}
