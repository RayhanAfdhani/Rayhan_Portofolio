import { useCallback, useState } from 'react'

const STORAGE_KEY = 'theme'
const THEME_COLORS = { light: '#f6f1e8', dark: '#15120e' }

// Tema awal sudah dipasang oleh skrip kecil di index.html.
function readTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

function useTheme() {
  const [theme, setTheme] = useState(readTheme)

  const toggleTheme = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark'
    const root = document.documentElement

    // Kelas sementara agar perubahan warna berlangsung halus
    root.classList.add('theme-transition')
    root.dataset.theme = next
    window.setTimeout(() => root.classList.remove('theme-transition'), 500)

    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', THEME_COLORS[next])

    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Penyimpanan diblokir: tema tetap berganti, hanya tidak diingat.
    }
    setTheme(next)
  }, [theme])

  return { theme, toggleTheme }
}

export default useTheme
