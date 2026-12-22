import { SITE_URL } from '../lib/site'

export const dynamic = 'force-static'

export default function sitemap() {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...['classic', 'motion'].map(v => ({
      url: `${SITE_URL}/${v}/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    })),
  ]
}
