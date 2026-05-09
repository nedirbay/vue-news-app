<script setup lang="ts">
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<template>
  <div class="surface p-10 text-center">
    <div class="text-5xl mb-3">🛰️</div>
    <h2 class="text-2xl font-semibold">Page not found</h2>
    <p class="muted mt-2">The page you’re looking for has drifted out of orbit.</p>
    <el-button class="mt-4" type="primary" @click="router.push({ name: 'home' })">
      Take me home
    </el-button>
  </div>
</template>
