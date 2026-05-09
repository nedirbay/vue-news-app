import { onBeforeUnmount, onMounted, watch, type Ref } from 'vue'

interface Options {
  root?: Element | null
  rootMargin?: string
  threshold?: number
}

/**
 * Observe a template ref element and run `cb` whenever it scrolls into view.
 *
 * Usage:
 *   const sentinel = ref<HTMLElement | null>(null)
 *   useIntersection(sentinel, () => loadMore())
 *   <template>... <div ref="sentinel" /> ...</template>
 */
export function useIntersection(
  target: Ref<HTMLElement | null>,
  cb: () => void,
  options: Options = {},
) {
  let observer: IntersectionObserver | null = null

  const start = (el: Element) => {
    stop()
    if (!('IntersectionObserver' in window)) return
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) cb()
        }
      },
      {
        root: options.root ?? null,
        rootMargin: options.rootMargin ?? '200px',
        threshold: options.threshold ?? 0,
      },
    )
    observer.observe(el)
  }

  const stop = () => {
    observer?.disconnect()
    observer = null
  }

  onMounted(() => {
    if (target.value) start(target.value)
  })

  watch(target, (el) => {
    if (el) start(el)
    else stop()
  })

  onBeforeUnmount(stop)
}
