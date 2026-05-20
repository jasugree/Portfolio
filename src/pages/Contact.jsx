import { useState, useEffect } from 'react'
import { Send, Code2, Link, FileText, Mail } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import FadeIn from '../components/FadeIn'

const LINKS = [
  { icon: Link,     label: 'LinkedIn',    href: 'https://www.linkedin.com/in/jacob-s-greene/', meta: '/in/jacob-s-greene',  newTab: true  },
  { icon: Code2,    label: 'GitHub',      href: 'https://github.com/jasugree',                meta: '@jasugree',           newTab: true  },
  { icon: FileText, label: 'Résumé / CV', href: '/resume.pdf',                        meta: 'PDF · Updated 2025',    newTab: true  },
  { icon: Mail,     label: 'Email',       href: 'mailto:jsgreene208@gmail.com',       meta: 'jsgreene208@gmail.com', newTab: false },
]

const inputStyle = {
  backgroundColor: 'var(--bg-surface)',
  border: '1px solid var(--border-color)',
  color: 'var(--text-primary)',
  caretColor: 'var(--accent)',
}
const inputClass = 'w-full px-3 py-2.5 rounded text-sm font-mono outline-none'
const errorStyle = { color: 'var(--accent)', fontSize: '0.7rem', fontFamily: 'SUSE Mono, monospace', marginTop: 2 }

function FieldError({ id, message, show }) {
  if (!show) return null
  return <p id={id} role="alert" style={errorStyle}>↑ {message}</p>
}

