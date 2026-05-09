import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import type { Article } from '@/types/article'

const STORAGE_KEY = 'vue-news-app:bookmarks:v1'

interface BookmarkRecord {
  article: Article
  savedAt: string
}

const load = (): BookmarkRecord[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed as BookmarkRecord[]
  } catch {
    return []
  }
}

export const useBookmarksStore = defineStore('bookmarks', () => {
  const records = ref<BookmarkRecord[]>(load())

  watch(
    records,
    (next) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        /* ignore quota errors */
      }
    },
    { deep: true },
  )

  const idSet = computed(() => new Set(records.value.map((r) => r.article.id)))

  const items = computed(() =>
    [...records.value].sort(
      (a, b) => +new Date(b.savedAt) - +new Date(a.savedAt),
    ),
  )

  function isBookmarked(id: string) {
    return idSet.value.has(id)
  }

  function add(article: Article) {
    if (isBookmarked(article.id)) return
    records.value.push({ article, savedAt: new Date().toISOString() })
  }

  function remove(id: string) {
    records.value = records.value.filter((r) => r.article.id !== id)
  }

  function toggle(article: Article) {
    if (isBookmarked(article.id)) remove(article.id)
    else add(article)
  }

  function clear() {
    records.value = []
  }

  return { records, items, isBookmarked, add, remove, toggle, clear }
})
