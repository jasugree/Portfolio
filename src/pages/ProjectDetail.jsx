import { useParams, Link, useNavigate } from 'react-router-dom'
import { useEffect, useState, useRef } from 'react'
import { ArrowLeft, ArrowRight, ArrowDown, ExternalLink, Tag, Calendar, User, Clock, PenTool, SquareCode, MonitorPlay, Mail, DoorClosedLocked, Aperture, Type, PencilRuler, Printer } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import FadeIn from '../components/FadeIn'
import { getProjectBySlug, getAdjacentProjects } from '../data/projects'

// ── Image placeholder ─────────────────────────────────────────────
function ImagePlaceholder({ caption, accentColor, index }) {
  return (
    <div className="space-y-1.5">
      <div className="relative w-full rounded overflow-hidden" style={{ aspectRatio: '16/9' }}>
        <div className="absolute inset-0 dot-grid-fine opacity-30" aria-hidden="true" />
        <div
          className="relative h-full flex flex-col items-center justify-center gap-2"
          style={{ background: `linear-gradient(135deg, ${accentColor} 0%, var(--bg-primary) 100%)`, border: '1px dashed var(--border-color)' }}
        >
          <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
            [ IMAGE {String(index + 1).padStart(2, '0')} ]
          </span>
          <span className="font-mono text-center px-4" style={{ color: 'var(--text-muted)', fontSize: '0.6rem' }}>
            Drop asset at public/images/ and update src/data/projects.js
          </span>
        </div>
      </div>
      {caption && (
        <div className="flex justify-center">
          <p className="font-mono text-xs text-left" style={{ color: 'var(--text-muted)', letterSpacing: '0.05em', width: '75%' }}>↑ {caption}</p>
        </div>
      )}
    </div>
  )
}

function ProjectImage({ src, alt, caption, accentColor, index }) {
  if (!src) return <ImagePlaceholder caption={caption} accentColor={accentColor} index={index} />
  return (
    <div className="space-y-1.5">
      <img src={src} alt={alt} className="w-full rounded" loading="lazy" />
      {caption && (
        <div className="flex justify-center">
          <p className="font-mono text-xs text-left" style={{ color: 'var(--text-muted)', letterSpacing: '0.05em', width: '75%' }}>↑ {caption}</p>
        </div>
      )}
    </div>
  )
}

function CaseSection({ number, title, content, highlight = false }) {
  return (
    <div
      className="relative p-5 rounded"
      style={{
        backgroundColor: highlight ? 'var(--bg-elevated)' : 'var(--bg-surface)',
        border: `1px solid ${highlight ? 'var(--border-bright)' : 'var(--border-color)'}`,
        boxShadow: highlight ? '0 0 12px rgba(94,229,39,0.05)' : 'none',
      }}
    >
      <div className="flex items-baseline gap-3 mb-3">
        <span className="font-mono text-3xl font-bold leading-none" style={{ color: 'var(--accent)', opacity: 0.25 }}>{number}</span>
        <h3 className="font-mono text-xs font-semibold tracking-widest uppercase" style={{ color: 'var(--accent)' }}>{title}</h3>
      </div>
      <p className="project-rich-text text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }} dangerouslySetInnerHTML={{ __html: content }} />
    </div>
  )
}

const ICON_MAP = { PenTool, SquareCode, MonitorPlay, Mail, 'aperture': Aperture, 'type': Type, 'pencil-ruler': PencilRuler, 'printer': Printer }

function ResponsibilitySection({ iconName, title, content, highlight = false }) {
  const Icon = ICON_MAP[iconName]
  return (
    <div
      className="relative p-5 rounded overflow-hidden"
      style={{
        backgroundColor: highlight ? 'var(--bg-elevated)' : 'var(--bg-surface)',
        border: `1px solid ${highlight ? 'var(--border-bright)' : 'var(--border-color)'}`,
        boxShadow: highlight ? '0 0 12px rgba(94,229,39,0.05)' : 'none',
      }}
    >
      {/* Large background icon */}
      {Icon && (
        <Icon
          size={72}
          strokeWidth={1}
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: 12,
            right: 12,
            color: 'var(--accent)',
            opacity: 0.08,
            pointerEvents: 'none',
          }}
        />
      )}
      <div className="relative">
        <h3 className="font-mono text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: 'var(--accent)' }}>{title}</h3>
        <p className="project-rich-text text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }} dangerouslySetInnerHTML={{ __html: content }} />
      </div>
    </div>
  )
}

