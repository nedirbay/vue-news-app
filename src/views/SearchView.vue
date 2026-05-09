<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'

import { useRoute, useRouter } from 'vue-router'
import { useDebounceFn } from '@vueuse/core'
import { Search } from '@element-plus/icons-vue'
import { useNewsStore } from '@/stores/news'
import ArticleCard from '@/components/ArticleCard.vue'
import ArticleCardSkeleton from '@/components/ArticleCardSkeleton.vue'
import EmptyState from '@/components/EmptyState.vue'
import { useIntersection } from '@/composables/useInfiniteScroll'

const route = useRoute()
const router = useRouter()
const news = useNewsStore()

const term = ref(String(route.query.q ?? ''))

const debounced = useDebounceFn((value: string) => {
  router.replace({ query: { ...route.query, q: value || undefined } })
  news.setQuery(value)
}, 250)

watch(term, (next) => debounced(next))

const sentinel = ref<HTMLElement | null>(null)
useIntersection(sentinel, () => {
  if (news.hasMore && !news.loading && !news.loadingMore) {
    void news.loadMore()
  }
})

onMounted(() => {
  news.category = 'all'
  news.tag = undefined
  news.setQuery(term.value)
})
</script>

<template>
  <div class="space-y-6">
    <header class="space-y-3">
      <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">Search</h1>
      <el-input
        v-model="term"
        size="large"
        placeholder="Search articles, topics, sources, authors…"
        clearable
      >
        <template #prefix>
          <el-icon><Search /></el-icon>
        </template>
      </el-input>
      <p class="muted text-sm" v-if="term">
        {{ news.total }} result{{ news.total === 1 ? '' : 's' }} for
        “<span class="font-medium" style="color: var(--app-text)">{{ term }}</span>”
      </p>
    </header>

    <div v-if="news.loading" class="grid grid-cols-1 md:grid-cols-2 gap-5">
      <ArticleCardSkeleton v-for="i in 6" :key="i" />
    </div>

    <div v-else-if="!term">
      <EmptyState
        icon="🔎"
        title="Start typing to search"
        description="Find stories by keyword, source, author or topic."
      />
    </div>

    <div v-else-if="news.isEmpty">
      <EmptyState
        icon="🤷"
        title="No results"
        :description="`We couldn’t find anything for “${term}”.`"
      />
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-5">
      <ArticleCard v-for="a in news.items" :key="a.id" :article="a" />
    </div>

    <div ref="sentinel" class="h-2" aria-hidden="true" />

    <div v-if="news.loadingMore" class="grid grid-cols-1 md:grid-cols-2 gap-5">
      <ArticleCardSkeleton v-for="i in 2" :key="`m-${i}`" />
    </div>
  </div>
</template>
