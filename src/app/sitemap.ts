import { MetadataRoute } from 'next'
import { ARTICLES } from '@/content/insights'
import { SITE_URL } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL

  const routes = [
    '',
    '/ai-agents',
    '/automation',
    '/software',
    '/website-design-kanpur',
    '/website-design-uttar-pradesh',
    '/tools',
    '/work',
    '/about',
    '/insights',
    '/ai-updates',
    '/tools',
    '/contact',
    '/privacy-policy',
    '/terms',

    ...ARTICLES.map((a) => `/insights/${a.slug}`)
  ]

  return [...new Set(routes)].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8,
  }))
}

export const dynamic = "force-static";
