export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark'
  return (
    <button
      className="theme-toggle"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <span className={`theme-toggle__track ${isDark ? 'theme-toggle__track--dark' : ''}`}>
        <span className="theme-toggle__thumb">
          {isDark ? '🌙' : '☀️'}
        </span>
      </span>
    </button>
  )
}
