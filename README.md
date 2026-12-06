# Hillary Chukwuma Prince — Portfolio

[![CI](https://github.com/Hillary3000-web/my-portfolio-profile-/actions/workflows/ci.yml/badge.svg)](https://github.com/Hillary3000-web/my-portfolio-profile-/actions/workflows/ci.yml)
![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=flat-square&logo=tailwind-css&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-deployed-000000?style=flat-square&logo=vercel)

Personal portfolio for Hillary Chukwuma Prince, a backend engineer based in Port Harcourt, Nigeria.

**Live:** [my-portfolio-profile-tpnb.vercel.app](https://my-portfolio-profile-tpnb.vercel.app)

## Tech stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router, static export) |
| UI | React 19 |
| Styling | Tailwind CSS 3 with custom design tokens |
| Fonts | Syne · Inter · Space Mono via `next/font/google` |
| Animations | CSS keyframes + Intersection Observer (`useReveal`) |
| Contact form | Formspree |
| CI | GitHub Actions: build, export check, `npm audit` |
| Hosting | Vercel (deploys `main` automatically) |

## Features

- Featured projects with live screenshots, links to the running apps and their code
- Scroll-reveal fade-up animations on every section
- Infinite skills marquee ticker (pauses on hover)
- Sticky nav that turns solid on scroll, with a mobile menu
- Dark "night" sections alternating with light canvas sections
- SEO: Open Graph and Twitter cards, JSON-LD structured data, `sitemap.xml`, `robots.txt`

## Project structure

```
my-portfolio-profile-/
├── .github/workflows/ci.yml     # Build + audit on every push and pull request
├── src/
│   ├── app/
│   │   ├── globals.css          # Tailwind base + reveal animation + ticker keyframes
│   │   ├── layout.jsx           # Root layout: next/font, metadata, JSON-LD
│   │   ├── page.jsx             # Home page: composes all sections
│   │   ├── sitemap.js           # /sitemap.xml
│   │   └── robots.js            # /robots.txt
│   ├── components/
│   │   ├── Nav.jsx              # Fixed navbar with mobile menu
│   │   ├── Hero.jsx             # Photo, headline, stats, resume download
│   │   ├── About.jsx            # Bio + contact links
│   │   ├── Ticker.jsx           # Scrolling skills marquee
│   │   ├── Projects.jsx         # Featured projects + "also built" list
│   │   ├── Infrastructure.jsx   # How the site is built and deployed
│   │   ├── Contact.jsx          # Formspree contact form + direct links
│   │   └── Footer.jsx
│   ├── hooks/useReveal.js       # Intersection Observer scroll-reveal hook
│   └── lib/site.js              # The site's public URL (canonical, sitemap, previews)
└── public/
    ├── hillary.jpg              # Profile photo
    ├── resume.pdf
    ├── projects/                # Project screenshots
    └── favicon.svg
```

## Getting started

**Prerequisites:** Node.js 20.9+

```bash
git clone https://github.com/Hillary3000-web/my-portfolio-profile-.git
cd my-portfolio-profile-
npm ci
npm run dev          # http://localhost:3000
```

```bash
npm run build        # static site in out/
```

## Environment variables

Set these in `.env.local` locally, and in the Vercel project settings for production.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_FORMSPREE_ID` | The Formspree form ID the contact form posts to |
| `NEXT_PUBLIC_SITE_URL` | Optional. The public URL used for the canonical link, social previews, `sitemap.xml` and `robots.txt`. Defaults to the Vercel URL; set it when moving to a custom domain |

## Deployment

```
git push → GitHub Actions (build + audit) → Vercel → CDN over HTTPS
```

Vercel builds and deploys every push to `main`, and creates a preview for every pull request.
Next on the list: serve the same static build from AWS S3 + CloudFront with a custom domain.

## Contact

- **Email**: princehillary813@gmail.com
- **LinkedIn**: [chukwuma-hillary](https://linkedin.com/in/chukwuma-hillary-318b09337)
- **GitHub**: [Hillary3000-web](https://github.com/Hillary3000-web)
- **Location**: Port Harcourt, Nigeria
