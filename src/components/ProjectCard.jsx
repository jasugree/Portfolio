/**
 * Shared project card components — used on discipline pages AND the Home featured section.
 *
 * ProjectCard   → Web Development & Graphic Design (16:9 image, "View Project" hover)
 * CaseStudyCard → UX & Web Design (gradient + image overlay, "Read Case Study" hover)
 *
 * Both use h-full + flex-col so that inside a flex/grid container all cards
 * stretch to the same height, with the content area filling the leftover space.
 */

import { Link } from 'react-router-dom'
import { ArrowRight, Loader } from 'lucide-react'

export function ProjectCard({ project: p, index = 0 }) {
  return (
    <div className="fade-stagger h-full" style={{ animationDelay: `${0.21 + index * 0.07}s` }}>
      <Link to={`/project/${p.slug}`} className="flex flex-col bp-card corner-mark group h-full">
        <div
          className="relative w-full overflow-hidden flex-shrink-0"
          style={{ aspectRatio: '16/9', borderBottom: '1px solid var(--border-color)' }}
        >
          {(p.cardImage?.src || p.images?.[0]?.src) ? (
            <img
              src={p.cardImage?.src ?? p.images[0].src}
              alt={p.cardImage?.alt ?? p.images[0].alt ?? p.title}
              className="absolute inset-0 w-full h-full object-cover"
              style={{ objectPosition: p.cardImage?.objectPosition ?? p.images[0]?.objectPosition ?? 'center' }}
            />
          ) : (
            <>
              <div className="absolute inset-0 dot-grid-fine opacity-20" aria-hidden="true" />
              <div
                className="relative h-full flex items-center justify-center"
                style={{ background: `linear-gradient(135deg, ${p.accentColor}, var(--bg-primary))` }}
              >
                <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>[ PROJECT PREVIEW ]</span>
              </div>
            </>
          )}
          <div
            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"
            style={{ backgroundColor: 'rgba(17,18,17,0.76)', backdropFilter: 'blur(2px)', transition: 'opacity 0.2s' }}
          >
            <span className="flex items-center gap-2 font-mono text-sm font-semibold" style={{ color: 'var(--accent)' }}>
              View Project <ArrowRight size={14} />
            </span>
          </div>
        </div>
        <div className="p-4 space-y-2 flex-1">
          <p className="bp-label">{p.label}</p>
          <h3 className="text-base font-semibold leading-snug" style={{ color: 'var(--text-primary)' }}>{p.title}</h3>
          <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>{p.meta}</p>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{p.summary}</p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {p.tags.map(t => <span key={t} className="bp-tag">{t}</span>)}
          </div>
        </div>
      </Link>
    </div>
  )
}

export function ComingSoonCard({ index = 0 }) {
  return (
    <div className="fade-stagger h-full" style={{ animationDelay: `${0.35 + index * 0.07}s` }}>
      <div
        className="flex flex-col h-full rounded"
        style={{
          background: 'transparent',
          border: '1.5px dashed var(--border-bright)',
          minHeight: 260,
        }}
      >
        {/* Blueprint schematic header zone */}
        <div
          className="relative flex-1 flex flex-col items-center justify-center gap-3 p-6"
          style={{ borderBottom: '1.5px dashed var(--border-bright)' }}
        >
          {/* Corner tick marks */}
          {[['top-2 left-2', 'border-t border-l'], ['top-2 right-2', 'border-t border-r'],
            ['bottom-2 left-2', 'border-b border-l'], ['bottom-2 right-2', 'border-b border-r']].map(([pos, borders]) => (
            <span
              key={pos}
              className={`absolute ${pos} w-3 h-3 ${borders}`}
              style={{ borderColor: 'var(--accent)', opacity: 0.4 }}
            />
          ))}
          <Loader size={20} style={{ color: 'var(--accent)', opacity: 0.5 }} />
          <p className="font-mono text-xs tracking-widest uppercase" style={{ color: 'var(--text-muted)', opacity: 0.5 }}>
            [ IN PROGRESS ]
          </p>
          <p
            className="font-display text-lg font-medium text-center leading-snug whitespace-nowrap"
            style={{ color: 'var(--text-muted)', opacity: 0.45 }}
          >
            Does designing this portfolio count?
          </p>
          <p className="font-mono text-xs text-center" style={{ color: 'var(--text-muted)', opacity: 0.4 }}>
            More work on the way.
          </p>
        </div>

        {/* Footer tag strip */}
        <div className="flex flex-wrap gap-1.5 p-4">
          {['Details will go here...'].map(t => (
            <span
              key={t}
              className="font-mono text-xs px-2 py-0.5 rounded-sm"
              style={{
                border: '1px dashed var(--border-color)',
                color: 'var(--text-muted)',
                opacity: 0.5,
                background: 'transparent',
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export function CaseStudyCard({ project: p, index = 0 }) {
  return (
    <div className="fade-stagger h-full" style={{ animationDelay: `${0.35 + index * 0.07}s` }}>
      <Link to={`/project/${p.slug}`} className="flex flex-col bp-card corner-mark group h-full">
        <div
          className="relative w-full overflow-hidden flex-shrink-0"
          style={{ aspectRatio: '16/9', borderBottom: '1px solid var(--border-color)' }}
        >
          {p.images?.[0]?.src && (
            <img
              src={p.images[0].src}
              alt={p.images[0].alt || p.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          <div
            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"
            style={{ backgroundColor: 'rgba(17,18,17,0.76)', backdropFilter: 'blur(2px)', transition: 'opacity 0.2s' }}
          >
            <span className="flex items-center gap-2 font-mono text-sm font-semibold" style={{ color: 'var(--accent)' }}>
              Read Case Study <ArrowRight size={14} />
            </span>
          </div>
        </div>
        <div className="p-4 space-y-2 flex-1">
          <p className="bp-label">{p.label}</p>
          <h3 className="text-base font-semibold leading-snug" style={{ color: 'var(--text-primary)' }}>{p.title}</h3>
          <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>{p.meta}</p>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{p.summary}</p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {p.tags.map(t => <span key={t} className="bp-tag">{t}</span>)}
          </div>
        </div>
      </Link>
    </div>
  )
}
