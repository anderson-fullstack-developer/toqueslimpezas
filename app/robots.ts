import type { MetadataRoute } from 'next'
import { business } from '@/lib/business'

// Demonstração: não indexar. Depois de aprovada (business.demo = false), o site fica aberto ao Google.
export default function robots(): MetadataRoute.Robots {
  if (business.demo) return { rules: { userAgent: '*', disallow: '/' } }
  return { rules: { userAgent: '*', allow: '/', disallow: '/__forms.html' }, sitemap: `${business.siteUrl}/sitemap.xml` }
}
