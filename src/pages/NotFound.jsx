import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import FadeIn from '../components/FadeIn'

export default function NotFound() {
  useEffect(() => { document.title = '404 Not Found — Portfolio' }, [])
  return (
    <PageWrapper>
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6 text-center">

        <FadeIn step={0}>
          <p className="section-title">ERROR_404 · NOT FOUND</p>
        </FadeIn>

        <FadeIn step={1}>
          <p
            className="font-display text-8xl font-medium leading-none"
            style={{ color: 'var(--accent)', opacity: 0.2 }}
          >
            404
          </p>
        </FadeIn>

        <FadeIn step={2} className="space-y-2">
          <h1 className="text-2xl font-medium" style={{ color: 'var(--text-primary)' }}>
            Page not found
          </h1>
          <p className="text-sm max-w-sm" style={{ color: 'var(--text-secondary)' }}>
            The route you're looking for doesn't exist or the project slug is invalid.
          </p>
        </FadeIn>

        <FadeIn step={3}>
          <div className="accent-line w-24 mx-auto" />
        </FadeIn>

        <FadeIn step={4}>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded text-sm font-medium"
            style={{
              border: '1px solid var(--border-bright)',
              color: 'var(--accent)',
              transition: 'border-color 0.2s, background-color 0.2s',
            }}
          >
            <ArrowLeft size={14} />
            Back to home
          </Link>
        </FadeIn>

        <FadeIn step={5}>
          <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
            // NULL REFERENCE · CHECK YOUR URL
          </p>
        </FadeIn>

      </div>
    </PageWrapper>
  )
}
