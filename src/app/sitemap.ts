import { worksheets } from '@/content/worksheets'
import { MetadataRoute } from 'next'
import { ARTICLES } from '@/content/insights'
import { AI_UPDATES } from '@/content/ai-updates'
import { solutions } from '@/content/solutions'
import { SITE_URL } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL

  const routes = [
    '',
    '/ai-agents',
    '/automation',
    '/software',
    ...solutions.map(({ slug }) => '/software/' + slug),
    '/website-design-kanpur',
    '/website-design-uttar-pradesh',
    '/tools',
    ...worksheets.map(t => '/tools/' + t.slug),
    '/tools/job-description-keyword-extractor',
    '/tools/free-resume-builder-without-signup',
    '/tools/free-resume-builder-for-students',
    '/work',
    '/about',
    '/insights',
    '/ai-updates',
    '/contact',
    '/privacy-policy',
    '/terms',

    ...AI_UPDATES.map((u) => `/ai-updates/${u.slug}`),
    ...ARTICLES.map((a) => `/insights/${a.slug}`)
  ]

  return [...new Set(routes)].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8,
  }))
}

export const dynamic = "force-static";
