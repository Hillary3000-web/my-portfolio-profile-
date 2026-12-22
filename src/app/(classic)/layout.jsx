import { Syne, Inter, Space_Mono } from 'next/font/google'
import './classic.css'
import { metadata as base, JsonLd } from '../../lib/meta'

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
  display: 'swap',
})

export const metadata = {
  ...base,
  title: 'Hillary Chukwuma Prince | Classic portfolio',
  alternates: { canonical: '/classic' },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <JsonLd />
      </head>
      <body className={`${syne.variable} ${inter.variable} ${spaceMono.variable}`}>
        {children}
      </body>
    </html>
  )
}
