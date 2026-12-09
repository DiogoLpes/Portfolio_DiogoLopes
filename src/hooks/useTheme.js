import { useCallback, useEffect, useState } from 'react'

const THEME_COLORS = { dark: '#0b0d12', light: '#f7f8fb' }

/**
 * Light/dark theme. The initial value is set by the inline script in
 * index.html (saved choice, otherwise the system preference), so there is
 * no flash on load. The choice is only persisted once the user toggles it.
 */
export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', THEME_COLORS[theme])
  }, [theme])

  const toggle = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Storage can be unavailable (private mode); the toggle still works.
    }
  }, [theme])

  return [theme, toggle]
}
