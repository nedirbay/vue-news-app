<script setup lang="ts">
import { ref, watch, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import {
  ArrowLeft,
  Star,
  StarFilled,
  Promotion,
  Clock,
  Printer,
} from '@element-plus/icons-vue'
import {
  fetchArticleBySlug,
  fetchRelated,
} from '@/services/newsApi'
import type { Article } from '@/types/article'
import { formatAbsolute, formatRelative } from '@/composables/useFormatDate'
import { useBookmarksStore } from '@/stores/bookmarks'
import ArticleCard from '@/components/ArticleCard.vue'

interface Props {
  slug: string
}
const props = defineProps<Props>()

const router = useRouter()
const bookmarks = useBookmarksStore()

const article = ref<Article | null>(null)
const related = ref<Article[]>([])
const loading = ref(true)
const notFound = ref(false)

const saved = computed(() => (article.value ? bookmarks.isBookmarked(article.value.id) : false))

const paragraphs = computed(() =>
  article.value ? article.value.content.split(/\n\n+/) : [],
)

async function load(slug: string) {
  loading.value = true
  notFound.value = false
  article.value = null
  related.value = []
  const a = await fetchArticleBySlug(slug)
  if (!a) {
    notFound.value = true
    loading.value = false
    return
  }
  article.value = a
  related.value = await fetchRelated(a, 4)
  loading.value = false
}

function toggleSave() {
  if (!article.value) return
  bookmarks.toggle(article.value)
  ElMessage({
    message: saved.value ? 'Saved to bookmarks' : 'Removed from bookmarks',
    type: 'success',
    duration: 1500,
  })
}

async function share() {
  if (!article.value) return
  const url = window.location.href
  try {
    if (navigator.share) {
      await navigator.share({
        title: article.value.title,
        text: article.value.description,
        url,
      })
      return
    }
  } catch {
    /* fall through */
  }
  try {
    await navigator.clipboard.writeText(url)
    ElMessage({ message: 'Link copied to clipboard', type: 'success', duration: 1500 })
  } catch {
    ElMessage({ message: 'Could not copy link', type: 'warning' })
  }
}

function printArticle() {
  window.print()
}

onMounted(() => load(props.slug))
watch(() => props.slug, (next) => load(next))
</script>

<template>
  <article v-if="loading" class="space-y-4">
    <el-skeleton animated>
      <template #template>
        <el-skeleton-item variant="text" class="!w-1/4" />
        <el-skeleton-item variant="h1" class="!w-5/6 !h-10" />
        <el-skeleton-item variant="text" class="!w-2/3" />
        <el-skeleton-item variant="image" class="!w-full !h-72 !my-4" />
        <el-skeleton-item variant="text" />
        <el-skeleton-item variant="text" />
        <el-skeleton-item variant="text" class="!w-5/6" />
      </template>
    </el-skeleton>
  </article>

  <div v-else-if="notFound" class="surface p-10 text-center">
    <div class="text-5xl mb-3">🗞️</div>
    <h2 class="text-xl font-semibold">We couldn’t find that story</h2>
    <p class="muted mt-2">It may have moved or been removed.</p>
    <el-button class="mt-4" type="primary" @click="router.push({ name: 'home' })">
      Back to home
    </el-button>
  </div>

  <article v-else-if="article" class="space-y-8">
    <div>
      <el-button text @click="router.back()" class="mb-3">
        <el-icon class="mr-1"><ArrowLeft /></el-icon> Back
      </el-button>
      <div class="flex items-center gap-2 text-xs muted">
        <el-tag size="small" effect="dark" round>{{ article.category }}</el-tag>
        <span class="font-medium" style="color: var(--app-accent)">{{ article.source }}</span>
        <span>·</span>
        <span class="inline-flex items-center gap-1">
          <el-icon :size="12"><Clock /></el-icon>
          {{ formatRelative(article.publishedAt) }} ({{ formatAbsolute(article.publishedAt) }})
        </span>
        <span>·</span>
        <span>{{ article.readMinutes }} min read</span>
      </div>

      <h1 class="text-3xl sm:text-4xl font-bold tracking-tight leading-tight mt-3">
        {{ article.title }}
      </h1>

      <p class="text-lg muted mt-3 max-w-3xl">{{ article.description }}</p>

      <div class="flex items-center gap-3 mt-5 flex-wrap">
        <el-avatar :size="40" :src="article.author.avatar" />
        <div class="text-sm leading-tight">
          <div class="font-medium">{{ article.author.name }}</div>
          <div class="muted text-xs max-w-md">{{ article.author.bio }}</div>
        </div>
        <div class="ml-auto flex items-center gap-2">
          <el-button :type="saved ? 'primary' : 'default'" @click="toggleSave">
            <el-icon class="mr-1">
              <component :is="saved ? StarFilled : Star" />
            </el-icon>
            {{ saved ? 'Saved' : 'Save' }}
          </el-button>
          <el-button @click="share">
            <el-icon class="mr-1"><Promotion /></el-icon> Share
          </el-button>
          <el-button @click="printArticle">
            <el-icon class="mr-1"><Printer /></el-icon> Print
          </el-button>
        </div>
      </div>
    </div>

    <figure class="surface overflow-hidden">
      <img
        :src="article.imageUrl"
        :alt="article.title"
        class="w-full max-h-[480px] object-cover"
      />
    </figure>

    <div class="prose-app font-serif text-[18px] leading-[1.75] max-w-3xl">
      <p v-for="(p, i) in paragraphs" :key="i" class="mb-5">{{ p }}</p>
    </div>

    <div v-if="article.tags.length" class="flex items-center gap-2 flex-wrap">
      <span class="text-sm muted">Tags:</span>
      <el-tag v-for="t in article.tags" :key="t" round>#{{ t }}</el-tag>
    </div>

    <section v-if="related.length" class="space-y-4">
      <h2 class="text-xl font-semibold tracking-tight">Related stories</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        <ArticleCard v-for="r in related" :key="r.id" :article="r" />
      </div>
    </section>
  </article>
</template>

<style>
@media print {
  header,
  aside,
  footer,
  nav {
    display: none !important;
  }
}
</style>
