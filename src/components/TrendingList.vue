<script setup lang="ts">
import { useRouter } from 'vue-router'
import type { Article } from '@/types/article'
import { formatRelative } from '@/composables/useFormatDate'

interface Props {
  articles: Article[]
  title?: string
}
withDefaults(defineProps<Props>(), { title: 'Trending now' })

const router = useRouter()
function open(slug: string) {
  router.push({ name: 'article', params: { slug } })
}
</script>

<template>
  <section class="surface p-5">
    <div class="flex items-center justify-between mb-4">
      <h3 class="font-semibold tracking-tight">{{ title }}</h3>
      <span class="text-xs muted">Updated live</span>
    </div>
    <ol class="space-y-3">
      <li
        v-for="(a, i) in articles"
        :key="a.id"
        class="flex gap-3 cursor-pointer group"
        @click="open(a.slug)"
      >
        <div
          class="text-2xl font-bold w-8 shrink-0"
          style="color: var(--app-accent)"
        >
          {{ String(i + 1).padStart(2, '0') }}
        </div>
        <div class="flex-1 min-w-0">
          <div class="text-xs muted mb-1">
            {{ a.source }} · {{ formatRelative(a.publishedAt) }}
          </div>
          <p
            class="text-sm font-medium leading-snug line-clamp-2 group-hover:text-[color:var(--app-accent)]"
          >
            {{ a.title }}
          </p>
        </div>
      </li>
    </ol>
  </section>
</template>
