import type { MetadataRoute } from 'next'

const SITE_URL = 'https://search.acuity.institute'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/auth/', '/login', '/relay/', '/share/']
      }
    ],
    sitemap: `${SITE_URL}/sitemap.xml`
  }
}
