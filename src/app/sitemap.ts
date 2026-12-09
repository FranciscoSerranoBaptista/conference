import type { MetadataRoute } from 'next'

import { links } from '@/lib/facts'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: links.site,
      lastModified: new Date('2026-07-29'),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ]
}
