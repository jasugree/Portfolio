import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import FadeIn from '../components/FadeIn'
import BlueprintCard from '../components/BlueprintCard'
import { ProjectCard, CaseStudyCard } from '../components/ProjectCard'
import { getFeaturedProjects } from '../data/projects'

const TIMELINE = [
  {
    year: 'Jan 2016–Dec 2016',
    role: 'ServeIT Web Design Intern',
    company: 'IU Luddy',
    tags: ['UI Design', 'Web', 'Nonprofit', 'Client Work'],
  },
  {
    year: 'May 2017–May 2018',
    role: 'Marketing & Design Intern',
    company: 'Diversified.',
    tags: ['Graphic Design', 'Marketing', 'Office'],
  },
  {
    year: 'Jun 2018–Oct 2019',
    role: 'Graphic Designer & Marketing Specialist',
    company: 'Diversified.',
    tags: ['Marketing', 'Lead Gen', 'Brand', 'Strategy'],
  },
  {
    year: 'Oct 2019–May 2021',
    role: 'Graphic Designer / Senior',
    company: 'enVista',
    tags: ['Graphic Design', 'Motion', 'Print', 'Digital'],
  },
  {
    year: 'May 2021–Feb 2022',
    role: 'Creative Specialist / Web Designer',
    company: 'enVista',
    tags: ['Brand Design', 'Web', 'Video', 'Marketing Automation'],
  },
  {
    year: 'Feb 2022–Aug 2024',
    role: 'UX Designer',
    company: 'SEP',
    tags: ['UX Design', 'Figma', 'React', 'Cross-functional'],
  },
  {
    year: 'Sep 2024–Now',
    role: 'Senior UX Designer',
    company: 'SEP',
    tags: ['User Research', 'Prototyping', 'Design Systems', 'Accessibility'],
  },
]

function usePolygonRipple(canvasRef, isLightRef) {
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const edgeBuffer = 2
    const pixelRatio = window.devicePixelRatio || 2
    let width, height, cols, rows, points
    let animationFrameId
    let resizeTimer

    function calculateGridSize() {
      const aspect = window.innerWidth / window.innerHeight
      if (window.innerWidth < 768) {
        cols = 4
        rows = Math.round(cols / aspect) + 1
      } else {
        cols = 7
        rows = 6
      }
    }

    function resizeCanvas() {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * pixelRatio
      canvas.height = height * pixelRatio
      canvas.style.width = width + 'px'
      canvas.style.height = height + 'px'
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.scale(pixelRatio, pixelRatio)
      calculateGridSize()
      initPoints()
    }

    function initPoints() {
      points = []
      for (let y = -edgeBuffer; y <= rows + edgeBuffer; y++) {
        for (let x = -edgeBuffer; x <= cols + edgeBuffer; x++) {
          const baseX = (x / cols) * width
          const baseY = (y / rows) * height
          const jitterX = (Math.random() - 0.5) * (width / cols) * 0.3
          const jitterY = (Math.random() - 0.5) * (height / rows) * 0.3
          points.push({
            x: baseX + jitterX,
            y: baseY + jitterY,
            ox: baseX + jitterX,
            oy: baseY + jitterY,
            phase: Math.random() * Math.PI * 2,
            amp: 20 + Math.random() * 30,
            freqOffset: Math.random() * 1.5 + 0.5,
          })
        }
      }
    }

    function getPoint(x, y) {
      const gridCols = cols + 1 + edgeBuffer * 2
      return points[(y + edgeBuffer) * gridCols + (x + edgeBuffer)]
    }

    function drawTriangle(p1, p2, p3, time) {
      const light = {
        x: Math.cos(time / 450000),
        y: Math.sin(time / 501000),
      }
      const normalX = (p2.y - p1.y) * (p3.y - p1.y)
      const normalY = (p2.x - p1.x) * (p3.x - p1.x)
      const normalLength = Math.sqrt(normalX ** 2 + normalY ** 2) + 0.001
      const lightDot = (light.x * normalX + light.y * normalY) / normalLength
      const brightness = Math.max(0, Math.min(1, 0.5 + 0.5 * lightDot))
      // Dark: 17–29 on #171717 base · Light: 218–233 on #f2f2f0 base
      const gray = isLightRef.current
        ? Math.floor(218 + brightness * 15)
        : Math.floor(17 + brightness * 12)
      ctx.beginPath()
      ctx.moveTo(p1.x, p1.y)
      ctx.lineTo(p2.x, p2.y)
      ctx.lineTo(p3.x, p3.y)
      ctx.closePath()
      ctx.fillStyle = `rgb(${gray}, ${gray}, ${gray})`
      ctx.fill()
    }

    function animate(time) {
      ctx.fillStyle = isLightRef.current ? '#f2f2f0' : '#171717'
      ctx.fillRect(0, 0, width, height)
      for (let p of points) {
        const waveY = Math.sin((time / 3000) * p.freqOffset + p.phase)
        const waveX = Math.cos((time / 4000) * p.freqOffset + p.phase)
        p.y = p.oy + waveY * p.amp
        p.x = p.ox + waveX * (p.amp * 0.4)
      }
      for (let y = -edgeBuffer; y < rows + edgeBuffer; y++) {
        for (let x = -edgeBuffer; x < cols + edgeBuffer; x++) {
          const p1 = getPoint(x, y)
          const p2 = getPoint(x + 1, y)
          const p3 = getPoint(x, y + 1)
          const p4 = getPoint(x + 1, y + 1)
          drawTriangle(p1, p2, p3, time)
          drawTriangle(p3, p2, p4, time)
        }
      }
      animationFrameId = requestAnimationFrame(animate)
    }

    function startAnimation() {
      cancelAnimationFrame(animationFrameId)
      resizeCanvas()
      animate(0)
    }

    const handleResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(startAnimation, 100)
    }

    window.addEventListener('resize', handleResize)
    startAnimation()

    return () => {
      cancelAnimationFrame(animationFrameId)
      clearTimeout(resizeTimer)
      window.removeEventListener('resize', handleResize)
    }
  }, [canvasRef])
}

