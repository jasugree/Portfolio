import { useEffect, useRef } from 'react'

/**
 * PageWrapper — CSS-only page transition (replaces framer-motion).
 * Adds `.page-visible` on the next frame so the browser registers
 * the initial `opacity:0 / translateY(10px)` state before transitioning.
 */
export default function PageWrapper({ children, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    // One rAF ensures the browser paints the initial hidden state first
    const id = requestAnimationFrame(() => el.classList.add('page-visible'))
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <div
      ref={ref}
      className={`page-enter min-h-screen px-6 py-10 md:px-10 md:py-12 max-w-5xl mx-auto ${className}`}
    >
      {children}
    </div>
  )
}
