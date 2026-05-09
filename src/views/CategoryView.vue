<script setup lang="ts">
import { computed, watch, onMounted, ref } from 'vue'
import { useNewsStore } from '@/stores/news'
import ArticleCard from '@/components/ArticleCard.vue'
import ArticleCardSkeleton from '@/components/ArticleCardSkeleton.vue'
import EmptyState from '@/components/EmptyState.vue'
import { CATEGORIES } from '@/types/article'
import type { Category } from '@/types/article'
import { useIntersection } from '@/composables/useInfiniteScroll'

interface Props {
  category: string
}
const props = defineProps<Props>()
const news = useNewsStore()

const meta = computed(() =>
  CATEGORIES.find((c) => c.key === props.category) ?? {
    key: props.category as Category,
    label: props.category,
    icon: 'Star',
  },
)

const sentinel = ref<HTMLElement | null>(null)
useIntersection(sentinel, () => {
  if (news.hasMore && !news.loading && !news.loadingMore) {
    void news.loadMore()
  }
})

async function fetchForCategory(c: string) {
  news.category = c as Category
  news.query = ''
  news.tag = undefined
  await news.load(true)
}

watch(() => props.category, (next) => fetchForCategory(next))
onMounted(() => fetchForCategory(props.category))
</script>

<template>
  <div class="space-y-6">
    <header class="flex items-end justify-between gap-4 flex-wrap">
      <div>
        <div class="text-xs uppercase tracking-wider muted">Category</div>
        <h1 class="text-2xl sm:text-3xl font-bold tracking-tight capitalize">
          {{ meta.label }}
        </h1>
        <p class="muted text-sm mt-1">
          {{ news.total }} {{ news.total === 1 ? 'story' : 'stories' }} in {{ meta.label }}.
        </p>
      </div>
    </header>

    <div v-if="news.loading" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      <ArticleCardSkeleton v-for="i in news.pageSize" :key="i" />
    </div>
    <div v-else-if="news.isEmpty">
      <EmptyState
        title="No stories yet"
        description="There are no stories in this category right now. Check back soon."
      />
    </div>
    <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      <ArticleCard v-for="a in news.items" :key="a.id" :article="a" />
    </div>

    <div ref="sentinel" class="h-2" aria-hidden="true" />

    <div v-if="news.loadingMore" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      <ArticleCardSkeleton v-for="i in 3" :key="`m-${i}`" />
    </div>

    <div
      v-if="!news.loading && !news.hasMore && news.items.length > 0"
      class="text-center muted text-sm py-6"
    >
      End of {{ meta.label }}.
    </div>
  </div>
</template>