function useIsLight() {
  const [isLight, setIsLight] = useState(() =>
    document.documentElement.classList.contains('light')
  )
  useEffect(() => {
    const observer = new MutationObserver(() =>
      setIsLight(document.documentElement.classList.contains('light'))
    )
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])
  return isLight
}

export default function Home() {
  const canvasRef = useRef(null)
  const isLight = useIsLight()
  const isLightRef = useRef(isLight)
  useEffect(() => { isLightRef.current = isLight }, [isLight])
  usePolygonRipple(canvasRef, isLightRef)

  useEffect(() => { document.title = 'About — Portfolio' }, [])

  return (
    <>
      {/* Polygon ripple — always rendered, adapts colors per theme */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />
      {/* Overlay — dark mode only */}
      {!isLight && (
        <div
          aria-hidden="true"
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(23, 23, 23, 0.5)',
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Page content — above canvas and overlay */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        <PageWrapper>
          <div className="space-y-10">

            {/* ── Hero ── */}
            <FadeIn step={0} as="section" aria-label="Introduction" className="space-y-3">
              <p className="section-title">SYSTEM / INIT · PORTFOLIO_V2025</p>
              <div className="accent-line" />

              {/* Text+buttons on left, image on right */}
              <div className="flex flex-col md:flex-row md:items-stretch gap-6">

                {/* Left: h1 + text + buttons */}
                <div className="flex-1 flex flex-col justify-center gap-4 order-1">
                  <h1 className="text-4xl md:text-5xl font-medium leading-tight tracking-tight" style={{ color: 'var(--text-primary)' }}>
                    Design is{' '}
                    <span style={{ color: 'var(--accent)', textShadow: '0 0 24px var(--glow)' }}>
                      Balance.
                    </span>
                  </h1>
                  <p className="text-sm md:text-lg font-light" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                    I'm Jake Greene, a curious designer who strives to find balance within the experiences I help bring to life. Rooted in graphic design and grown into software design, I bring both visual sensibility and technical range to every project I take on.
                  </p>
                  <div className="flex flex-col md:flex-row gap-3">
                    <Link
                      to="/ux"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded text-sm font-medium animate-glow w-full md:w-auto"
                      style={{ backgroundColor: 'var(--accent)', color: 'var(--bg-primary)', transition: 'opacity 0.2s' }}
                    >
                      See my UX &amp; design work <ArrowRight size={14} />
                    </Link>
                    <Link
                      to="/contact"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded text-sm font-medium w-full md:w-auto"
                      style={{ border: '1px solid var(--border-bright)', color: 'var(--text-secondary)', transition: 'border-color 0.2s' }}
                    >
                      Get in touch
                    </Link>
                  </div>
                </div>

                {/* Image — square on mobile (below buttons), tall sidebar on desktop */}
                <div className="flex aspect-square md:aspect-auto md:h-[320px] order-3 md:order-2 bp-card md:w-56 md:flex-shrink-0" style={{ overflow: 'hidden', flexDirection: 'row' }}>
                  {/* Image + overlays */}
                  <div className="relative flex-1" style={{ minWidth: 0 }}>
                    <img
                      src="/images/jake.jpeg"
                      alt="Jake Greene"
                      className="block w-full h-full hero-photo"
                      style={{ objectFit: 'cover', filter: 'grayscale(40%) brightness(0.75)' }}
                    />
                    {/* Green tint */}
                    <div className="absolute inset-0" style={{ background: 'var(--accent)', opacity: 0.07, mixBlendMode: 'color' }} />
                    {/* Noisy scanlines */}
                    <div className="absolute inset-0" style={{
                      background: `
                        repeating-linear-gradient(0deg, transparent 0px, transparent 2px, rgba(0,0,0,0.05) 2px, rgba(0,0,0,0.05) 3px),
                        repeating-linear-gradient(0deg, transparent 0px, transparent 5px, rgba(0,0,0,0.035) 5px, rgba(0,0,0,0.035) 7px),
                        repeating-linear-gradient(0deg, transparent 0px, transparent 9px, rgba(0,0,0,0.06) 9px, rgba(0,0,0,0.06) 10px),
                        repeating-linear-gradient(90deg, transparent 0px, transparent 6px, rgba(0,0,0,0.01) 6px, rgba(0,0,0,0.01) 7px)
                      `,
                      pointerEvents: 'none'
                    }} />
                  </div>
                  {/* Green meta strip */}
                  <div style={{
                    width: 22,
                    flexShrink: 0,
                    backgroundColor: '#252b22',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: '0.75rem',
                    paddingBottom: '0.75rem',
                    overflow: 'hidden',
                  }}>
                    <span style={{
                      writingMode: 'vertical-rl',
                      textOrientation: 'mixed',
                      whiteSpace: 'nowrap',
                      fontFamily: "'SUSE Mono', monospace",
                      fontSize: '0.68rem',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: '#5ee527',
                    }}>
                      Jake Greene
                    </span>
                    <span style={{
                      writingMode: 'vertical-rl',
                      textOrientation: 'mixed',
                      fontFamily: "'SUSE Mono', monospace",
                      fontSize: '0.68rem',
                      color: 'rgba(94, 229, 39, 0.35)',
                    }}>
                      //
                    </span>
                    <span style={{
                      writingMode: 'vertical-rl',
                      textOrientation: 'mixed',
                      whiteSpace: 'nowrap',
                      fontFamily: "'SUSE Mono', monospace",
                      fontSize: '0.68rem',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: '#5ee527',
                    }}>
                      May 10, 2026
                    </span>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn step={1} className="flex items-center gap-3">
              <div className="flex-1 accent-line" />
              <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>WORK I'M MOST PROUD OF</span>
              <div className="flex-1 accent-line" />
            </FadeIn>

            <FeaturedWork />

            <FadeIn step={3} className="flex items-center gap-3">
              <div className="flex-1 accent-line" />
              <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>§ 01 · PROFILE</span>
              <div className="flex-1 accent-line" />
            </FadeIn>

            <FadeIn step={4} as="section" aria-label="Background and current status" className="grid md:grid-cols-2 gap-5">
              <BlueprintCard label="ABOUT / BACKGROUND" title="My Story">
                <p>
                  I started in print — logos, packaging, editorial design. Curiosity pulled me toward screens,
                  where I discovered the wild, living nature of the web. I learned to code not to replace design,
                  but to speak its language more fluently.
                </p>
                <p className="mt-2">
                  Today I bring that full-stack perspective to UX: I sketch wireframes, write research plans,
                  prototype in code, and ship products that feel as good as they look.
                </p>
              </BlueprintCard>

              <BlueprintCard label="CURRENTLY / STATUS" title="What I'm Doing Now">
                <ul className="space-y-1.5 list-none">
                  {[
                    '↗  Staffed as UX Designer at a product team',
                    '↗  Building and maintaining a design system',
                    '↗  Mentoring junior designers on accessibility',
                    '↗  Exploring motion design & micro-interactions',
                  ].map(line => (
                    <li key={line} className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>{line}</li>
                  ))}
                </ul>
              </BlueprintCard>
            </FadeIn>

            <FadeIn step={5} className="flex items-center gap-3">
              <div className="flex-1 accent-line" />
              <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>§ 02 · TIMELINE</span>
              <div className="flex-1 accent-line" />
            </FadeIn>

            <FadeIn step={6} as="section" aria-label="Career timeline" className="space-y-3">
              <p className="section-title">CAREER TRAJECTORY</p>
              <div className="relative">
                <ol className="space-y-5 list-none">
                  {TIMELINE.map(({ year, role, company, tags }, i) => {
                    const isCurrent = i === TIMELINE.length - 1
                    const dotSize = isCurrent ? '0.875rem' : '0.625rem'
                    return (
                      <li
                        key={`${year}-${role}`}
                        className="md:flex md:gap-6 md:items-start fade-stagger"
                        style={{ position: 'relative', animationDelay: `${0.28 + i * 0.07}s` }}
                      >
                        {/* Desktop connecting line */}
                        {i < TIMELINE.length - 1 && (
                          <div aria-hidden="true" className="hidden md:block" style={{
                            position: 'absolute',
                            left: '10.5rem',
                            top: '0.35rem',
                            bottom: '-1.25rem',
                            width: 1,
                            backgroundColor: 'var(--border-color)',
                          }} />
                        )}
                        {/* Mobile connecting line — flushed left */}
                        {i < TIMELINE.length - 1 && (
                          <div aria-hidden="true" className="md:hidden" style={{
                            position: 'absolute',
                            left: '0.3125rem',
                            top: '0.35rem',
                            bottom: '-1.25rem',
                            width: 1,
                            backgroundColor: 'var(--border-color)',
                          }} />
                        )}

                        {/* Desktop year column */}
                        <span className="hidden md:inline font-mono text-xs w-36 text-right flex-shrink-0 pt-0.5 leading-tight whitespace-nowrap" style={{ color: isCurrent ? 'var(--text-secondary)' : 'var(--text-muted)', fontWeight: isCurrent ? 600 : undefined }}>
                          {year}
                        </span>

                        {/* Desktop dot — zero-width anchor so dot is centered on line */}
                        <div aria-hidden="true" className="hidden md:block relative z-10 flex-shrink-0" style={{ width: 0 }}>
                          <div style={{
                            position: 'absolute',
                            top: isCurrent ? '0.15rem' : '0.25rem',
                            left: `calc(-${dotSize} / 2)`,
                            width: dotSize,
                            height: dotSize,
                            borderRadius: '9999px',
                            backgroundColor: 'var(--accent)',
                            boxShadow: isCurrent ? '0 0 0 3px var(--bg-primary), 0 0 0 5px var(--accent), 0 0 14px var(--glow)' : '0 0 8px var(--glow)',
                          }} />
                        </div>

                        {/* Mobile dot — absolutely positioned flush left, centered on line */}
                        <div aria-hidden="true" className="md:hidden" style={{
                          position: 'absolute',
                          left: `calc(0.3125rem - ${dotSize} / 2)`,
                          top: isCurrent ? '0.15rem' : '0.25rem',
                          width: dotSize,
                          height: dotSize,
                          borderRadius: '9999px',
                          zIndex: 10,
                          backgroundColor: 'var(--accent)',
                          boxShadow: isCurrent ? '0 0 0 3px var(--bg-primary), 0 0 0 5px var(--accent), 0 0 14px var(--glow)' : '0 0 8px var(--glow)',
                        }} />

                        {/* Content */}
                        <div className="flex-1 pl-8 md:pl-0" style={{ paddingTop: isCurrent ? '0.05rem' : undefined }}>
                          {/* Mobile-only date label — stacked above role */}
                          <span className="md:hidden font-mono text-xs block mb-0.5 leading-tight" style={{ color: isCurrent ? 'var(--text-secondary)' : 'var(--text-muted)', fontWeight: isCurrent ? 600 : undefined }}>
                            {year}
                          </span>
                          {/* Role row */}
                          <div className="flex items-center gap-2 flex-wrap">
                            <p className="leading-tight" style={{ fontSize: isCurrent ? '0.95rem' : '0.875rem', fontWeight: isCurrent ? 700 : 600, color: 'var(--text-primary)' }}>{role}</p>
                            {isCurrent && (
                              <span className="font-mono text-xs px-1.5 py-0.5 rounded-sm animate-glow" style={{ backgroundColor: 'var(--accent)', color: 'var(--bg-primary)', fontSize: '0.6rem', letterSpacing: '0.1em' }}>
                                CURRENT
                              </span>
                            )}
                          </div>
                          {company && (
                            <p className="font-mono text-xs mt-0.5" style={{ color: 'var(--accent)', opacity: isCurrent ? 1 : 0.8 }}>{company}</p>
                          )}
                          <div className="flex flex-wrap gap-1 mt-1.5" aria-label={`Skills: ${tags.join(', ')}`}>
                            {tags.map(t => <span key={t} className="bp-tag" aria-hidden="true">{t}</span>)}
                          </div>
                        </div>
                      </li>
                    )
                  })}
                </ol>
              </div>
            </FadeIn>

            <FadeIn step={7} className="flex items-center gap-3">
              <div className="flex-1 accent-line" />
              <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>§ 03 · SKILLS</span>
              <div className="flex-1 accent-line" />
            </FadeIn>

            <FadeIn step={8} as="section" aria-label="Skills and tools" className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { label: 'DESIGN',   items: ['Figma', 'Adobe CC', 'Design Systems', 'Prototyping', 'Typography'] },
                { label: 'RESEARCH', items: ['User Interviews', 'Usability Testing', 'Journey Mapping', 'Heuristic Review'] },
                { label: 'CODE',     items: ['HTML / CSS', 'React', 'JavaScript', 'Tailwind', 'Git / GitHub'] },
              ].map(({ label, items }) => (
                <BlueprintCard key={label} label={label}>
                  <ul className="space-y-1 mt-1">
                    {items.map(s => (
                      <li key={s} className="flex items-center gap-2 font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                        <span style={{ color: 'var(--accent)', fontSize: '0.5rem' }}>◆</span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </BlueprintCard>
              ))}
            </FadeIn>

            <FadeIn step={9}>
              <p className="font-mono text-xs text-center pb-6" style={{ color: 'var(--text-muted)' }}>
                // END OF PROFILE · SCROLL OR NAVIGATE TO EXPLORE WORK
              </p>
            </FadeIn>

          </div>
        </PageWrapper>
      </div>
    </>
  )
}

function FeaturedWork() {
  const base = getFeaturedProjects()
  const n    = base.length

  // 2-up infinite carousel: clone 2 cards at each end so wrapping is always seamless.
  // items = [n-2, n-1,  0, 1, 2, …, n-1,  0, 1]
  //          ← clones ←  real cards  → clones →
  const items  = [base[n - 2], base[n - 1], ...base, base[0], base[1]]
  const OFFSET = 2

  const [idx,      setIdx]      = useState(OFFSET)
  const [animated, setAnimated] = useState(true)
  // Ref mirrors idx so onTransitionEnd always reads the live value, not a stale closure
  const idxRef = useRef(OFFSET)

  // Responsive: single card on mobile (<640px), two cards on desktop
  const [isNarrow, setIsNarrow] = useState(() => window.innerWidth < 640)
  useEffect(() => {
    const handler = () => setIsNarrow(window.innerWidth < 640)
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])

  // Drag state — pointer events handle both mouse and touch uniformly
  const pointerStartX = useRef(null)
  const [dragPx,    setDragPx]    = useState(0)
  const [dragging,  setDragging]  = useState(false)
  // Set to true as soon as pointer moves >5px so card Link clicks are suppressed on release
  const didDrag = useRef(false)

  const go = (dir) => {
    setAnimated(true)
    setIdx(prev => {
      const next = prev + dir
      if (next < 0 || next >= items.length) return prev
      idxRef.current = next
      return next
    })
  }

  const onTransitionEnd = () => {
    const cur = idxRef.current
    if (cur < OFFSET) {
      const jumped = cur + n
      idxRef.current = jumped
      setAnimated(false)
      setIdx(jumped)
    } else if (cur > OFFSET + n - 1) {
      const jumped = cur - n
      idxRef.current = jumped
      setAnimated(false)
      setIdx(jumped)
    }
  }

  useEffect(() => {
    if (!animated) {
      const raf = requestAnimationFrame(() => setAnimated(true))
      return () => cancelAnimationFrame(raf)
    }
  }, [animated])

  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse') return  // desktop: let clicks pass through normally
    pointerStartX.current = e.clientX
    didDrag.current = false
    setDragging(true)
    setDragPx(0)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e) => {
    if (e.pointerType === 'mouse' || pointerStartX.current === null) return
    const delta = e.clientX - pointerStartX.current
    if (Math.abs(delta) > 5) didDrag.current = true
    setDragPx(delta)
  }

  const onPointerUp = (e) => {
    if (e.pointerType === 'mouse' || pointerStartX.current === null) return
    const delta = e.clientX - pointerStartX.current
    pointerStartX.current = null
    setDragging(false)
    setDragPx(0)
    if (Math.abs(delta) > 50) go(delta < 0 ? 1 : -1)
  }

  // Suppress Link navigation only when a touch drag occurred (not a tap)
  const onClickCapture = (e) => {
    if (didDrag.current) {
      e.preventDefault()
      e.stopPropagation()
      didDrag.current = false
    }
  }

  // Mobile: 1 card at 90% → ~5% peek each side (signals swipeability)
  // Desktop: 2 cards at 44% each → 6% bleed each side
  const CARD_W  = isNarrow ? 90 : 44
  const VISIBLE = isNarrow ? 1  : 2
  const PEEK    = (100 - CARD_W * VISIBLE) / 2
  const tx      = `calc(${PEEK}% - ${idx * CARD_W}% + ${dragPx}px)`
  const realIdx = ((idx - OFFSET + n) % n)

  const btnStyle = {
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    width: 28, height: 28, borderRadius: '50%', cursor: 'pointer',
    background: 'none', border: '1px solid var(--border-color)',
    color: 'var(--text-muted)', transition: 'border-color 0.15s, color 0.15s',
    fontSize: '1rem', lineHeight: 1, fontFamily: 'monospace',
  }

  return (
    <FadeIn step={2} as="section" aria-label="Featured projects">
      {/* -mx-6 on mobile lets peek bleed past column padding; sm:mx-0 restores on desktop */}
      <div className="-mx-6 sm:mx-0">
        <div
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onClickCapture={onClickCapture}
          style={{
            overflow: 'hidden',
            cursor: dragging ? 'grabbing' : 'default',
            touchAction: 'pan-y',  // allow vertical page scroll; capture horizontal drags
            userSelect: 'none',
          }}
        >
          <div
            onTransitionEnd={onTransitionEnd}
            style={{
              display: 'flex',
              alignItems: 'stretch',
              transform: `translateX(${tx})`,
              transition: (animated && !dragging) ? 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)' : 'none',
              willChange: 'transform',
            }}
          >
            {items.map((p, i) => (
              <div key={i} style={{ minWidth: `${CARD_W}%`, padding: '0 0.375rem', display: 'flex', flexDirection: 'column' }}>
                {p.discipline === 'ux'
                  ? <CaseStudyCard project={p} index={0} />
                  : <ProjectCard   project={p} index={0} />
                }
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Controls ── */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginTop: '1rem' }}>
        <button onClick={() => go(-1)} aria-label="Previous project" style={btnStyle}>←</button>
        {base.map((_, i) => (
          <button
            key={i}
            onClick={() => { setAnimated(true); setIdx(i + OFFSET); idxRef.current = i + OFFSET }}
            aria-label={`Go to featured project ${i + 1}`}
            aria-current={i === realIdx ? 'true' : undefined}
            style={{
              width: i === realIdx ? 20 : 6,
              height: 6, borderRadius: 3, border: 'none', padding: 0,
              cursor: 'pointer',
              background: i === realIdx ? 'var(--accent)' : 'var(--border-bright)',
              transition: 'background 0.25s, width 0.25s',
            }}
          />
        ))}
        <button onClick={() => go(1)} aria-label="Next project" style={btnStyle}>→</button>
      </div>
    </FadeIn>
  )
}
