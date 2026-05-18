import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import FadeIn from '../components/FadeIn'

const ARTICLES = [
  { title: 'Circumventing The Dark Side of Design',                                     to: '/article/circumventing-dark-side' },
  { title: "Friday's 13 Tips to Overcome Design Workshop Facilitation Nerves",          to: '/article/workshop-facilitation-nerves' },
  { title: 'Transferable & Soft Skills: The Unjustly Unsung Heroes of Software Dev',    to: '/article/transferable-soft-skills' },
  { title: '10 Figma Shortcuts to Improve Your UI Design Proficiencies',                to: '/article/figma-shortcuts' },
  { title: 'Avoid the Hidden Costs of Taking Shortcuts in Software Design',             to: '/article/avoid-ux-shortcuts' },
]

const UPCOMING_ARTICLES = []

const TALKS = [
  {
    title: 'Typography 101',
    event: 'Insert Conference / Meetup',
    date: '2024',
    summary: 'Attention is the user\'s precious and finite gift to you. A presentation on the fundamentals of typography and how type choices shape what people read, feel, and remember.',
    href: null,
    image: '/images/typography-101.png',
    tags: ['Typography', 'UI Design', 'Visual Design'],
  },
  {
    title: 'From Blueprint to Browser: Closing the Gap Between Design and Dev',
    event: 'Insert Conference / Meetup',
    date: '2023',
    summary: 'Practical patterns for working directly with engineering teams — from shared component language to knowing when to stop designing and start building.',
    href: null,
    tags: ['Design Systems', 'Collaboration', 'Handoff'],
  },
]

function ArticleCard({ title, category, readTime, summary, href, tags }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="block bp-card corner-mark group h-full p-5 space-y-2"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="bp-tag">{category}</span>
          <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>{readTime}</span>
        </div>
        <ExternalLink size={12} className="flex-shrink-0" style={{ color: 'var(--accent)', opacity: 0.5 }} />
      </div>
      <h3
        className="text-base font-semibold leading-snug transition-colors group-hover:text-[var(--accent)]"
        style={{ color: 'var(--text-primary)' }}
      >
        {title}
      </h3>
      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{summary}</p>
      {tags?.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-1">
          {tags.map(t => <span key={t} className="bp-tag">{t}</span>)}
        </div>
      )}
    </a>
  )
}

function TalkCard({ title, event, date, summary, href, image, tags }) {
  const Inner = (
    <div className="bp-card corner-mark group h-full" style={{ overflow: 'hidden' }}>
      {image && (
        <div className="relative w-full overflow-hidden" style={{ aspectRatio: '16/9', borderBottom: '1px solid var(--border-color)' }}>
          <img src={image} alt={title} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
          <div
            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"
            style={{ backgroundColor: 'rgba(17,18,17,0.76)', backdropFilter: 'blur(2px)', transition: 'opacity 0.2s' }}
          >
            <span className="flex items-center gap-2 font-mono text-sm font-semibold" style={{ color: 'var(--accent)' }}>
              {href ? 'View Talk' : 'Coming Soon'} <ArrowRight size={14} />
            </span>
          </div>
        </div>
      )}
      <div className="p-5 space-y-2">
        <div className="flex items-start justify-between gap-3">
          <h3
            className="text-base font-semibold leading-snug transition-colors"
            style={{ color: 'var(--text-primary)' }}
          >
            {title}
          </h3>
          {href && <ExternalLink size={12} className="flex-shrink-0 mt-1" style={{ color: 'var(--accent)', opacity: 0.6 }} />}
        </div>
        <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>{event} · {date}</p>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{summary}</p>
        {tags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {tags.map(t => <span key={t} className="bp-tag">{t}</span>)}
          </div>
        )}
      </div>
    </div>
  )

  return href
    ? <a href={href} target="_blank" rel="noopener noreferrer" className="block h-full">{Inner}</a>
    : <div className="h-full">{Inner}</div>
}

export default function ThoughtsTalks() {
  useEffect(() => { document.title = 'Thoughts & Talks — Portfolio' }, [])
  return (
    <PageWrapper>
      <div className="space-y-8">

        <FadeIn step={0} as="section" className="space-y-3">
          <p className="section-title">DISCIPLINE_04 · THOUGHTS & TALKS</p>
          <div className="accent-line" />
          <h1 className="text-3xl md:text-4xl font-medium" style={{ color: 'var(--text-primary)' }}>
            Thoughts &amp; Talks
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Writing and presentations from the field — ideas worth sharing, lessons learned the hard way,
            and the occasional slide deck that survived contact with a real audience.
          </p>
        </FadeIn>

        {/* ── Writing ─────────────────────────────────────── */}
        <FadeIn step={1} className="flex items-center gap-3">
          <div className="flex-1 accent-line" />
          <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>WRITING</span>
          <div className="flex-1 accent-line" />
        </FadeIn>

        <FadeIn step={2} as="section">
          <div className="bp-card p-5">
            {[...ARTICLES.map(a => ({ title: a.title, to: a.to, soon: false })),
              ...UPCOMING_ARTICLES.map(title => ({ title, to: null, soon: true }))
            ].map(({ title, to, soon }, i, arr) => (
              <div
                key={i}
                className="flex items-center gap-3 py-2 fade-stagger"
                style={{
                  borderBottom: i < arr.length - 1 ? '1px solid var(--border-color)' : 'none',
                  animationDelay: `${0.15 + i * 0.05}s`,
                }}
              >
                <span className="font-mono text-xs flex-shrink-0" style={{ color: 'var(--accent)', opacity: 0.5 }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                {to
                  ? <Link to={to}
                      className="text-sm transition-colors hover:text-[var(--accent)]"
                      style={{ color: 'var(--text-secondary)' }}>
                      {title}
                    </Link>
                  : <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{title}</p>
                }
                <span className="ml-auto flex-shrink-0">
                  {soon
                    ? <span className="bp-tag font-mono text-xs">SOON</span>
                    : <ArrowRight size={11} style={{ color: 'var(--accent)', opacity: 0.5 }} />
                  }
                </span>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* ── Talks ───────────────────────────────────────── */}
        <FadeIn step={3} className="flex items-center gap-3">
          <div className="flex-1 accent-line" />
          <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>TALKS & PRESENTATIONS</span>
          <div className="flex-1 accent-line" />
        </FadeIn>

        <FadeIn step={4} as="section" className="grid md:grid-cols-2 gap-5">
          {TALKS.map((t, i) => (
            <div key={i} className="fade-stagger" style={{ animationDelay: `${0.15 + i * 0.07}s` }}>
              <TalkCard {...t} />
            </div>
          ))}
        </FadeIn>

        <FadeIn step={5}>
          <p className="font-mono text-xs text-center pb-6" style={{ color: 'var(--text-muted)' }}>
            // END · THOUGHTS_TALKS MODULE · MORE ON THE WAY
          </p>
        </FadeIn>

      </div>
    </PageWrapper>
  )
}
