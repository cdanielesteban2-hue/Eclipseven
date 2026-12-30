import { useState, useEffect } from 'react'

type Theme = 'night' | 'day'

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'night'
    return (localStorage.getItem('eclipseven-theme') as Theme) || 'night'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('eclipseven-theme', theme)
  }, [theme])

  const toggle = () => setTheme((t) => (t === 'night' ? 'day' : 'night'))

  return { theme, toggle, isNight: theme === 'night' }
}
