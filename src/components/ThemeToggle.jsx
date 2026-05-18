import { useTheme } from '../context/ThemeContext'
import { Sun, Moon } from 'lucide-react'

export default function ThemeToggle({ collapsed = false, compact = false }) {
  const { isDark, toggle } = useTheme()

  if (compact || collapsed) {
    return (
      <div style={{ display: 'flex', justifyContent: collapsed ? 'center' : 'flex-start' }}>
        <button
          onClick={toggle}
          className="p-2 rounded transition-colors"
          style={{
            color: 'var(--text-secondary)',
            backgroundColor: 'var(--accent-dim)',
            border: '1px solid var(--border-color)',
          }}
          aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    )
  }

  return (
    <button
      onClick={toggle}
      className="w-full flex items-center gap-3 px-3 py-2 rounded"
      style={{
        color: 'var(--text-muted)',
        backgroundColor: 'var(--accent-dim)',
        border: '1px solid var(--border-color)',
        transition: 'border-color 0.2s',
      }}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      {/* Toggle track — 36×20, handle 12×12, 3px gap all sides */}
      <div
        className="relative flex-shrink-0 rounded-full"
        style={{
          width: 36,
          height: 20,
          backgroundColor: isDark ? 'var(--accent)' : 'var(--border-color)',
          border: '1px solid var(--border-bright)',
          transition: 'background-color 0.25s ease',
        }}
      >
        {/*
          Inner width  = 36 - 2px borders = 34px
          Handle width = 12px
          Side gap     = 3px → travel = 34 - 3 - 12 - 3 = 16px
          top 50% + translateY(-50%) = perfect vertical center
        */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: 3,
            width: 12,
            height: 12,
            borderRadius: '50%',
            backgroundColor: isDark ? 'var(--bg-primary)' : '#ffffff',
            transform: `translateX(${isDark ? 16 : 0}px) translateY(-50%)`,
            transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
      </div>

      {!collapsed && (
        <span className="font-mono text-xs whitespace-nowrap" style={{ color: 'var(--text-muted)' }}>
          {isDark ? 'DARK MODE' : 'LIGHT MODE'}
        </span>
      )}

      {!collapsed && (
        <span className="ml-auto" style={{ color: 'var(--accent)' }}>
          {isDark ? <Moon size={12} /> : <Sun size={12} />}
        </span>
      )}
    </button>
  )
}
