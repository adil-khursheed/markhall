import type { MetadataRoute } from 'next'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://markhall.in'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: ['/', '/login'],
      disallow: ['/admin', '/api', '/dashboard', '/tutor', '/practice', '/mock', '/profile'],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
