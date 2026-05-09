<script setup lang="ts">
import { onMounted, computed, watch, ref } from 'vue'
import { useNewsStore } from '@/stores/news'
import HeroCarousel from '@/components/HeroCarousel.vue'
import TrendingList from '@/components/TrendingList.vue'
import CategoryTabs from '@/components/CategoryTabs.vue'
import ArticleCard from '@/components/ArticleCard.vue'
import ArticleCardSkeleton from '@/components/ArticleCardSkeleton.vue'
import EmptyState from '@/components/EmptyState.vue'
import { useIntersection } from '@/composables/useInfiniteScroll'

const news = useNewsStore()

const sortOptions = [
  { label: 'Latest', value: 'latest' as const },
  { label: 'Popular', value: 'popular' as const },
]

const skeletonCount = computed(() => news.pageSize)

const sentinel = ref<HTMLElement | null>(null)
useIntersection(sentinel, () => {
  if (news.hasMore && !news.loading && !news.loadingMore) {
    void news.loadMore()
  }
})

onMounted(async () => {
  await Promise.all([news.loadHero(), news.load(true)])
})

watch(
  () => news.error,
  (e) => {
    if (e) console.error(e)
  },
)
</script>

<template>
  <div class="space-y-8">
    <section class="space-y-4">
      <div class="flex items-end justify-between gap-4">
        <div>
          <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">Today’s top stories</h1>
          <p class="muted text-sm mt-1">
            Curated highlights from the world’s leading newsrooms.
          </p>
        </div>
      </div>
      <HeroCarousel :articles="news.featured" />
    </section>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <section class="lg:col-span-2 space-y-5">
        <div class="flex items-center justify-between flex-wrap gap-3">
          <h2 class="text-xl font-semibold tracking-tight">Latest news</h2>
          <div class="flex items-center gap-3">
            <el-segmented
              v-model="news.sort"
              :options="sortOptions"
              @change="(v: 'latest' | 'popular') => news.setSort(v)"
            />
          </div>
        </div>

        <CategoryTabs
          :model-value="news.category"
          @update:model-value="news.setCategory($event)"
        />

        <div v-if="news.loading" class="grid grid-cols-1 md:grid-cols-2 gap-5">
          <ArticleCardSkeleton v-for="i in skeletonCount" :key="i" />
        </div>

        <div v-else-if="news.isEmpty">
          <EmptyState
            title="No stories match your filters"
            description="Try a different category or clear your search."
          >
            <el-button class="mt-4" type="primary" @click="news.reset()">
              Reset filters
            </el-button>
          </EmptyState>
        </div>

        <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-5">
          <ArticleCard v-for="a in news.items" :key="a.id" :article="a" />
        </div>

        <div ref="sentinel" class="h-2" aria-hidden="true" />

        <div v-if="news.loadingMore" class="grid grid-cols-1 md:grid-cols-2 gap-5">
          <ArticleCardSkeleton v-for="i in 2" :key="`m-${i}`" />
        </div>

        <div
          v-if="!news.loading && !news.hasMore && news.items.length > 0"
          class="text-center muted text-sm py-6"
        >
          You’re all caught up — {{ news.items.length }} stories shown.
        </div>
      </section>

      <aside class="space-y-5">
        <TrendingList :articles="news.trending" />
        <section class="surface p-5">
          <h3 class="font-semibold tracking-tight">Subscribe to the brief</h3>
          <p class="muted text-sm mt-1">
            A 5-minute morning briefing, weekdays. Free, no spam.
          </p>
          <el-input
            class="mt-3"
            placeholder="you@domain.com"
            type="email"
          >
            <template #append>
              <el-button type="primary">Join</el-button>
            </template>
          </el-input>
        </section>
      </aside>
    </div>
  </div>
</template>
