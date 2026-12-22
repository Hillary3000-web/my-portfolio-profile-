import { Syne, Fredoka, Inter, Space_Mono } from 'next/font/google'
import './home.css'
import { metadata as base, JsonLd } from '../../lib/meta'

const syne = Syne({ subsets: ['latin'], weight: ['700', '800'], variable: '--font-syne', display: 'swap' })
const fredoka = Fredoka({ subsets: ['latin'], weight: ['600', '700'], variable: '--font-fredoka', display: 'swap' })
const inter = Inter({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-inter', display: 'swap' })
const spaceMono = Space_Mono({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-space-mono', display: 'swap' })

export const metadata = base

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <JsonLd />
      </head>
      <body className={`${syne.variable} ${fredoka.variable} ${inter.variable} ${spaceMono.variable}`}>
        {children}
      </body>
    </html>
  )
}
