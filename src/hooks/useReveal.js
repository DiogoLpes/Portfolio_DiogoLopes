import { useEffect, useRef, useState } from 'react'

/**
 * Returns [ref, visible]. `visible` flips to true (once) when the element
 * scrolls into view, which the CSS uses to fade/slide it in.
 */
export function useReveal() {
  const ref = useRef(null)
  // Without IntersectionObserver support, simply show everything immediately.
  const [visible, setVisible] = useState(() => !('IntersectionObserver' in window))

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, visible]
}
