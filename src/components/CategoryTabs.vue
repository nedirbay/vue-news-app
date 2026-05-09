<script setup lang="ts">
import { computed } from 'vue'
import { CATEGORIES } from '@/types/article'
import type { Category } from '@/types/article'

interface Props {
  modelValue: Category | 'all'
}
const props = defineProps<Props>()
const emit = defineEmits<{ (e: 'update:modelValue', v: Category | 'all'): void }>()

const tabs = computed(() => [
  { key: 'all' as const, label: 'All' },
  ...CATEGORIES.map((c) => ({ key: c.key, label: c.label })),
])

function setTab(key: Category | 'all') {
  if (props.modelValue === key) return
  emit('update:modelValue', key)
}
</script>

<template>
  <div class="overflow-x-auto -mx-1">
    <div class="flex items-center gap-2 px-1 py-1 min-w-max">
      <button
        v-for="t in tabs"
        :key="t.key"
        type="button"
        :class="[
          'px-3.5 py-1.5 rounded-full text-sm font-medium transition border',
          modelValue === t.key
            ? 'bg-[color:var(--app-accent)] text-white border-[color:var(--app-accent)]'
            : 'bg-[color:var(--app-surface)] hover:bg-[color:var(--app-surface-2)]',
        ]"
        :style="modelValue === t.key ? '' : 'border-color: var(--app-border)'"
        @click="setTab(t.key)"
      >
        {{ t.label }}
      </button>
    </div>
  </div>
</template>
