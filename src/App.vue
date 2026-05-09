<script setup lang="ts">
import { useSettingsStore } from '@/stores/settings'

// Boot settings (apply theme on first render)
useSettingsStore()
</script>

<template>
  <RouterView />
</template>
