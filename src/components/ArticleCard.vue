<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { Star, StarFilled, Clock, Promotion } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import type { Article } from '@/types/article'
import { formatRelative } from '@/composables/useFormatDate'
import { useBookmarksStore } from '@/stores/bookmarks'
import { useSettingsStore } from '@/stores/settings'

interface Props {
  article: Article
  variant?: 'default' | 'horizontal' | 'compact'
}

const props = withDefaults(defineProps<Props>(), { variant: 'default' })

const router = useRouter()
const bookmarks = useBookmarksStore()
const settings = useSettingsStore()

const saved = computed(() => bookmarks.isBookmarked(props.article.id))
const relative = computed(() => formatRelative(props.article.publishedAt))

function open() {
  router.push({ name: 'article', params: { slug: props.article.slug } })
}

function toggleSave(e: Event) {
  e.stopPropagation()
  bookmarks.toggle(props.article)
  ElMessage({
    message: saved.value ? 'Saved to bookmarks' : 'Removed from bookmarks',
    type: 'success',
    duration: 1500,
  })
}

async function share(e: Event) {
  e.stopPropagation()
  const url = `${window.location.origin}${window.location.pathname}#/article/${props.article.slug}`
  try {
    if (navigator.share) {
      await navigator.share({
        title: props.article.title,
        text: props.article.description,
        url,
      })
      return
    }
  } catch {
    /* fall through to clipboard */
  }
  try {
    await navigator.clipboard.writeText(url)
    ElMessage({ message: 'Link copied to clipboard', type: 'success', duration: 1500 })
  } catch {
    ElMessage({ message: 'Could not copy link', type: 'warning' })
  }
}
</script>

<template>
  <article
    :class="[
      'surface group cursor-pointer overflow-hidden flex transition hover:-translate-y-0.5 hover:shadow-lg',
      variant === 'horizontal' ? 'flex-col md:flex-row' : 'flex-col',
      variant === 'compact' ? 'flex-row' : '',
      'animate-fade-in',
    ]"
    @click="open"
  >
    <div
      v-if="settings.showImages && variant !== 'compact'"
      :class="[
        'relative overflow-hidden bg-[color:var(--app-surface-2)]',
        variant === 'horizontal' ? 'md:w-2/5 aspect-[16/10] md:aspect-auto' : 'aspect-[16/10]',
      ]"
    >
      <img
        :src="article.imageUrl"
        :alt="article.title"
        loading="lazy"
        class="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
      />
      <div class="absolute top-3 left-3 flex gap-2">
        <el-tag size="small" effect="dark" round>
          {{ article.category }}
        </el-tag>
        <el-tag
          v-if="article.trending"
          size="small"
          type="danger"
          effect="dark"
          round
        >
          <el-icon class="mr-1"><Promotion /></el-icon>
          Trending
        </el-tag>
      </div>
    </div>
    <div
      v-else-if="variant === 'compact' && settings.showImages"
      class="w-24 sm:w-28 shrink-0 aspect-square overflow-hidden bg-[color:var(--app-surface-2)]"
    >
      <img
        :src="article.imageUrl"
        :alt="article.title"
        loading="lazy"
        class="h-full w-full object-cover"
      />
    </div>

    <div :class="['p-4 sm:p-5 flex-1 flex flex-col', variant === 'horizontal' ? 'md:w-3/5' : '']">
      <div class="flex items-center gap-2 text-xs muted mb-2">
        <span class="font-medium" style="color: var(--app-accent)">{{ article.source }}</span>
        <span>·</span>
        <span class="inline-flex items-center gap-1">
          <el-icon :size="12"><Clock /></el-icon>
          {{ relative }}
        </span>
        <span class="hidden sm:inline">·</span>
        <span class="hidden sm:inline">{{ article.readMinutes }} min read</span>
      </div>

      <h3
        :class="[
          'font-semibold leading-snug line-clamp-2 group-hover:text-[color:var(--app-accent)]',
          variant === 'compact' ? 'text-sm' : 'text-base sm:text-lg',
        ]"
      >
        {{ article.title }}
      </h3>

      <p
        v-if="variant !== 'compact'"
        class="muted text-sm mt-2 line-clamp-3"
      >
        {{ article.description }}
      </p>

      <div class="mt-auto pt-4 flex items-center gap-3">
        <el-avatar :size="28" :src="article.author.avatar" />
        <div class="text-xs leading-tight">
          <div class="font-medium">{{ article.author.name }}</div>
          <div class="muted">in {{ article.category }}</div>
        </div>
        <div class="ml-auto flex items-center gap-1">
          <el-tooltip :content="saved ? 'Remove bookmark' : 'Save for later'">
            <el-button circle text @click="toggleSave">
              <el-icon :size="16">
                <component :is="saved ? StarFilled : Star" />
              </el-icon>
            </el-button>
          </el-tooltip>
          <el-tooltip content="Share">
            <el-button circle text @click="share">
              <el-icon :size="16"><Promotion /></el-icon>
            </el-button>
          </el-tooltip>
        </div>
      </div>
    </div>
  </article>
</template>
