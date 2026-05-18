/**
 * BlueprintCard — reusable card with corner marks and hover glow.
 * Props:
 *  - label:   small monospace label above the title (optional)
 *  - title:   card heading
 *  - tags:    array of strings for skill/tech tags
 *  - meta:    secondary metadata string
 *  - children: card body content
 *  - className: extra Tailwind classes
 */
export default function BlueprintCard({ label, title, tags = [], meta, children, className = '' }) {
  return (
    <div className={`bp-card corner-mark p-5 group ${className}`}>
      {/* Corner dot grid */}
      <div
        className="absolute inset-0 dot-grid-fine opacity-0 group-hover:opacity-30 transition-opacity duration-500 rounded pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative">
        {label && <p className="bp-label mb-1">{label}</p>}

        {title && (
          <h3
            className="text-base font-semibold mb-1 leading-snug"
            style={{ color: 'var(--text-primary)' }}
          >
            {title}
          </h3>
        )}

        {meta && (
          <p className="font-mono text-xs mb-3" style={{ color: 'var(--text-muted)' }}>
            {meta}
          </p>
        )}

        {children && (
          <div className="text-sm leading-relaxed mb-3" style={{ color: 'var(--text-secondary)' }}>
            {children}
          </div>
        )}

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {tags.map(t => (
              <span key={t} className="bp-tag">{t}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
