import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import {
  fetchArticles,
  fetchFeatured,
  fetchTrending,
} from '@/services/newsApi'
import type { Article, ArticleQuery, Category } from '@/types/article'

export const useNewsStore = defineStore('news', () => {
  const items = ref<Article[]>([])
  const featured = ref<Article[]>([])
  const trending = ref<Article[]>([])
  const total = ref(0)
  const page = ref(1)
  const pageSize = ref(9)
  const hasMore = ref(false)

  const category = ref<Category | 'all'>('all')
  const query = ref('')
  const tag = ref<string | undefined>(undefined)
  const sort = ref<'latest' | 'popular'>('latest')

  const loading = ref(false)
  const loadingMore = ref(false)
  const initialLoaded = ref(false)
  const error = ref<string | null>(null)

  const isEmpty = computed(() => !loading.value && items.value.length === 0)

  async function load(reset = true) {
    if (reset) {
      page.value = 1
      loading.value = true
    } else {
      loadingMore.value = true
    }
    error.value = null
    try {
      const params: ArticleQuery = {
        category: category.value,
        query: query.value,
        tag: tag.value,
        sort: sort.value,
        page: page.value,
        pageSize: pageSize.value,
      }
      const res = await fetchArticles(params)
      if (reset) {
        items.value = res.items
      } else {
        items.value = [...items.value, ...res.items]
      }
      total.value = res.total
      hasMore.value = res.hasMore
      initialLoaded.value = true
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Failed to load articles'
      error.value = message
    } finally {
      loading.value = false
      loadingMore.value = false
    }
  }

  async function loadMore() {
    if (!hasMore.value || loadingMore.value) return
    page.value += 1
    await load(false)
  }

  async function loadHero() {
    const [f, t] = await Promise.all([fetchFeatured(), fetchTrending(5)])
    featured.value = f
    trending.value = t
  }

  function setCategory(c: Category | 'all') {
    if (category.value === c) return
    category.value = c
    void load(true)
  }

  function setQuery(q: string) {
    query.value = q
    void load(true)
  }

  function setTag(t: string | undefined) {
    tag.value = t
    void load(true)
  }

  function setSort(s: 'latest' | 'popular') {
    if (sort.value === s) return
    sort.value = s
    void load(true)
  }

  function reset() {
    category.value = 'all'
    query.value = ''
    tag.value = undefined
    sort.value = 'latest'
    void load(true)
  }

  return {
    items,
    featured,
    trending,
    total,
    page,
    pageSize,
    hasMore,
    category,
    query,
    tag,
    sort,
    loading,
    loadingMore,
    initialLoaded,
    error,
    isEmpty,
    load,
    loadMore,
    loadHero,
    setCategory,
    setQuery,
    setTag,
    setSort,
    reset,
  }
})
