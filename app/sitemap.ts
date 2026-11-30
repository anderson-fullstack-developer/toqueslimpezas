import type { MetadataRoute } from 'next'
import { business } from '@/lib/business'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${business.siteUrl}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${business.siteUrl}/politica-de-privacidade`, changeFrequency: 'yearly', priority: 0.3 },
  ]
}
