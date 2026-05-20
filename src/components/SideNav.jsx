import { useState, useEffect, useRef } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { Home, PenTool, SquareCode, MonitorSmartphone, Mail, MessageCircleMore, Menu, X, ChevronRight, ChevronLeft } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

function MobileScrollBar() {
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
    <div aria-hidden="true" style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 3, backgroundColor: 'var(--border-color)' }}>
      <div style={{ height: '100%', width: `${progress}%`, backgroundColor: 'var(--accent-bright)', boxShadow: '0 0 8px var(--glow)', transition: 'width 0.05s linear' }} />
    </div>
  )
}

const NAV_ITEMS = [
  { to: '/',        icon: Home,    label: 'Home',             sub: 'About me'          },
  { to: '/ux',      icon: MonitorSmartphone, label: 'User Experience Design', sub: 'Research & design' },
  { to: '/web',     icon: SquareCode, label: 'Web Development',  sub: 'Code & builds'     },
  { to: '/graphic', icon: PenTool, label: 'Graphic Design',   sub: 'Print & brand'     },
  { to: '/thoughts', icon: MessageCircleMore, label: 'Thoughts & Talks', sub: 'Writing & slides'  },
  { to: '/contact',  icon: Mail,   label: 'Contact',          sub: 'Say hello'         },
]

// CSS-transition-friendly text/icon reveal — always rendered, width collapses to 0
function CollapseReveal({ show, children, className = '' }) {
  return (
    <div
      className={`overflow-hidden whitespace-nowrap ${className}`}
      style={{
        maxWidth: show ? 220 : 0,
        minWidth: 0,          // lets flex item shrink past its content's natural width
        opacity:  show ? 1   : 0,
        transition: 'max-width 0.25s ease, opacity 0.2s ease',
      }}
    >
      {children}
    </div>
  )
}

