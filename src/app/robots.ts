import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://conference.landleadership.org/sitemap.xml',
    host: 'https://conference.landleadership.org',
  }
}
