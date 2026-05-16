import type { Metadata } from 'next'
import { Poppins, Open_Sans } from 'next/font/google'
import '../styles/globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['400', '600'],
  style: ['normal', 'italic'],
  variable: '--font-open-sans',
  display: 'swap',
})

const description =
  "Leoel Holdings is an innovation-driven venture studio and commercialisation platform. We research Africa's challenges, build market-fit solutions, and scale ventures designed to deliver better services, create lasting value, and endure across generations."

export const metadata: Metadata = {
  title: 'Leoel Holdings — Building the Future of Africa through Innovation',
  description,
  metadataBase: new URL('https://leoelholdings.com'),
  openGraph: {
    title: 'Leoel Holdings — Building the Future of Africa through Innovation',
    description,
    url: 'https://leoelholdings.com',
    siteName: 'Leoel Holdings',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Leoel Holdings — Building the Future of Africa through Innovation',
      },
    ],
    locale: 'en_GH',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Leoel Holdings — Building the Future of Africa through Innovation',
    description,
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  keywords: [
    'Leoel Holdings',
    'Africa',
    'venture studio',
    'innovation',
    'Ghana',
    'investment',
    'commercialisation',
    'Accra',
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${openSans.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
