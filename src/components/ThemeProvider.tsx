'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

type Theme = 'light' | 'dark' | 'system'
type ThemeContextValue = { theme: Theme; resolvedTheme: 'light' | 'dark'; setTheme: (theme: Theme) => void }
const ThemeContext = createContext<ThemeContextValue | null>(null)

type Props = { children: ReactNode; attribute?: 'class' | 'data-theme'; defaultTheme?: Theme; enableSystem?: boolean }

/** Lightweight theme provider. It avoids next-themes' injected inline script,
 * which can trigger React's script-tag rendering error with this Next.js version. */
export function ThemeProvider({ children, attribute = 'class', defaultTheme = 'system', enableSystem = true }: Props) {
  const [theme, setTheme] = useState<Theme>(defaultTheme)
  const [systemTheme, setSystemTheme] = useState<'light' | 'dark'>('light')
  const resolvedTheme = theme === 'system' ? systemTheme : theme

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('sms-theme') as Theme | null
      if (saved === 'light' || saved === 'dark' || (enableSystem && saved === 'system')) setTheme(saved)
    } catch { /* Storage may be disabled; use the default theme. */ }
    if (enableSystem && window.matchMedia) {
      const media = window.matchMedia('(prefers-color-scheme: dark)')
      const update = () => setSystemTheme(media.matches ? 'dark' : 'light')
      update()
      media.addEventListener?.('change', update)
      return () => media.removeEventListener?.('change', update)
    }
  }, [enableSystem])

  useEffect(() => {
    const root = document.documentElement
    if (attribute === 'class') {
      root.classList.toggle('dark', resolvedTheme === 'dark')
      root.classList.toggle('light', resolvedTheme === 'light')
    } else {
      root.setAttribute('data-theme', resolvedTheme)
    }
  }, [attribute, resolvedTheme])

  const changeTheme = (next: Theme) => {
    setTheme(next)
    try { window.localStorage.setItem('sms-theme', next) } catch { /* Ignore unavailable storage. */ }
  }

  return <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme: changeTheme }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used inside ThemeProvider')
  return context
}
