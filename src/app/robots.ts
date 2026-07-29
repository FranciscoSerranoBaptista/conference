import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://conference.franciscobaptista.com/sitemap.xml',
    host: 'https://conference.franciscobaptista.com',
  }
}
