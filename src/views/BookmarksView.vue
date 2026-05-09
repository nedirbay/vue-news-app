<script setup lang="ts">
import { ref, computed } from 'vue'
import { ElMessageBox, ElMessage } from 'element-plus'
import { Search, Delete } from '@element-plus/icons-vue'
import { useBookmarksStore } from '@/stores/bookmarks'
import ArticleCard from '@/components/ArticleCard.vue'
import EmptyState from '@/components/EmptyState.vue'

const bookmarks = useBookmarksStore()

const filter = ref('')

const filtered = computed(() => {
  const q = filter.value.trim().toLowerCase()
  if (!q) return bookmarks.items
  return bookmarks.items.filter((r) => {
    return (
      r.article.title.toLowerCase().includes(q) ||
      r.article.description.toLowerCase().includes(q) ||
      r.article.source.toLowerCase().includes(q) ||
      r.article.tags.some((t) => t.toLowerCase().includes(q))
    )
  })
})

async function clearAll() {
  try {
    await ElMessageBox.confirm(
      'This will remove all your bookmarks. This action cannot be undone.',
      'Clear bookmarks?',
      { confirmButtonText: 'Clear all', cancelButtonText: 'Cancel', type: 'warning' },
    )
    bookmarks.clear()
    ElMessage({ message: 'All bookmarks removed', type: 'success' })
  } catch {
    /* cancelled */
  }
}
</script>

<template>
  <div class="space-y-6">
    <header class="flex items-end justify-between flex-wrap gap-4">
      <div>
        <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">Bookmarks</h1>
        <p class="muted text-sm mt-1">
          {{ bookmarks.items.length }} saved {{ bookmarks.items.length === 1 ? 'story' : 'stories' }}.
        </p>
      </div>
      <div class="flex items-center gap-2 w-full md:w-auto">
        <el-input v-model="filter" placeholder="Filter saved stories" clearable class="md:!w-72">
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
        <el-button :disabled="!bookmarks.items.length" @click="clearAll">
          <el-icon class="mr-1"><Delete /></el-icon> Clear all
        </el-button>
      </div>
    </header>

    <div v-if="!bookmarks.items.length">
      <EmptyState
        icon="⭐"
        title="No bookmarks yet"
        description="Tap the star on any story to save it for later."
      />
    </div>
    <div v-else-if="filtered.length === 0">
      <EmptyState
        icon="🤔"
        title="No matches"
        description="No saved stories matched your filter."
      />
    </div>
    <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-5">
      <ArticleCard v-for="r in filtered" :key="r.article.id" :article="r.article" />
    </div>
  </div>
</template>
