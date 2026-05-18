import { useEffect } from 'react'
import PageWrapper from '../components/PageWrapper'
import FadeIn from '../components/FadeIn'
import { CaseStudyCard, ComingSoonCard } from '../components/ProjectCard'
import { uxProjects } from '../data/projects'

const PRINCIPLES = [
  {
    label: 'ADAPT FIRST',
    desc: "Every client, team, and project brings its own constraints and culture. I shape my approach around what's actually needed — not what a framework says should happen next.",
  },
  {
    label: 'MOVE WITH INTENT',
    desc: "Hesitation is a design problem too. I'd rather make a clear, informed move and course-correct than stall waiting for conditions that may never arrive.",
  },
  {
    label: 'DROP THE CEREMONY',
    desc: 'Process is a tool, not the point. I use what serves the work and drop what doesn\'t — staying focused on the outcome instead of the methodology.',
  },
]

export default function UXDev() {
  useEffect(() => { document.title = 'User Experience Design — Portfolio' }, [])
  return (
    <PageWrapper>
      <div className="space-y-8">

        <FadeIn step={0} as="section" className="space-y-3">
          <p className="section-title">DISCIPLINE_01 · USER EXPERIENCE DESIGN</p>
          <div className="accent-line" />
          <h1 className="text-3xl md:text-4xl font-medium" style={{ color: 'var(--text-primary)' }}>
            User Experience Design
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            From early-stage research and journey mapping to high-fidelity visual design — where insights
            become interfaces. I work across the full design spectrum, from usability testing and systems
            thinking to pixel-perfect web experiences.
          </p>
        </FadeIn>

        <FadeIn step={2} className="flex items-center gap-3">
          <div className="flex-1 accent-line" />
          <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>APPROACH</span>
          <div className="flex-1 accent-line" />
        </FadeIn>

        <FadeIn step={3} as="section" className="grid sm:grid-cols-3 gap-3">
          {PRINCIPLES.map(({ label, desc }, i) => (
            <div
              key={label}
              className="bp-card p-4 fade-stagger"
              style={{ animationDelay: `${0.21 + i * 0.07}s` }}
            >
              <p className="bp-label mb-2">{label}</p>
              <p className="font-mono text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{desc}</p>
            </div>
          ))}
        </FadeIn>

        <FadeIn step={4}>
          <div className="bp-card p-4 flex flex-col sm:flex-row items-start gap-4">
            <span
              className="flex-shrink-0 font-display leading-none select-none"
              style={{ fontSize: '3rem', color: 'var(--accent)', opacity: 0.2, lineHeight: 1 }}
              aria-hidden="true"
            >
              水
            </span>
            <div>
              <p className="bp-label mb-2">SUI · WATER</p>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                This isn't a professional methodology — it's how I move through life. Musashi's water
                principle teaches the cultivation of a fluid, adaptive mindset: shape yourself to the
                situation, fill whatever container you're poured into, and stay calm doing it. That
                philosophy — alongside Stoicism — is the thread running through everything above.
              </p>
            </div>
          </div>
        </FadeIn>

        <FadeIn step={5} className="flex items-center gap-3">
          <div className="flex-1 accent-line" />
          <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>CASE STUDIES</span>
          <div className="flex-1 accent-line" />
        </FadeIn>

        <FadeIn step={6} className="grid md:grid-cols-2 gap-5">
          {uxProjects.map((p, i) => (
            p.comingSoon
              ? <ComingSoonCard key={p.slug} index={i} />
              : <CaseStudyCard  key={p.slug} project={p} index={i} />
          ))}
        </FadeIn>

        <FadeIn step={7} className="flex items-center gap-3">
          <div className="flex-1 accent-line" />
          <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>DEV STACK</span>
          <div className="flex-1 accent-line" />
        </FadeIn>

        <FadeIn step={8}>
          <div className="bp-card corner-mark p-5">
            <p className="bp-label mb-1">TECHNICAL / STACK</p>
            <h3 className="text-base font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Tools I Build With</h3>
            <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--text-secondary)' }}>
              I'm not a full-stack engineer, but I'm fluent enough in code to prototype complex interactions,
              contribute to production React codebases, and work directly with component libraries.
            </p>
            <div className="flex flex-wrap gap-2">
              {['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Storybook', 'Jest', 'Figma Tokens', 'GitHub', 'Zod'].map(t => (
                <span key={t} className="bp-tag">{t}</span>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn step={9}>
          <p className="font-mono text-xs text-center pb-6" style={{ color: 'var(--text-muted)' }}>
            // END · UX_WEB_DESIGN MODULE · READY TO COLLABORATE?
          </p>
        </FadeIn>

      </div>
    </PageWrapper>
  )
}

