import { Syne, Inter, Space_Mono } from 'next/font/google'
import './globals.css'
import { SITE_URL } from '../lib/site'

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
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: '/' },
  title: 'Hillary Chukwuma Prince | Web & Backend Developer',
  description:
    'Web and backend developer in Port Harcourt, Nigeria. I build web apps with React, Node.js and Go, and put websites live on their own .com with SSL. Open to remote roles and freelance work.',
  keywords: ['web developer', 'backend engineer', 'website on custom domain', 'React', 'Node.js', 'Go', 'Django', 'GitHub Actions', 'Port Harcourt', 'Nigeria', 'remote developer'],
  authors: [{ name: 'Hillary Chukwuma Prince' }],
  openGraph: {
    title: 'Hillary Chukwuma Prince | Web & Backend Developer',
    description:
      'I build web apps and put websites live on their own .com with SSL. See my projects and get in touch.',
    url: '/',
    siteName: 'Hillary Chukwuma Prince',
    images: [{ url: '/hillary.jpg', width: 800, height: 600, alt: 'Hillary Chukwuma Prince' }],
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hillary Chukwuma Prince | Web & Backend Developer',
    description: 'I build web apps and put websites live on their own .com with SSL.',
    images: ['/hillary.jpg'],
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Hillary Chukwuma Prince',
  jobTitle: 'Backend Engineer',
  email: 'princehillary813@gmail.com',
  sameAs: [
    'https://github.com/Hillary3000-web',
    'https://linkedin.com/in/chukwuma-hillary-318b09337',
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Port Harcourt',
    addressCountry: 'NG',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${syne.variable} ${inter.variable} ${spaceMono.variable}`}>
        {children}
      </body>
    </html>
  )
}
