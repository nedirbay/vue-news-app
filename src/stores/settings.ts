import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

const STORAGE_KEY = 'vue-news-app:settings:v1'

export type ThemeMode = 'light' | 'dark' | 'system'
export type Density = 'comfortable' | 'compact'
export type FontScale = 'sm' | 'md' | 'lg'

interface SettingsState {
  theme: ThemeMode
  density: Density
  fontScale: FontScale
  showImages: boolean
  pageSize: number
}

const DEFAULTS: SettingsState = {
  theme: 'system',
  density: 'comfortable',
  fontScale: 'md',
  showImages: true,
  pageSize: 9,
}

const load = (): SettingsState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...DEFAULTS }
    return { ...DEFAULTS, ...JSON.parse(raw) }
  } catch {
    return { ...DEFAULTS }
  }
}

const prefersDark = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-color-scheme: dark)').matches

export const useSettingsStore = defineStore('settings', () => {
  const initial = load()
  const theme = ref<ThemeMode>(initial.theme)
  const density = ref<Density>(initial.density)
  const fontScale = ref<FontScale>(initial.fontScale)
  const showImages = ref<boolean>(initial.showImages)
  const pageSize = ref<number>(initial.pageSize)

  const isDark = ref(theme.value === 'dark' || (theme.value === 'system' && prefersDark()))

  const applyTheme = () => {
    isDark.value =
      theme.value === 'dark' || (theme.value === 'system' && prefersDark())
    const root = document.documentElement
    if (isDark.value) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }

  if (typeof window !== 'undefined') {
    applyTheme()
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    mq.addEventListener('change', () => {
      if (theme.value === 'system') applyTheme()
    })
  }

  watch(
    [theme, density, fontScale, showImages, pageSize],
    () => {
      const state: SettingsState = {
        theme: theme.value,
        density: density.value,
        fontScale: fontScale.value,
        showImages: showImages.value,
        pageSize: pageSize.value,
      }
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
      } catch {
        /* ignore */
      }
      applyTheme()
    },
    { deep: false },
  )

  function setTheme(next: ThemeMode) {
    theme.value = next
  }

  function toggleTheme() {
    if (theme.value === 'dark') theme.value = 'light'
    else theme.value = 'dark'
  }

  function reset() {
    theme.value = DEFAULTS.theme
    density.value = DEFAULTS.density
    fontScale.value = DEFAULTS.fontScale
    showImages.value = DEFAULTS.showImages
    pageSize.value = DEFAULTS.pageSize
  }

  return {
    theme,
    density,
    fontScale,
    showImages,
    pageSize,
    isDark,
    setTheme,
    toggleTheme,
    reset,
  }
})
