import { TbMoon, TbSun } from 'react-icons/tb'

// Ikon matahari/bulan bertukar lewat CSS (lihat Navbar.css) berdasarkan data-theme.
function ThemeToggle({ theme, onToggle }) {
  const label = theme === 'dark' ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={onToggle}
      aria-label={label}
      title={label}
    >
      <TbSun className="theme-toggle__icon theme-toggle__sun" aria-hidden="true" />
      <TbMoon className="theme-toggle__icon theme-toggle__moon" aria-hidden="true" />
    </button>
  )
}

export default ThemeToggle
