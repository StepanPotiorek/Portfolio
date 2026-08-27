import { useEffect, useRef } from 'react'

/**
 * Adds `is-visible` to the element once it enters the viewport.
 *
 * When `itemClass` is provided, adds `is-visible` to every direct child
 * with that class, and applies an incremental `transition-delay` so sibling
 * items reveal in sequence (progressive storytelling).
 *
 * Without JavaScript (or with reduced motion) everything is visible —
 * this is progressive enhancement, never a dependency.
 */
export function useRevealOnScroll<T extends HTMLElement>(
  itemClass?: string,
  stagger = 0,
) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (!('IntersectionObserver' in window)) {
      el.classList.add('is-visible')
      if (itemClass) {
        el.querySelectorAll(`.${itemClass}`).forEach((child, index) => {
          child.classList.add('is-visible')
          if (stagger > 0) {
            ;(child as HTMLElement).style.transitionDelay = `${index * stagger}ms`
          }
        })
      }
      return
    }

    const revealItems = () => {
      if (!itemClass) return

      el.querySelectorAll(`.${itemClass}`).forEach((child, index) => {
        child.classList.add('is-visible')
        if (stagger > 0) {
          ;(child as HTMLElement).style.transitionDelay = `${index * stagger}ms`
        }
      })
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          revealItems()
          observer.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [itemClass, stagger])

  return ref
}
