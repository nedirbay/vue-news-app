<script setup lang="ts"></script>

<template>
  <footer
    class="border-t mt-12"
    style="border-color: var(--app-border); background: var(--app-surface)"
  >
    <div
      class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-start md:items-center gap-4 justify-between text-sm muted"
    >
      <div>
        © {{ new Date().getFullYear() }} NewsWire — built with Vue 3, TypeScript,
        Element Plus and Tailwind CSS.
      </div>
      <div class="flex items-center gap-4">
        <a href="#" class="hover:text-[color:var(--app-accent)]">About</a>
        <a href="#" class="hover:text-[color:var(--app-accent)]">Privacy</a>
        <a href="#" class="hover:text-[color:var(--app-accent)]">Terms</a>
        <a href="#" class="hover:text-[color:var(--app-accent)]">RSS</a>
      </div>
    </div>
  </footer>
</template>
