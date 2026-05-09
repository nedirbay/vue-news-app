export type Category =
  | 'general'
  | 'business'
  | 'technology'
  | 'sports'
  | 'entertainment'
  | 'health'
  | 'science'
  | 'world'

export interface Author {
  name: string
  avatar: string
  bio?: string
}

export interface Article {
  id: string
  slug: string
  title: string
  description: string
  content: string
  category: Category
  source: string
  author: Author
  imageUrl: string
  url: string
  publishedAt: string // ISO
  readMinutes: number
  tags: string[]
  trending?: boolean
  featured?: boolean
}

export interface ArticleQuery {
  category?: Category | 'all'
  query?: string
  page?: number
  pageSize?: number
  tag?: string
  sort?: 'latest' | 'popular'
}

export interface PaginatedArticles {
  items: Article[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}

export const CATEGORIES: { key: Category; label: string; icon: string }[] = [
  { key: 'general', label: 'Top stories', icon: 'Star' },
  { key: 'world', label: 'World', icon: 'Compass' },
  { key: 'business', label: 'Business', icon: 'TrendCharts' },
  { key: 'technology', label: 'Technology', icon: 'Cpu' },
  { key: 'sports', label: 'Sports', icon: 'Football' },
  { key: 'entertainment', label: 'Entertainment', icon: 'VideoCamera' },
  { key: 'health', label: 'Health', icon: 'FirstAidKit' },
  { key: 'science', label: 'Science', icon: 'Magnet' },
]
