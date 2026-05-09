<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { useSettingsStore } from '@/stores/settings'
import { useBookmarksStore } from '@/stores/bookmarks'

const settings = useSettingsStore()
const bookmarks = useBookmarksStore()

function reset() {
  settings.reset()
  ElMessage({ message: 'Settings restored to defaults', type: 'success' })
}
</script>

<template>
  <div class="space-y-6 max-w-3xl">
    <header>
      <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">Settings</h1>
      <p class="muted text-sm mt-1">
        Personalize your reading experience. Preferences are stored locally.
      </p>
    </header>

    <section class="surface p-6 space-y-5">
      <h2 class="font-semibold">Appearance</h2>
      <div class="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <div class="font-medium">Theme</div>
          <div class="muted text-sm">Match the system, or pick a side.</div>
        </div>
        <el-segmented
          v-model="settings.theme"
          :options="[
            { label: 'Light', value: 'light' },
            { label: 'System', value: 'system' },
            { label: 'Dark', value: 'dark' },
          ]"
        />
      </div>
      <el-divider />
      <div class="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <div class="font-medium">Density</div>
          <div class="muted text-sm">Compact mode trims spacing for more on screen.</div>
        </div>
        <el-segmented
          v-model="settings.density"
          :options="[
            { label: 'Comfortable', value: 'comfortable' },
            { label: 'Compact', value: 'compact' },
          ]"
        />
      </div>
      <el-divider />
      <div class="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <div class="font-medium">Text size</div>
          <div class="muted text-sm">Tune the base font size for body content.</div>
        </div>
        <el-segmented
          v-model="settings.fontScale"
          :options="[
            { label: 'Small', value: 'sm' },
            { label: 'Default', value: 'md' },
            { label: 'Large', value: 'lg' },
          ]"
        />
      </div>
      <el-divider />
      <div class="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <div class="font-medium">Show images</div>
          <div class="muted text-sm">Disable to load text-only cards on slow networks.</div>
        </div>
        <el-switch v-model="settings.showImages" />
      </div>
    </section>

    <section class="surface p-6 space-y-5">
      <h2 class="font-semibold">Feed</h2>
      <div class="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <div class="font-medium">Stories per page</div>
          <div class="muted text-sm">Affects infinite scroll batch size.</div>
        </div>
        <el-input-number
          v-model="settings.pageSize"
          :min="3"
          :max="24"
          :step="3"
        />
      </div>
    </section>

    <section class="surface p-6 space-y-3">
      <h2 class="font-semibold">Data</h2>
      <p class="muted text-sm">
        Bookmarks: <span class="font-medium" style="color: var(--app-text)">{{ bookmarks.items.length }}</span> saved.
        Everything is stored on this device only.
      </p>
      <div class="flex items-center gap-2 flex-wrap">
        <el-button :disabled="!bookmarks.items.length" @click="bookmarks.clear()">
          Clear bookmarks
        </el-button>
        <el-button @click="reset">
          Reset all settings
        </el-button>
      </div>
    </section>
  </div>
</template>
