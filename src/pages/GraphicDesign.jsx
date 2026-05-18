import { useEffect } from 'react'
import { Trees, Gamepad2, PencilLine } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import FadeIn from '../components/FadeIn'
import { ProjectCard } from '../components/ProjectCard'
import { graphicProjects } from '../data/projects'

export default function GraphicDesign() {
  useEffect(() => { document.title = 'Graphic Design & Illustrations — Portfolio' }, [])
  return (
    <PageWrapper>
      <div className="space-y-8">

        <FadeIn step={0} as="section" className="space-y-3">
          <p className="section-title">DISCIPLINE_03 · GRAPHIC DESIGN & ILLUSTRATIONS</p>
          <div className="accent-line" />
          <h1 className="text-3xl md:text-4xl font-medium" style={{ color: 'var(--text-primary)' }}>
            Graphic Design &amp; Illustrations
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Where it all started. Print, brand identity, editorial, and illustration — built on a foundation
            of typography, color theory, and compositional thinking that informs everything I do today.
          </p>
        </FadeIn>

        <FadeIn step={1} as="section" className="grid grid-cols-3 gap-4">
          {[
            { Icon: Trees,      label: 'Finding inspiration in the world around us'         },
            { Icon: Gamepad2,   label: 'Learning how others do it better in other media'    },
            { Icon: PencilLine, label: 'Always doodling the visuals that come to mind'      },
          ].map(({ Icon, label }) => (
            <div key={label} className="bp-card p-4 flex flex-col items-center gap-3 text-center">
              <Icon size={28} style={{ color: 'var(--accent)' }} strokeWidth={1.5} />
              <p className="font-mono text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{label}</p>
            </div>
          ))}
        </FadeIn>

        <FadeIn step={2} className="flex items-center gap-3">
          <div className="flex-1 accent-line" />
          <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>SELECTED WORK</span>
          <div className="flex-1 accent-line" />
        </FadeIn>

        <FadeIn step={3} className="grid md:grid-cols-2 gap-5">
          {graphicProjects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </FadeIn>

        <FadeIn step={4} className="flex items-center gap-3">
          <div className="flex-1 accent-line" />
          <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>TOOLS & PROCESS</span>
          <div className="flex-1 accent-line" />
        </FadeIn>

        <FadeIn step={5}>
          <div className="bp-card corner-mark p-5">
            <p className="bp-label mb-1">PROCESS / METHODOLOGY</p>
            <h3 className="text-base font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>How I Work</h3>
            <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--text-secondary)' }}>
              I follow a research-first approach even in graphic design — understanding the audience,
              competitive landscape, and brand DNA before a single mark is made.
            </p>
            <div className="flex flex-wrap gap-2">
              {['Adobe Illustrator', 'Adobe InDesign', 'Adobe Photoshop', 'Procreate', 'Figma', 'Sketch'].map(t => (
                <span key={t} className="bp-tag">{t}</span>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn step={6}>
          <p className="font-mono text-xs text-center pb-6" style={{ color: 'var(--text-muted)' }}>
            // END · GRAPHIC_DESIGN MODULE · FIN.
          </p>
        </FadeIn>

      </div>
    </PageWrapper>
  )
}

