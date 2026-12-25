import type { MetadataRoute } from 'next'
import { getAllPosts, isListedInSearch, isPublished } from '@/lib/blog-posts'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://signalstructure.ai'

  // Only list pages that are publicly indexable. Retired/paused pages
  // (/services, /client-knowledge, /how-it-works, /our-approach) and blog
  // posts hidden from search are intentionally excluded so we never tell
  // crawlers to index a page we've hidden.
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/signal-score-report`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/signal-watch`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/signal-pulse`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/signal-pulse/quiz`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/mcp-setup`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/prompt-pack`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/book`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/signal-services`,
      lastModified: new Date('2026-08-13'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/why-this-matters`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/speaking`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/resources`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms-of-visibility`,
      lastModified: new Date('2026-12-04'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    // Terms of Visibility pieces join the sitemap on their date (same rule as blog posts).
    ...(isPublished({ date: '2026-12-27' })
      ? [{
          url: `${baseUrl}/terms-of-visibility/what-changed-in-the-fine-print-q4-2026`,
          lastModified: new Date('2026-12-27'),
          changeFrequency: 'monthly' as const,
          priority: 0.8,
        }]
      : []),
    {
      url: `${baseUrl}/terms-of-visibility/who-benefits-when-you-click-accept`,
      lastModified: new Date('2026-12-04'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/resources/chatgpt-business-hub-nine-days-later`,
      lastModified: new Date('2026-11-20'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/resources/chatgpt-business-hub-fine-print`,
      lastModified: new Date('2026-11-20'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/resources/the-invisible-business`,
      lastModified: new Date('2026-05-01'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/resources/triangle-ai-visibility-study`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]

  // getAllPosts() leaves out posts with a future date and puts the newest first.
  const listedPosts = getAllPosts().filter(isListedInSearch)
  const blogPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/blog`,
      lastModified: listedPosts[0] ? new Date(listedPosts[0].date) : undefined,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    ...listedPosts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]

  return [...staticPages, ...blogPages]
}
