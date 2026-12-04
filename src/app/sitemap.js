import { SITE_URL } from '../lib/seo'
import { featureDetails } from '../data/features'
import { blogPosts } from '../data/blog'
import { pakistanCities } from '../data/cities'

export default function sitemap() {
  const staticRoutes = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/features', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/pharmacy-software', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/pricing', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/blog', priority: 0.85, changeFrequency: 'weekly' },
    { path: '/about', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/contact', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' },
    { path: '/terms', priority: 0.3, changeFrequency: 'yearly' },
  ]

  const featureRoutes = featureDetails.map((f) => ({
    url: `${SITE_URL}/features/${f.slug}`,
    lastModified: new Date('2026-12-01'),
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  const cityRoutes = pakistanCities.map((c) => ({
    url: `${SITE_URL}/pharmacy-software/${c.slug}`,
    lastModified: new Date('2026-12-01'),
    changeFrequency: 'monthly',
    priority: 0.85,
  }))

  const blogRoutes = blogPosts.map((p) => ({
    url: `${SITE_URL}/blog/${p.slug}`,
    lastModified: new Date(p.updatedAt || p.publishedAt),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  return [
    ...staticRoutes.map((r) => ({
      url: `${SITE_URL}${r.path}`,
      lastModified: new Date('2026-12-01'),
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    ...featureRoutes,
    ...cityRoutes,
    ...blogRoutes,
  ]
}
