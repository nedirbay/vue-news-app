<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import {
  Search,
  Sunny,
  Moon,
  Bell,
  Star,
  Setting,
  Menu as MenuIcon,
} from '@element-plus/icons-vue'
import { useSettingsStore } from '@/stores/settings'
import { useNewsStore } from '@/stores/news'
import { useBookmarksStore } from '@/stores/bookmarks'
import { CATEGORIES } from '@/types/article'

const router = useRouter()
const route = useRoute()
const settings = useSettingsStore()
const news = useNewsStore()
const bookmarks = useBookmarksStore()

const drawer = ref(false)
const searchInput = ref('')

watch(
  () => route.fullPath,
  () => {
    drawer.value = false
  },
)

function submitSearch() {
  const q = searchInput.value.trim()
  if (!q) return
  router.push({ name: 'search', query: { q } })
  news.setQuery(q)
}

function go(name: string, params?: Record<string, string>) {
  router.push({ name, params })
}
</script>

<template>
  <header
    class="sticky top-0 z-30 backdrop-blur bg-[color:var(--app-surface)]/85 border-b"
    style="border-color: var(--app-border)"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-4">
      <button
        class="lg:hidden p-2 rounded-md hover:bg-[color:var(--app-surface-2)]"
        aria-label="Open menu"
        @click="drawer = true"
      >
        <el-icon :size="20"><MenuIcon /></el-icon>
      </button>

      <RouterLink :to="{ name: 'home' }" class="flex items-center gap-2 group">
        <span
          class="inline-flex h-9 w-9 items-center justify-center rounded-xl text-white font-bold"
          style="background: linear-gradient(135deg, #2d83f7 0%, #54a3ff 100%)"
          >N</span
        >
        <span class="text-lg font-semibold tracking-tight">
          News<span style="color: var(--app-accent)">Wire</span>
        </span>
      </RouterLink>

      <nav class="hidden md:flex items-center gap-1 ml-4">
        <RouterLink
          :to="{ name: 'home' }"
          class="px-3 py-2 rounded-md text-sm hover:bg-[color:var(--app-surface-2)]"
          active-class="text-[color:var(--app-accent)] font-semibold"
          exact-active-class="text-[color:var(--app-accent)] font-semibold"
        >
          For you
        </RouterLink>
        <RouterLink
          v-for="c in CATEGORIES.slice(0, 4)"
          :key="c.key"
          :to="{ name: 'category', params: { category: c.key } }"
          class="px-3 py-2 rounded-md text-sm hover:bg-[color:var(--app-surface-2)]"
          active-class="text-[color:var(--app-accent)] font-semibold"
        >
          {{ c.label }}
        </RouterLink>
      </nav>

      <div class="flex-1" />

      <form
        class="hidden sm:flex items-center"
        role="search"
        @submit.prevent="submitSearch"
      >
        <el-input
          v-model="searchInput"
          placeholder="Search news, topics, sources…"
          class="!w-72"
          clearable
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
      </form>

      <el-tooltip :content="settings.isDark ? 'Switch to light' : 'Switch to dark'">
        <el-button circle text @click="settings.toggleTheme()">
          <el-icon :size="18">
            <component :is="settings.isDark ? Sunny : Moon" />
          </el-icon>
        </el-button>
      </el-tooltip>

      <el-tooltip content="Bookmarks">
        <el-badge
          :value="bookmarks.items.length"
          :hidden="bookmarks.items.length === 0"
          class="!flex"
        >
          <el-button circle text @click="go('bookmarks')">
            <el-icon :size="18"><Star /></el-icon>
          </el-button>
        </el-badge>
      </el-tooltip>

      <el-tooltip content="Notifications">
        <el-button circle text>
          <el-icon :size="18"><Bell /></el-icon>
        </el-button>
      </el-tooltip>

      <el-tooltip content="Settings">
        <el-button circle text @click="go('settings')">
          <el-icon :size="18"><Setting /></el-icon>
        </el-button>
      </el-tooltip>
    </div>

    <el-drawer
      v-model="drawer"
      direction="ltr"
      size="280px"
      :with-header="false"
    >
      <div class="p-4">
        <RouterLink :to="{ name: 'home' }" class="block px-3 py-2 rounded-md hover:bg-[color:var(--app-surface-2)]">
          For you
        </RouterLink>
        <RouterLink
          v-for="c in CATEGORIES"
          :key="c.key"
          :to="{ name: 'category', params: { category: c.key } }"
          class="block px-3 py-2 rounded-md hover:bg-[color:var(--app-surface-2)]"
        >
          {{ c.label }}
        </RouterLink>
        <hr class="my-4" style="border-color: var(--app-border)" />
        <RouterLink :to="{ name: 'bookmarks' }" class="block px-3 py-2 rounded-md hover:bg-[color:var(--app-surface-2)]">
          Bookmarks
        </RouterLink>
        <RouterLink :to="{ name: 'settings' }" class="block px-3 py-2 rounded-md hover:bg-[color:var(--app-surface-2)]">
          Settings
        </RouterLink>
      </div>
    </el-drawer>
  </header>
</template>