export default function Contact() {
  useEffect(() => { document.title = 'Contact — Portfolio' }, [])

  const [form, setForm]       = useState({ name: '', email: '', subject: '', message: '' })
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  const handleBlur   = e => setTouched(t => ({ ...t, [e.target.name]: true }))

  const errors = {
    name:    !form.name.trim()                              ? 'Name is required'              : '',
    email:   !form.email.trim()                             ? 'Email is required'
           : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? 'Enter a valid email address'  : '',
    subject: !form.subject.trim()                           ? 'Subject is required'            : '',
    message: !form.message.trim()                           ? 'Message is required'            : '',
  }
  const isValid = Object.values(errors).every(e => !e)

  const handleSubmit = e => {
    e.preventDefault()
    setTouched({ name: true, email: true, subject: true, message: true })
    if (isValid) setSubmitted(true)
  }

  const fieldProps = (name, opts = {}) => ({
    name,
    id: name,
    value: form[name],
    onChange: handleChange,
    onBlur: handleBlur,
    'aria-required': 'true',
    'aria-invalid': touched[name] && !!errors[name] ? 'true' : undefined,
    'aria-describedby': touched[name] && errors[name] ? `${name}-error` : undefined,
    className: inputClass,
    style: {
      ...inputStyle,
      borderColor: touched[name] && errors[name] ? 'var(--accent)' : undefined,
    },
    ...opts,
  })

  return (
    <PageWrapper>
      <div className="space-y-8">

        <FadeIn step={0} as="section" aria-label="Contact introduction" className="space-y-3">
          <p className="section-title">MODULE_04 · CONTACT</p>
          <div className="accent-line" />
          <h1 className="text-3xl md:text-4xl font-medium" style={{ color: 'var(--text-primary)' }}>Let's Talk</h1>
          <p className="max-w-xl text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Happily employed, but always open to collaborations, freelance projects, and conversations about design,
            craft, and code. Drop a message and I'll get back to you within a couple of days.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-8">

          {/* ── Form ── */}
          <FadeIn step={1} as="section" aria-label="Contact form">
            <p className="section-title mb-4">SEND A MESSAGE</p>
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-3" noValidate>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="name" className="bp-label block mb-1">NAME</label>
                    <input
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      {...fieldProps('name')}
                    />
                    <FieldError id="name-error" message={errors.name} show={touched.name && !!errors.name} />
                  </div>
                  <div>
                    <label htmlFor="email" className="bp-label block mb-1">EMAIL</label>
                    <input
                      type="email"
                      autoComplete="email"
                      placeholder="you@domain.com"
                      {...fieldProps('email')}
                    />
                    <FieldError id="email-error" message={errors.email} show={touched.email && !!errors.email} />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="bp-label block mb-1">SUBJECT</label>
                  <input
                    type="text"
                    autoComplete="off"
                    placeholder="What's this about?"
                    {...fieldProps('subject')}
                  />
                  <FieldError id="subject-error" message={errors.subject} show={touched.subject && !!errors.subject} />
                </div>
                <div>
                  <label htmlFor="message" className="bp-label block mb-1">MESSAGE</label>
                  <textarea
                    rows={5}
                    placeholder="Tell me about your project..."
                    style={{ ...inputStyle, borderColor: touched.message && errors.message ? 'var(--accent)' : undefined, resize: 'vertical' }}
                    {...fieldProps('message', { className: inputClass })}
                  />
                  <FieldError id="message-error" message={errors.message} show={touched.message && !!errors.message} />
                </div>
                <button
                  type="submit"
                  className="flex items-center gap-2 px-5 py-2.5 rounded text-sm font-normal animate-glow"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--bg-primary)', transition: 'opacity 0.2s' }}
                >
                  <Send size={14} aria-hidden="true" /> Send Message
                </button>
                <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                  // Demo only — wire to Formspree or Netlify Forms before launch
                </p>
              </form>
            ) : (
              <div className="bp-card p-6 text-center" style={{ animation: 'fadeInUp 0.4s ease-out both' }} role="status" aria-live="polite">
                <p className="font-mono text-2xl font-bold mb-2" style={{ color: 'var(--accent)', textShadow: '0 0 16px var(--glow)' }}>
                  TRANSMITTED
                </p>
                <p className="text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>
                  Thanks for reaching out — I'll be in touch soon.
                </p>
                <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                  // This form is a demo. Connect a backend before going live.
                </p>
              </div>
            )}
          </FadeIn>

          {/* ── Links ── */}
          <FadeIn step={2} as="section" aria-label="Contact links" className="space-y-4">
            <p className="section-title">FIND ME ELSEWHERE</p>
            <div className="space-y-2">
              {LINKS.map(({ icon: Icon, label, href, meta, newTab }) => (
                <a
                  key={label}
                  href={href}
                  {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="bp-card flex items-center gap-4 p-4 group"
                  aria-label={newTab ? `${label} — opens in new tab` : label}
                >
                  <div
                    className="flex-shrink-0 w-9 h-9 rounded flex items-center justify-center"
                    style={{ backgroundColor: 'var(--accent-dim)', border: '1px solid var(--border-color)' }}
                  >
                    <Icon size={16} style={{ color: 'var(--accent)' }} aria-hidden="true" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{label}</p>
                    <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>{meta}</p>
                  </div>
                  {newTab && <span className="sr-only">(opens in new tab)</span>}
                </a>
              ))}
            </div>

            <div className="bp-card p-4 flex items-center gap-3">
              <div
                aria-hidden="true"
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: '#22c55e', boxShadow: '0 0 8px #22c55e', animation: 'glowPulse 2s ease-in-out infinite' }}
              />
              <div>
                <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Happily Employed</p>
                <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>Open to Freelance · Collaboration · Advisory</p>
              </div>
            </div>
          </FadeIn>
        </div>

        <FadeIn step={3} className="flex items-center gap-3">
          <div className="flex-1 accent-line" />
          <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>EOF · PORTFOLIO_V2025</span>
          <div className="flex-1 accent-line" />
        </FadeIn>

        <FadeIn step={4}>
          <p className="font-mono text-xs text-center pb-6" style={{ color: 'var(--text-muted)' }}>
            // Designed & built with React · Vite · Tailwind · CSS transitions
          </p>
        </FadeIn>

      </div>
    </PageWrapper>
  )
}
