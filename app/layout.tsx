import './globals.css'
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const viewport: Viewport = {
  themeColor: '#07081c',
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  title: 'Kapil Yaduwanshi | Real Estate Consultant & Property Advisor in Indore',
  description:
    'Trusted Real Estate Consultant & Property Advisor in Indore, Madhya Pradesh. Explore Arihant Pride, Navratan Gold City, Parshwanath Nath Green Patel, and Vinayak Grand.',
  keywords: [
    'Kapil Yaduwanshi',
    'Indore Real Estate',
    'Property Advisor Indore',
    'Arihant Pride Indore',
    'Navratan Gold City Indore',
    'Parshwanath Nath Green Patel Indore',
    'Vinayak Grand Indore',
    'Residential Plots Indore',
    'Gated Township Indore',
    'Realtor Indore',
  ],
  authors: [{ name: 'Kapil Yaduwanshi' }],
  creator: 'Kapil Yaduwanshi',
  referrer: 'strict-origin-when-cross-origin',
  openGraph: {
    title: 'Kapil Yaduwanshi | Real Estate Consultant & Property Advisor in Indore',
    description:
      'Explore verified residential townships, plots, and homes in Indore including Arihant Pride, Navratan Gold City, Parshwanath Nath Green Patel, and Vinayak Grand.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Kapil Yaduwanshi',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kapil Yaduwanshi | Indore Real Estate & Property Advisor',
    description:
      'Verified residential plots, gated townships, and homes in Indore with transparent documentation and guided site visits.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.12),transparent_24%),radial-gradient(circle_at_80%_20%,rgba(16,185,129,0.06),transparent_20%),#0b1324] text-slate-100 antialiased selection:bg-blue-500/30 selection:text-white">
          <Navbar />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
