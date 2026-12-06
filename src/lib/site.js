// The site's public address, used for the canonical URL, social previews,
// sitemap.xml and robots.txt. Set NEXT_PUBLIC_SITE_URL when moving to a custom domain.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://my-portfolio-profile-tpnb.vercel.app'
).replace(/\/+$/, '')
