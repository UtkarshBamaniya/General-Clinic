import type { MetadataRoute } from 'next'
import { clinic } from '@/config/clinic'

export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${clinic.seo.siteUrl}/sitemap.xml`,
    host: new URL(clinic.seo.siteUrl).host,
  }
}
