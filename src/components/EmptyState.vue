<script setup lang="ts">
interface Props {
  title?: string
  description?: string
  icon?: string
}
withDefaults(defineProps<Props>(), {
  title: 'Nothing here yet',
  description: 'Try changing your filters or check back soon for more stories.',
  icon: '📭',
})
</script>

<template>
  <div class="surface flex flex-col items-center text-center p-10">
    <div class="text-5xl mb-3">{{ icon }}</div>
    <h3 class="text-lg font-semibold">{{ title }}</h3>
    <p class="muted text-sm mt-1 max-w-md">{{ description }}</p>
    <slot />
  </div>
</template>
