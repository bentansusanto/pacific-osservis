'use client'

import { MessageCircle } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function FloatingChat() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Slight delay before showing to draw attention
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 transition-all duration-700 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}
    >
      {/* Tooltip */}
      <div className="absolute -top-12 right-0 bg-white text-sm text-gray-800 px-4 py-2 rounded-lg shadow-lg whitespace-nowrap opacity-0 md:group-hover:opacity-100 transition-opacity pointer-events-none after:content-[''] after:absolute after:top-full after:right-6 after:-translate-x-1/2 after:border-8 after:border-transparent after:border-t-white">
        Need a ride? Chat with us!
      </div>

      <Link
        href="https://wa.me/6281234567890" // Placeholder WhatsApp Number
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl hover:bg-[#20bd5c] hover:scale-110 transition-all duration-300 focus:outline-hidden focus:ring-4 focus:ring-[#25D366]/50"
        aria-label="Chat on WhatsApp"
      >
        {/* Pulse effect rings */}
        <span className="absolute inline-flex w-full h-full rounded-full bg-[#25D366] opacity-30 animate-ping"></span>
        <span className="absolute inline-flex w-12 h-12 rounded-full bg-[#25D366] opacity-40 animate-pulse"></span>

        <MessageCircle className="w-7 h-7 relative z-10" />
      </Link>
    </div>
  )
}
