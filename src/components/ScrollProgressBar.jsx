import { useEffect, useState } from 'react'

/**
 * ScrollProgressBar — thin accent-colored bar fixed to the top of the viewport.
 * Reads scroll position from #main-content (the app's overflow-y scroll container).
 */
export default function ScrollProgressBar() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    function update() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop
      const max = document.documentElement.scrollHeight - document.documentElement.clientHeight
      setProgress(max > 0 ? (scrollTop / max) * 100 : 0)
    }

    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <>
      <style>{`
        .scroll-progress-bar { display: none; }
        @media (min-width: 768px) { .scroll-progress-bar { display: block; top: 0; } }
      `}</style>
      <div
        className="scroll-progress-bar"
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: 0,
          right: 0,
          height: 3,
          zIndex: 9998,
          backgroundColor: 'var(--border-color)',
        }}
      >
      <div
        style={{
          height: '100%',
          width: `${progress}%`,
          backgroundColor: 'var(--accent-bright)',
          boxShadow: '0 0 8px var(--glow)',
          transition: 'width 0.05s linear',
        }}
      />
      </div>
    </>
  )
}