export default function SideNav() {
  const [collapsed,   setCollapsed]   = useState(false)
  const [mobileOpen,  setMobileOpen]  = useState(false)
  const [isMobile,    setIsMobile]    = useState(false)
  const location = useLocation()

  // Touch swipe-to-close state
  const touchStartX = useRef(null)
  const drawerRef   = useRef(null)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  // Close mobile nav on route change
  useEffect(() => { setMobileOpen(false) }, [location.pathname])

  // Escape key closes the mobile drawer (C4 — WCAG 2.1.2, ARIA APG dialog pattern)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileOpen) setMobileOpen(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [mobileOpen])

  // Swipe left on drawer to close
  const handleTouchStart = (e) => { touchStartX.current = e.touches[0].clientX }
  const handleTouchEnd   = (e) => {
    if (touchStartX.current === null) return
    const delta = touchStartX.current - e.changedTouches[0].clientX
    if (delta > 50) setMobileOpen(false)
    touchStartX.current = null
  }

  // ── Shared nav content ───────────────────────────────────────────
  const NavContent = ({ inDrawer = false }) => {
    const show = !collapsed || inDrawer
    return (
      <div className="flex flex-col h-full" style={inDrawer ? { paddingTop: 56 } : {}}>

        {/* ── Header: logo above, then title + collapse toggle ── */}
        {/* Hidden in the mobile drawer — the top bar already shows logo + title */}
        {!inDrawer && (
          <div
            className="flex flex-col pt-5 pb-3"
            style={{ borderBottom: '1px solid var(--border-color)' }}
          >
            {/* Logo — centered, always visible */}
            <div className="flex justify-center px-3" style={{ paddingTop: 12, paddingBottom: 24 }}>
              <Link to="/" aria-label="Home">
                <img src="/jsg_logo.svg" alt="JSG logo" className="nav-logo" style={{ width: 120, height: 120, objectFit: 'contain' }} />
              </Link>
            </div>

            {/* Divider */}
            <div style={{ borderTop: '1px solid var(--border-color)', marginBottom: 12 }} />

            {/* Title + collapse toggle on same row */}
            <div className="flex items-center px-3">
              <CollapseReveal show={show}>
                <div>
                  <p className="font-display text-base font-light leading-tight uppercase" style={{ color: 'var(--accent-bright)' }}>
                    Jake Greene's
                  </p>
                  <p className="font-mono text-xs leading-tight" style={{ color: 'var(--text-muted)', letterSpacing: '0.08em' }}>
                    PROFESSIONAL PORTFOLIO
                  </p>
                </div>
              </CollapseReveal>

              {/* Collapse toggle — desktop only */}
              <button
                onClick={() => setCollapsed(c => !c)}
                className="p-1.5 rounded flex-shrink-0"
                style={{
                  marginLeft: 'auto',
                  position: 'relative',
                  zIndex: 20,
                  color: 'var(--text-muted)',
                  backgroundColor: 'var(--accent-dim)',
                  border: '1px solid var(--border-color)',
                  transition: 'border-color 0.15s',
                }}
                aria-label={collapsed ? 'Expand navigation' : 'Collapse navigation'}
                aria-expanded={!collapsed}
              >
                {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
              </button>
            </div>
          </div>
        )}

        {/* ── Nav label ── */}
        <CollapseReveal show={show} className="px-4 pt-5 pb-2">
          <p className="bp-label">Navigation</p>
        </CollapseReveal>

        {/* ── Nav items ── */}
        <nav className="flex-1 px-2 py-1 space-y-0.5" aria-label="Main navigation">
          {NAV_ITEMS.map(({ to, icon: Icon, label, sub }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              title={label}
              className={({ isActive }) =>
                [
                  'group flex items-center gap-3 px-3 py-3 rounded relative overflow-hidden',
                  isActive
                    ? 'nav-active'
                    : 'hover:bg-[var(--accent-dim)] hover:text-[var(--text-secondary)]',
                ].join(' ')
              }
              style={{ color: 'var(--text-muted)', transition: 'background-color 0.15s, color 0.15s' }}
            >
              {({ isActive }) => (
                <>
                  {/* Active left bar */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: 0, top: 0,
                      width: 2,
                      height: '100%',
                      backgroundColor: 'var(--accent)',
                      opacity: isActive ? 1 : 0,
                      transition: 'opacity 0.2s ease',
                    }}
                  />

                  <Icon
                    size={16}
                    className="flex-shrink-0"
                    aria-hidden="true"
                    style={{ color: isActive ? 'var(--accent)' : 'inherit', transition: 'color 0.15s' }}
                  />

                  <CollapseReveal show={show} className="flex-1 min-w-0">
                    <p
                      className="text-sm font-medium leading-tight"
                      style={{ color: isActive ? 'var(--accent-bright)' : 'var(--text-primary)' }}
                    >
                      {label}
                    </p>
                    <p className="font-mono text-xs leading-tight" style={{ color: 'var(--text-muted)' }}>
                      {sub}
                    </p>
                  </CollapseReveal>

                  {show && isActive && (
                    <ChevronRight size={12} aria-hidden="true" style={{ color: 'var(--accent)', flexShrink: 0 }} />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* ── Bottom ── */}
        <div className="px-3 py-4 space-y-2" style={{ borderTop: '1px solid var(--border-color)' }}>
          <ThemeToggle collapsed={!show} />
          {show && (
            <p className="font-mono text-center" style={{ fontSize: '0.6rem', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>
              LAT 39.7684° · LON -86.1581°
            </p>
          )}
        </div>
      </div>
    )
  }

  // ─── DESKTOP sidebar ────────────────────────────────────────────
  if (!isMobile) {
    return (
      <aside
        className="flex-shrink-0 h-screen sticky top-0 overflow-hidden"
        aria-label="Site navigation"
        style={{
          width: collapsed ? 64 : 260,
          backgroundColor: 'var(--bg-secondary)',
          borderRight: '1px solid var(--border-color)',
          zIndex: 10,
          transition: 'width 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <NavContent />
      </aside>
    )
  }

  // ─── MOBILE: fixed top bar + CSS-animated drawer ─────────────────
  return (
    <>
      {/* Fixed top bar */}
      <header
        className="fixed top-0 left-0 right-0 flex items-center justify-between px-4 py-3"
        style={{
          backgroundColor: 'var(--bg-secondary)',
          borderBottom: '1px solid var(--border-color)',
          zIndex: 50,
          backdropFilter: 'blur(8px)',
          position: 'fixed',
        }}
      >
        {location.pathname.startsWith('/article') && <MobileScrollBar />}
        <div className="flex items-center gap-3">
          <Link to="/" aria-label="Home"><img src="/jsg_logo.svg" alt="JSG logo" className="nav-logo" style={{ width: 28, height: 28, objectFit: 'contain' }} /></Link>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-sm font-light uppercase" style={{ color: 'var(--accent-bright)' }}>
              Jake Greene's
            </span>
            <span className="font-mono text-xs" style={{ color: 'var(--text-muted)', letterSpacing: '0.08em' }}>
              PROFESSIONAL PORTFOLIO
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileOpen(o => !o)}
            className="p-2 rounded"
            style={{
              color: 'var(--text-primary)',
              backgroundColor: 'var(--accent-dim)',
              border: '1px solid var(--border-color)',
            }}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-drawer"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* Backdrop — always in DOM, visibility controlled by CSS */}
      <div
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(23, 23, 23, 0.85)',
          backdropFilter: 'blur(2px)',
          zIndex: 40,
          opacity:    mobileOpen ? 1 : 0,
          visibility: mobileOpen ? 'visible' : 'hidden',
          transition: `opacity 0.25s ease, visibility 0s linear ${mobileOpen ? '0s' : '0.25s'}`,
        }}
      />

      {/* Drawer — always in DOM, slides with CSS transform */}
      <div
        id="mobile-drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          height: '100%',
          width: 288,
          zIndex: 45,
          backgroundColor: 'var(--bg-secondary)',
          borderRight: '1px solid var(--border-color)',
          transform: mobileOpen ? 'translateX(0)' : 'translateX(-100%)',
          transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Close button */}
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-4 right-3 z-20 p-1.5 rounded"
          style={{
            color: 'var(--text-muted)',
            backgroundColor: 'var(--accent-dim)',
            border: '1px solid var(--border-color)',
          }}
          aria-label="Close navigation menu"
        >
          <X size={14} />
        </button>

        <NavContent inDrawer />
      </div>
    </>
  )
}
