import { useEffect } from 'react'
import { Code2, Eye, Moon } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import FadeIn from '../components/FadeIn'
import { ProjectCard } from '../components/ProjectCard'
import { webProjects } from '../data/projects'

export default function WebDesign() {
  useEffect(() => { document.title = 'Web Development — Portfolio' }, [])
  return (
    <PageWrapper>
      <div className="space-y-8">

        <FadeIn step={0} as="section" className="space-y-3">
          <p className="section-title">DISCIPLINE_02 · WEB DEVELOPMENT</p>
          <div className="accent-line" />
          <h1 className="text-3xl md:text-4xl font-medium" style={{ color: 'var(--text-primary)' }}>Web Development</h1>
          <p className="max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            The projects below span contracted work, personal projects, and full-time employment. Each one is a reflection of both development and design working together. Across a wide range of languages, frameworks, and tools, the goal has always been the same: show up as a flexible professional who can build it and make it look good. A few things that tend to carry through the work:
          </p>
        </FadeIn>

        <FadeIn step={1} as="section">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: Code2, label: 'Regularly picking up the next tool before the last one is mastered' },
              { icon: Eye,   label: 'Details matter. Getting them right is part of the job, not an afterthought' },
              { icon: Moon,  label: 'Some of the best work has happened after hours, by choice' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="bp-card p-4 text-center flex flex-col items-center gap-2">
                <Icon size={28} strokeWidth={1.5} style={{ color: 'var(--accent)', opacity: 0.8 }} />
                <p className="font-mono text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{label}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn step={2} className="flex items-center gap-3">
          <div className="flex-1 accent-line" />
          <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>SELECTED PROJECTS</span>
          <div className="flex-1 accent-line" />
        </FadeIn>

        <FadeIn step={3} className="grid md:grid-cols-2 gap-5">
          {webProjects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </FadeIn>

        <FadeIn step={4} className="flex items-center gap-3">
          <div className="flex-1 accent-line" />
          <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>CAPABILITIES</span>
          <div className="flex-1 accent-line" />
        </FadeIn>

        <FadeIn step={5} as="section" className="grid sm:grid-cols-3 gap-4">
          {[
            { label: 'LANGUAGES',  items: ['HTML / CSS', 'JavaScript', 'TypeScript', 'PHP', 'React'] },
            { label: 'PRACTICES',  items: ['Responsive Design', 'WCAG AA', 'Performance', 'Figma → Code', 'Component Systems'] },
            { label: 'PLATFORMS',  items: ['Webflow', 'Shopify', 'WordPress', 'Vite / NextJS', 'Storybook'] },
          ].map(({ label, items }) => (
            <div key={label} className="bp-card corner-mark p-4">
              <p className="bp-label mb-2">{label}</p>
              <ul className="space-y-1">
                {items.map(s => (
                  <li key={s} className="flex items-center gap-2 font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                    <span style={{ color: 'var(--accent)', fontSize: '0.5rem' }}>◆</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </FadeIn>

        <FadeIn step={6}>
          <p className="font-mono text-xs text-center pb-6" style={{ color: 'var(--text-muted)' }}>
            // END · WEB_DEV MODULE · NEXT: GRAPHIC DESIGN →
          </p>
        </FadeIn>

      </div>
    </PageWrapper>
  )
}

