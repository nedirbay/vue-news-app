<script setup lang="ts">
import { computed } from 'vue'
import {
  Star,
  Compass,
  TrendCharts,
  Cpu,
  Football,
  VideoCamera,
  FirstAidKit,
  Magnet,
  Collection,
  Setting,
  StarFilled,
} from '@element-plus/icons-vue'
import type { Component } from 'vue'
import { CATEGORIES } from '@/types/article'
import type { Category } from '@/types/article'
import { useBookmarksStore } from '@/stores/bookmarks'

const bookmarks = useBookmarksStore()

const iconMap: Record<string, Component> = {
  Star,
  Compass,
  TrendCharts,
  Cpu,
  Football,
  VideoCamera,
  FirstAidKit,
  Magnet,
  Collection,
  Setting,
  StarFilled,
}

const categoryItems = computed(() =>
  CATEGORIES.map((c) => ({
    key: c.key as Category,
    label: c.label,
    icon: iconMap[c.icon] ?? Collection,
  })),
)
</script>

<template>
  <aside class="sticky top-20 self-start">
    <nav class="surface p-2 mb-4">
      <RouterLink
        :to="{ name: 'home' }"
        class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm hover:bg-[color:var(--app-surface-2)]"
        active-class="bg-[color:var(--app-surface-2)] text-[color:var(--app-accent)] font-semibold"
        exact-active-class="bg-[color:var(--app-surface-2)] text-[color:var(--app-accent)] font-semibold"
      >
        <el-icon :size="18"><StarFilled /></el-icon>
        For you
      </RouterLink>
      <RouterLink
        v-for="item in categoryItems"
        :key="item.key"
        :to="{ name: 'category', params: { category: item.key } }"
        class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm hover:bg-[color:var(--app-surface-2)]"
        active-class="bg-[color:var(--app-surface-2)] text-[color:var(--app-accent)] font-semibold"
      >
        <el-icon :size="18"><component :is="item.icon" /></el-icon>
        {{ item.label }}
      </RouterLink>
    </nav>

    <nav class="surface p-2">
      <RouterLink
        :to="{ name: 'bookmarks' }"
        class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm hover:bg-[color:var(--app-surface-2)]"
        active-class="bg-[color:var(--app-surface-2)] text-[color:var(--app-accent)] font-semibold"
      >
        <el-icon :size="18"><Collection /></el-icon>
        Bookmarks
        <span
          v-if="bookmarks.items.length"
          class="ml-auto text-xs muted"
        >{{ bookmarks.items.length }}</span>
      </RouterLink>
      <RouterLink
        :to="{ name: 'settings' }"
        class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm hover:bg-[color:var(--app-surface-2)]"
        active-class="bg-[color:var(--app-surface-2)] text-[color:var(--app-accent)] font-semibold"
      >
        <el-icon :size="18"><Setting /></el-icon>
        Settings
      </RouterLink>
    </nav>
  </aside>
</template>
