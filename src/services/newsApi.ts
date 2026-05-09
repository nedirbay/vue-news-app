import { ARTICLES } from '@/data/articles'
import type {
  Article,
  ArticleQuery,
  Category,
  PaginatedArticles,
} from '@/types/article'

/**
 * Mock news API. Designed to mirror the shape of a real REST client so it can
 * be swapped out for `axios.get('/articles', { params })` later.
 *
 * Every method simulates network latency to keep loading states realistic.
 */

const DEFAULT_LATENCY = 350

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

const matchesQuery = (article: Article, q: string): boolean => {
  const needle = q.trim().toLowerCase()
  if (!needle) return true
  const haystack = [
    article.title,
    article.description,
    article.source,
    article.author.name,
    article.tags.join(' '),
    article.category,
  ]
    .join(' ')
    .toLowerCase()
  return needle
    .split(/\s+/)
    .filter(Boolean)
    .every((token) => haystack.includes(token))
}

const sortArticles = (
  items: Article[],
  sort: ArticleQuery['sort'] = 'latest',
): Article[] => {
  const cloned = [...items]
  if (sort === 'popular') {
    cloned.sort((a, b) => {
      const aw = (a.trending ? 2 : 0) + (a.featured ? 1 : 0)
      const bw = (b.trending ? 2 : 0) + (b.featured ? 1 : 0)
      if (bw !== aw) return bw - aw
      return +new Date(b.publishedAt) - +new Date(a.publishedAt)
    })
  } else {
    cloned.sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt))
  }
  return cloned
}

export async function fetchArticles(
  query: ArticleQuery = {},
): Promise<PaginatedArticles> {
  await sleep(DEFAULT_LATENCY)
  const {
    category = 'all',
    query: q = '',
    page = 1,
    pageSize = 9,
    tag,
    sort = 'latest',
  } = query

  let items = ARTICLES.slice()
  if (category && category !== 'all') {
    items = items.filter((a) => a.category === category)
  }
  if (tag) {
    items = items.filter((a) => a.tags.includes(tag))
  }
  if (q) {
    items = items.filter((a) => matchesQuery(a, q))
  }

  items = sortArticles(items, sort)

  const total = items.length
  const start = (page - 1) * pageSize
  const end = start + pageSize
  const sliced = items.slice(start, end)
  return {
    items: sliced,
    total,
    page,
    pageSize,
    hasMore: end < total,
  }
}

export async function fetchTrending(limit = 5): Promise<Article[]> {
  await sleep(DEFAULT_LATENCY / 2)
  return ARTICLES.filter((a) => a.trending)
    .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt))
    .slice(0, limit)
}

export async function fetchFeatured(): Promise<Article[]> {
  await sleep(DEFAULT_LATENCY / 2)
  return ARTICLES.filter((a) => a.featured).sort(
    (a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt),
  )
}

export async function fetchArticleBySlug(slug: string): Promise<Article | null> {
  await sleep(DEFAULT_LATENCY / 2)
  return ARTICLES.find((a) => a.slug === slug) ?? null
}

export async function fetchRelated(
  article: Article,
  limit = 4,
): Promise<Article[]> {
  await sleep(DEFAULT_LATENCY / 2)
  const others = ARTICLES.filter((a) => a.id !== article.id)
  const scored = others.map((a) => {
    let score = 0
    if (a.category === article.category) score += 3
    score += a.tags.filter((t) => article.tags.includes(t)).length * 2
    if (a.source === article.source) score += 1
    return { article: a, score }
  })
  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score
    return +new Date(b.article.publishedAt) - +new Date(a.article.publishedAt)
  })
  return scored.slice(0, limit).map((s) => s.article)
}

export async function fetchSources(): Promise<string[]> {
  await sleep(50)
  return Array.from(new Set(ARTICLES.map((a) => a.source))).sort()
}

export async function fetchCategoryCounts(): Promise<Record<Category, number>> {
  await sleep(50)
  const counts = {} as Record<Category, number>
  for (const a of ARTICLES) {
    counts[a.category] = (counts[a.category] ?? 0) + 1
  }
  return counts
}
