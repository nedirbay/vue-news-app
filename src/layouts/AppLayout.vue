<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import AppSidebar from '@/components/AppSidebar.vue'
import AppFooter from '@/components/AppFooter.vue'
import { useSettingsStore } from '@/stores/settings'

const route = useRoute()
const settings = useSettingsStore()

const fontClass = computed(() => {
  switch (settings.fontScale) {
    case 'sm':
      return 'text-[14px]'
    case 'lg':
      return 'text-[17px]'
    default:
      return 'text-[15px]'
  }
})

const containerWidthClass = computed(() =>
  route.name === 'article' ? 'max-w-5xl' : 'max-w-7xl',
)
</script>

<template>
  <div :class="['min-h-screen flex flex-col', fontClass]">
    <AppHeader />
    <div class="flex-1 w-full">
      <div
        :class="[
          'mx-auto flex w-full px-4 sm:px-6 lg:px-8 gap-8 py-6',
          containerWidthClass,
        ]"
      >
        <AppSidebar class="hidden lg:block w-64 shrink-0" />
        <main class="flex-1 min-w-0">
          <RouterView v-slot="{ Component }">
            <Transition name="fade" mode="out-in">
              <component :is="Component" />
            </Transition>
          </RouterView>
        </main>
      </div>
    </div>
    <AppFooter />
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.18s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