const DISC_NAV = {
  ux:      { path: '/ux',      label: 'UX & Web Design'           },
  web:     { path: '/web',     label: 'Web Development'           },
  graphic: { path: '/graphic', label: 'Graphic Design'            },
}

// ── Password gate (client-side obfuscation only) ─────────────────
const GATED_SLUGS = {
  'iot-smart-home':               '247f5dd02b88f5d27246f10485cdafda40f31d2e4f8099e45f118d4fb479e807',
  'financial-forecasting-software':'247f5dd02b88f5d27246f10485cdafda40f31d2e4f8099e45f118d4fb479e807',
  'vet-rebates-app':              '247f5dd02b88f5d27246f10485cdafda40f31d2e4f8099e45f118d4fb479e807',
}

async function sha256(str) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str))
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('')
}

function useGatePolygon(canvasRef, isLightRef) {
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const edgeBuffer = 2
    const pixelRatio = window.devicePixelRatio || 2
    let width, height, cols, rows, points, animationFrameId, resizeTimer

    function calculateGridSize() {
      const aspect = window.innerWidth / window.innerHeight
      cols = window.innerWidth < 768 ? 4 : 7
      rows = window.innerWidth < 768 ? Math.round(cols / aspect) + 1 : 6
    }
    function resizeCanvas() {
      width = window.innerWidth; height = window.innerHeight
      canvas.width = width * pixelRatio; canvas.height = height * pixelRatio
      canvas.style.width = width + 'px'; canvas.style.height = height + 'px'
      ctx.setTransform(1,0,0,1,0,0); ctx.scale(pixelRatio, pixelRatio)
      calculateGridSize(); initPoints()
    }
    function initPoints() {
      points = []
      for (let y = -edgeBuffer; y <= rows + edgeBuffer; y++) {
        for (let x = -edgeBuffer; x <= cols + edgeBuffer; x++) {
          const baseX = (x / cols) * width, baseY = (y / rows) * height
          const jX = (Math.random() - 0.5) * (width / cols) * 0.3
          const jY = (Math.random() - 0.5) * (height / rows) * 0.3
          points.push({ x: baseX+jX, y: baseY+jY, ox: baseX+jX, oy: baseY+jY,
            phase: Math.random()*Math.PI*2, amp: 20+Math.random()*30, freqOffset: Math.random()*1.5+0.5 })
        }
      }
    }
    function getPoint(x, y) {
      return points[(y+edgeBuffer)*(cols+1+edgeBuffer*2)+(x+edgeBuffer)]
    }
    function drawTriangle(p1, p2, p3, time) {
      const light = { x: Math.cos(time/450000), y: Math.sin(time/501000) }
      const nX = (p2.y-p1.y)*(p3.y-p1.y), nY = (p2.x-p1.x)*(p3.x-p1.x)
      const nLen = Math.sqrt(nX**2+nY**2)+0.001
      const brightness = Math.max(0, Math.min(1, 0.5+0.5*(light.x*nX+light.y*nY)/nLen))
      const gray = isLightRef.current ? Math.floor(218+brightness*15) : Math.floor(17+brightness*12)
      ctx.beginPath(); ctx.moveTo(p1.x,p1.y); ctx.lineTo(p2.x,p2.y); ctx.lineTo(p3.x,p3.y)
      ctx.closePath(); ctx.fillStyle = `rgb(${gray},${gray},${gray})`; ctx.fill()
    }
    function animate(time) {
      ctx.fillStyle = isLightRef.current ? '#f2f2f0' : '#171717'
      ctx.fillRect(0,0,width,height)
      for (let p of points) {
        p.y = p.oy + Math.sin((time/3000)*p.freqOffset+p.phase)*p.amp
        p.x = p.ox + Math.cos((time/4000)*p.freqOffset+p.phase)*(p.amp*0.4)
      }
      for (let y=-edgeBuffer; y<rows+edgeBuffer; y++) {
        for (let x=-edgeBuffer; x<cols+edgeBuffer; x++) {
          const p1=getPoint(x,y),p2=getPoint(x+1,y),p3=getPoint(x,y+1),p4=getPoint(x+1,y+1)
          drawTriangle(p1,p2,p3,time); drawTriangle(p3,p2,p4,time)
        }
      }
      animationFrameId = requestAnimationFrame(animate)
    }
    function start() { cancelAnimationFrame(animationFrameId); resizeCanvas(); animate(0) }
    const handleResize = () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(start, 100) }
    window.addEventListener('resize', handleResize)
    start()
    return () => { cancelAnimationFrame(animationFrameId); clearTimeout(resizeTimer); window.removeEventListener('resize', handleResize) }
  }, [canvasRef])
}

