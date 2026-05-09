<script setup lang="ts">
import { useRouter } from 'vue-router'
import type { Article } from '@/types/article'
import { formatRelative } from '@/composables/useFormatDate'

interface Props {
  articles: Article[]
}
defineProps<Props>()
const router = useRouter()
function open(slug: string) {
  router.push({ name: 'article', params: { slug } })
}
</script>

<template>
  <el-carousel
    v-if="articles.length"
    :interval="5500"
    height="380px"
    arrow="hover"
    indicator-position="outside"
    class="rounded-2xl overflow-hidden"
  >
    <el-carousel-item v-for="a in articles" :key="a.id">
      <article
        class="relative h-full w-full cursor-pointer overflow-hidden"
        @click="open(a.slug)"
      >
        <img
          :src="a.imageUrl"
          :alt="a.title"
          class="absolute inset-0 h-full w-full object-cover"
        />
        <div
          class="absolute inset-0"
          style="background: linear-gradient(0deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.25) 50%, rgba(0,0,0,0.05) 100%);"
        />
        <div class="relative h-full flex flex-col justify-end p-6 md:p-10 text-white max-w-3xl">
          <div class="flex items-center gap-2 mb-3">
            <el-tag size="small" effect="dark" round>{{ a.category }}</el-tag>
            <el-tag v-if="a.trending" size="small" type="danger" effect="dark" round>
              Trending
            </el-tag>
            <span class="text-xs opacity-80">{{ a.source }} · {{ formatRelative(a.publishedAt) }}</span>
          </div>
          <h2 class="text-xl md:text-3xl font-semibold leading-tight">
            {{ a.title }}
          </h2>
          <p class="hidden md:block opacity-90 mt-3 line-clamp-2 max-w-2xl">
            {{ a.description }}
          </p>
        </div>
      </article>
    </el-carousel-item>
  </el-carousel>
</template>