function PasswordGate({ slug, onUnlock }) {
  const [error, setError] = useState('')
  const inputRef = useRef(null)
  const canvasRef = useRef(null)
  const [isLight, setIsLight] = useState(() => document.documentElement.classList.contains('light'))
  const isLightRef = useRef(isLight)

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const light = document.documentElement.classList.contains('light')
      setIsLight(light)
      isLightRef.current = light
    })
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  useGatePolygon(canvasRef, isLightRef)

  async function handleSubmit(e) {
    e.preventDefault()
    const val = inputRef.current?.value ?? ''
    const hash = await sha256(val)
    if (hash === GATED_SLUGS[slug]) {
      sessionStorage.setItem(`pw-ok-${slug}`, '1')
      onUnlock()
    } else {
      setError('Wrong password')
    }
  }

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 9999 }}>
      {/* Polygon canvas */}
      <canvas ref={canvasRef} aria-hidden="true"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} />
      {/* Dark overlay */}
      {!isLight && (
        <div aria-hidden="true"
          style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(23,23,23,0.5)', pointerEvents: 'none' }} />
      )}
      {/* Centered form — offset for nav on desktop */}
      <style>{`@media (min-width: 768px) { .pw-gate-inner { margin-left: var(--nav-width); } }`}</style>
      <div style={{ position: 'relative', zIndex: 1, height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
        <form
          className="pw-gate-inner"
          onSubmit={handleSubmit}
          style={{ width: '100%', maxWidth: 320, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}
        >
          <DoorClosedLocked size={36} strokeWidth={1.25} style={{ color: 'var(--accent)', opacity: 0.8, marginBottom: '0.25rem' }} />
          <p className="bp-label" style={{ textAlign: 'center', marginBottom: '0.25rem' }}>PASSWORD REQUIRED</p>
          <input
            ref={inputRef}
            type="password"
            autoComplete="off"
            autoFocus
            placeholder="Enter password"
            className="font-mono text-sm"
            style={{
              padding: '0.75rem 1rem',
              border: '1px solid var(--border-bright)',
              borderRadius: 4,
              background: 'var(--bg-elevated)',
              color: 'var(--text-primary)',
              width: '100%',
            }}
          />
          <button
            type="submit"
            className="font-display text-sm w-full"
            style={{ padding: '0.75rem 1rem', borderRadius: 4, background: 'var(--accent)', color: 'var(--bg-primary)', border: 'none', cursor: 'pointer' }}
          >
            Unlock
          </button>
          <p className="font-mono text-xs" style={{ color: '#f88', minHeight: '1.25rem', textAlign: 'center' }}>{error}</p>
        </form>
      </div>
    </div>
  )
}

export default function ProjectDetail() {
  const { slug }  = useParams()
  const navigate  = useNavigate()
  const project   = getProjectBySlug(slug)
  const isGated   = slug in GATED_SLUGS
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem(`pw-ok-${slug}`) === '1')

  if (!project) {
    return (
      <PageWrapper>
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center">
          <p className="font-mono text-5xl font-bold" style={{ color: 'var(--accent)', opacity: 0.3 }}>404</p>
          <p className="font-mono text-sm" style={{ color: 'var(--text-muted)' }}>Project not found — <code>{slug}</code></p>
          <button onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-4 py-2 rounded text-sm"
            style={{ border: '1px solid var(--border-bright)', color: 'var(--text-secondary)' }}>
            <ArrowLeft size={14} /> Go back
          </button>
        </div>
      </PageWrapper>
    )
  }

  const { prev, next } = getAdjacentProjects(slug, project.discipline)
  const backNav        = DISC_NAV[project.discipline] ?? { path: '/', label: 'Work' }

  useEffect(() => {
    document.title = project ? `${project.title} — Portfolio` : 'Project — Portfolio'
  }, [project])

  // Dynamically load Google Fonts required by this project's typography data
  useEffect(() => {
    if (!project?.typography) return
    const toLoad = project.typography.filter(t => t.googleFont).map(t => t.googleFont)
    if (!toLoad.length) return
    const href = `https://fonts.googleapis.com/css2?${toLoad.map(f => `family=${f.replace(/ /g, '+')}`).join('&')}&display=swap`
    const existing = document.querySelector(`link[href="${href}"]`)
    if (existing) return
    const link = Object.assign(document.createElement('link'), { rel: 'stylesheet', href })
    document.head.appendChild(link)
    return () => { if (document.head.contains(link)) document.head.removeChild(link) }
  }, [project])

  if (isGated && !unlocked) {
    return <PasswordGate slug={slug} onUnlock={() => setUnlocked(true)} />
  }

  return (
    <PageWrapper>
      <div className="space-y-10 md:space-y-16">

        {/* Breadcrumb */}
        <FadeIn step={0} as="nav" className="flex items-center gap-2 text-xs font-mono" aria-label="Breadcrumb">
          <Link to={backNav.path} className="flex items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
            style={{ color: 'var(--text-muted)' }}>
            <ArrowLeft size={12} /> {backNav.label}
          </Link>
          <span style={{ color: 'var(--border-bright)' }}>/</span>
          <span style={{ color: 'var(--text-secondary)' }}>{project.title}</span>
        </FadeIn>

        {/* Hero + Meta grid + Hero image — all tight together */}
        <FadeIn step={1}>
          <div className="space-y-6">
            <section className="space-y-4">
              <p className="section-title">{project.label}</p>
              <div className="accent-line" />
              <h1 className="text-3xl md:text-4xl font-medium leading-tight" style={{ color: 'var(--text-primary)' }}>
                {project.title}
              </h1>
              <p className="text-sm font-mono" style={{ color: 'var(--text-muted)' }}>{project.meta}</p>
              <div className="flex flex-wrap gap-2 pt-1">
                {project.tags.map(t => <span key={t} className="bp-tag">{t}</span>)}
              </div>
            </section>

            <div className="space-y-4">
              <div
                className="grid grid-cols-2 sm:grid-cols-4 gap-px"
                style={{ border: '1px solid var(--border-color)', borderRadius: 4, overflow: 'hidden' }}
              >
                {[
                  { icon: Calendar, label: 'YEAR',     value: project.year     },
                  { icon: User,     label: 'ROLE',     value: project.role     },
                  { icon: Tag,      label: 'CLIENT',   value: project.client   },
                  { icon: Clock,    label: 'DURATION', value: project.duration },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex flex-col gap-1 p-3" style={{ backgroundColor: 'var(--bg-surface)' }}>
                    <div className="flex items-center gap-1.5">
                      <Icon size={10} style={{ color: 'var(--accent)' }} />
                      <span className="bp-label">{label}</span>
                    </div>
                    <span className="text-sm font-medium leading-snug" style={{ color: 'var(--text-primary)' }}>{value}</span>
                  </div>
                ))}
              </div>

              {(project.heroImages?.length > 0 || project.images?.length > 0) && (
                <div className="space-y-1.5">
                  {project.heroImages?.length > 0
                    ? (
                      <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${project.heroImages.length}, 1fr)` }}>
                        {project.heroImages.map((img, i) => (
                          <img key={i} src={img.src} alt={img.alt} className="w-full rounded" style={{ border: '1px solid var(--border-color)', display: 'block' }} loading="lazy" />
                        ))}
                      </div>
                    )
                    : project.images[0].src
                      ? <img src={project.images[0].src} alt={project.images[0].alt} className="w-full rounded" style={{ border: '1px solid var(--border-color)' }} loading="lazy" />
                      : <ImagePlaceholder caption={null} accentColor={project.accentColor} index={0} />
                  }
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
                    {project.images?.[0]?.caption
                      ? <p className="font-mono text-xs" style={{ color: 'var(--text-muted)', letterSpacing: '0.05em' }}>↑ {project.images[0].caption}</p>
                      : <span />
                    }
                    <div className="flex items-center gap-2">
                      {project.images?.length > 1 && (
                        <button
                          onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
                          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded text-sm transition-colors"
                          style={{ border: '1px solid var(--border-bright)', color: 'var(--text-secondary)' }}>
                          <ArrowDown size={12} style={{ color: 'var(--accent)' }} />
                          Jump to Gallery
                        </button>
                      )}
                      {project.links?.length > 0 && (
                        <a href={project.links[0].href} target="_blank" rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded text-sm font-medium animate-glow"
                          style={{ backgroundColor: 'var(--accent)', color: 'var(--bg-primary)', transition: 'opacity 0.2s' }}>
                          <ExternalLink size={12} />
                          {project.links[0].label}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </FadeIn>

        {/* Overview */}
        <FadeIn step={4} as="section" className="space-y-3 md:space-y-5">
          <div className="flex items-center gap-3">
            <div className="flex-1 accent-line" />
            <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>OVERVIEW</span>
            <div className="flex-1 accent-line" />
          </div>
          <p className="project-rich-text text-base leading-relaxed pt-1" style={{ color: 'var(--text-secondary)' }} dangerouslySetInnerHTML={{ __html: project.overview }} />
        </FadeIn>

        {/* Case study sections / Responsibilities */}
        {!project.hideStory && <FadeIn step={5} as="section" className="space-y-3 md:space-y-5">
          <div className="flex items-center gap-3">
            <div className="flex-1 accent-line" />
            <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
              {project.disciplines ? 'AREAS OF DISCIPLINE' : project.responsibilities ? 'MY RESPONSIBILITIES' : 'THE STORY'}
            </span>
            <div className="flex-1 accent-line" />
          </div>
          {project.disciplines ? (
            <div className="grid md:grid-cols-2 gap-3">
              {project.disciplines.map(({ label, detail, icon }, i) => {
                const iconKeys = ['aperture', 'type', 'pencil-ruler', 'printer']
                return (
                  <ResponsibilitySection
                    key={label}
                    iconName={icon ?? iconKeys[i]}
                    title={label}
                    content={detail}
                    highlight={i === project.disciplines.length - 1}
                  />
                )
              })}
            </div>
          ) : project.responsibilities ? (
            <div className="grid md:grid-cols-2 gap-3">
              {project.responsibilities.map((r, i) => (
                <ResponsibilitySection
                  key={r.title}
                  iconName={r.icon}
                  title={r.title}
                  content={r.content}
                  highlight={i === project.responsibilities.length - 1}
                />
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-3">
              <CaseSection number="01" title={project.storyTitles?.[0] ?? 'The Challenge'} content={project.challenge} />
              <CaseSection number="02" title={project.storyTitles?.[1] ?? 'The Approach'}  content={project.approach}  />
              <CaseSection number="03" title={project.storyTitles?.[2] ?? 'The Solution'}  content={project.solution}  />
              <CaseSection number="04" title={project.storyTitles?.[3] ?? 'The Outcome'}   content={project.outcome}   highlight />
            </div>
          )}
        </FadeIn>}

        {/* Gallery */}
        {project.images?.length > 1 && (
          <FadeIn step={6} as="section" id="gallery" className="space-y-3 md:space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex-1 accent-line" />
              <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>GALLERY</span>
              <div className="flex-1 accent-line" />
            </div>
            {/* Full-width first gallery image */}
            {project.images[1] && (
              <div className="space-y-1.5" style={{ marginBottom: '4rem' }}>
                <img src={project.images[1].src} alt={project.images[1].alt} className="w-full rounded" loading="lazy" />
                {project.images[1].caption && (
                  <div className="flex justify-center">
                    <p className="font-mono text-xs text-left" style={{ color: 'var(--text-muted)', letterSpacing: '0.05em', width: '75%' }}>↑ {project.images[1].caption}</p>
                  </div>
                )}
              </div>
            )}

            {/* Remaining images in 6-col grid */}
            {project.images.length > 2 && (
              <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
                {project.images.slice(2).map((img, i) => {
                  const span = img.cols ?? 3
                  const spanCls = {
                    2: 'sm:col-span-2',
                    3: 'sm:col-span-3',
                    4: 'sm:col-span-4',
                    6: 'sm:col-span-6',
                  }[span] ?? 'sm:col-span-3'
                  if (img.stack) {
                    return (
                      <div key={i} className={spanCls}>
                        <div className="space-y-2">
                          <img src={img.src} alt={img.alt} className="w-full rounded" loading="lazy" />
                          {img.stack.map((s, j) => (
                            <img key={j} src={s.src} alt={s.alt} className="w-full rounded" loading="lazy" />
                          ))}
                        </div>
                        {img.caption && (
                          <div className="flex justify-center mt-1.5">
                            <p className="font-mono text-xs text-left" style={{ color: 'var(--text-muted)', letterSpacing: '0.05em', width: '75%' }}>↑ {img.caption}</p>
                          </div>
                        )}
                      </div>
                    )
                  }
                  return (
                    <div key={i} className={spanCls}>
                      <ProjectImage {...img} accentColor={project.accentColor} index={i + 2} />
                    </div>
                  )
                })}
              </div>
            )}
          </FadeIn>
        )}

        {/* Branding + Design System — icons and color swatches on matching grids */}
        {(project.icons?.length > 0 || project.logos?.length > 0 || project.swatches?.length > 0 || project.typography?.length > 0 || project.artifacts?.length > 0) && (
          <FadeIn step={7} as="section" className="space-y-3 md:space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex-1 accent-line" />
              <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>BRANDING + DESIGN SYSTEM</span>
              <div className="flex-1 accent-line" />
            </div>

            <div className="bp-card p-6 space-y-6">
              {/* ── Logos ── */}
              {project.logos?.length > 0 && (
                <div>
                  <p className="bp-label mb-4">LOGO</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-stretch">
                    {project.logos.map((logo, i) => (
                      <div key={i} className="flex flex-col items-center h-full">
                        {/* Image area grows to fill, keeping logo vertically centred */}
                        <div className="flex-1 flex items-center justify-center w-full py-2">
                          <img
                            src={logo.src}
                            alt={logo.alt}
                            className="brand-logo"
                            style={{ maxHeight: 110, maxWidth: '100%', objectFit: 'contain', opacity: 0.9 }}
                          />
                        </div>
                        {/* Caption pinned to bottom */}
                        {logo.caption && (
                          <p className="font-mono text-center mt-3" style={{ color: 'var(--text-muted)', fontSize: '0.72rem', lineHeight: 1.6 }}>
                            {logo.caption}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {project.logos?.length > 0 && project.icons?.length > 0 && <div className="accent-line" />}

              {/* ── Icons ── */}
              {project.icons?.length > 0 && (
                <div>
                  <p className="bp-label mb-4">ICONS</p>
                  <div className="grid grid-cols-4 gap-4">
                    {project.icons.map((icon, i) => (
                      <div key={i} className="flex items-center justify-center">
                        <img
                          src={icon.src}
                          alt={icon.alt}
                          className={icon.preserveColor ? undefined : 'brand-logo'}
                          style={{ width: 68, height: 68, opacity: 0.85 }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── Typography ── */}
              {project.typography?.length > 0 && (
                <>
                  <div className="accent-line" />
                  <div>
                    <p className="bp-label mb-4">TYPOGRAPHY</p>
                    <div className="grid sm:grid-cols-2 gap-8">
                      {project.typography.map(({ name, role, family }) => (
                        <div key={name} className="space-y-3">
                          {/* Role + name header */}
                          <div>
                            <p className="font-mono" style={{ color: 'var(--text-muted)', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.25rem' }}>
                              {role}
                            </p>
                            <p style={{ fontFamily: family, fontWeight: 700, fontSize: '1.5rem', color: 'var(--text-primary)', lineHeight: 1.1 }}>
                              {name}
                            </p>
                          </div>
                          {/* Large alphabet showcase */}
                          <div style={{ fontFamily: family, color: 'var(--text-secondary)', fontSize: '1.35rem', lineHeight: 1.7, letterSpacing: '0.03em' }}>
                            <p>Aa Bb Cc Dd Ee Ff Gg Hh Ii</p>
                            <p>Jj Kk Ll Mm Nn Oo Pp Qq Rr</p>
                            <p>Ss Tt Uu Vv Ww Xx Yy Zz</p>
                          </div>
                          {/* Weight samples */}
                          <div className="flex flex-wrap gap-4 pt-1">
                            {[{w:400,label:'Regular'},{w:700,label:'Bold'}].map(({w,label}) => (
                              <span key={w} style={{ fontFamily: family, fontWeight: w, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                {label}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* ── Color palette ── */}
              {project.swatches?.length > 0 && (
                <>
                  <div className="accent-line" />
                  <div>
                    <p className="bp-label mb-4">COLOR PALETTE</p>
                    <div
                      className="grid gap-4"
                      style={{ gridTemplateColumns: `repeat(${project.swatches.length}, 1fr)` }}
                    >
                      {project.swatches.map(({ hex, name }) => (
                        <div key={hex} className="flex flex-col items-center gap-1.5">
                          <div
                            style={{
                              width: 52, height: 52,
                              backgroundColor: hex,
                              border: '1px solid var(--border-color)',
                              borderRadius: 4,
                            }}
                          />
                          <div className="text-center">
                            <p className="font-mono" style={{ color: 'var(--text-muted)', fontSize: '0.6rem' }}>{name}</p>
                            <p className="font-mono" style={{ color: 'var(--text-muted)', fontSize: '0.6rem', opacity: 0.7 }}>{hex}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* ── Artifact + Photo Treatment ── */}
              {project.artifacts?.length > 0 && (
                <>
                  <div className="accent-line" />
                  <div>
                    <p className="bp-label mb-4">ARTIFACT + PHOTO TREATMENT</p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
                      {project.artifacts.map((art, i) => (
                        <div key={i} className="overflow-hidden rounded">
                          <img
                            src={art.src}
                            alt={art.alt}
                            style={{ width: '88%', height: 'auto', objectFit: 'contain', display: 'block', margin: '0 auto' }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </FadeIn>
        )}

        {/* Prev / Next */}
        <FadeIn step={9} as="section">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex-1 accent-line" />
            <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
              MORE {backNav.label.toUpperCase()} WORK
            </span>
            <div className="flex-1 accent-line" />
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {prev ? (
              <Link to={`/project/${prev.slug}`} className="bp-card p-4 flex items-center gap-3 group">
                <ArrowLeft size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                <div className="min-w-0">
                  <p className="bp-label">PREVIOUS</p>
                  <p className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>{prev.title}</p>
                  <p className="font-mono text-xs truncate" style={{ color: 'var(--text-muted)' }}>{prev.meta}</p>
                </div>
              </Link>
            ) : <div />}

            {next && (
              <Link to={`/project/${next.slug}`} className="bp-card p-4 flex items-center gap-3 text-right group sm:flex-row-reverse">
                <ArrowRight size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                <div className="min-w-0">
                  <p className="bp-label">NEXT</p>
                  <p className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>{next.title}</p>
                  <p className="font-mono text-xs truncate" style={{ color: 'var(--text-muted)' }}>{next.meta}</p>
                </div>
              </Link>
            )}
          </div>
        </FadeIn>

        <FadeIn step={9} className="flex justify-center pb-8">
          <Link to={backNav.path}
            className="flex items-center gap-2 px-4 py-2 rounded text-sm font-mono"
            style={{ color: 'var(--text-muted)', border: '1px solid var(--border-color)', transition: 'border-color 0.15s' }}>
            <ArrowLeft size={12} /> Back to {backNav.label}
          </Link>
        </FadeIn>

      </div>
    </PageWrapper>
  )
}
