import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import PageWrapper from '../../components/PageWrapper'
import ScrollProgressBar from '../../components/ScrollProgressBar'
import FadeIn from '../../components/FadeIn'

// ── ASCII Key Art ─────────────────────────────────────────────────

function box(label) {
  const inner = Math.max(label.length + 2, 5)
  const pad   = inner - label.length
  const lp    = Math.floor(pad / 2)
  const rp    = pad - lp
  return { label, inner, lp, rp }
}

function KeyArt({ combos, note }) {
  return (
    <div className="rounded overflow-hidden" style={{ border: '1px solid var(--border-color)' }}>
      <div
        className="p-5 overflow-x-auto font-mono text-xs"
        style={{ backgroundColor: 'var(--bg-surface)', lineHeight: 1.6 }}
      >
        {combos.map((item, ci) => {
          // String items are platform/section labels
          if (typeof item === 'string') {
            return (
              <div
                key={ci}
                style={{
                  color: 'var(--text-muted)',
                  marginBottom: '0.6rem',
                  marginTop: ci > 0 ? '1rem' : 0,
                  letterSpacing: '0.08em',
                }}
              >
                {item}
              </div>
            )
          }

          const keys = item
          const boxes = keys.map(box)
          const topParts = []
          const midParts = []
          const botParts = []

          boxes.forEach((bx, bi) => {
            if (bi > 0) {
              topParts.push(<span key={`st${bi}`}>{' '.repeat(3)}</span>)
              midParts.push(<span key={`sm${bi}`} style={{ color: 'var(--text-muted)' }}>{' + '}</span>)
              botParts.push(<span key={`sb${bi}`}>{' '.repeat(3)}</span>)
            }
            topParts.push(
              <span key={`t${bi}`} style={{ color: 'var(--accent-bright)' }}>
                {'┌' + '─'.repeat(bx.inner) + '┐'}
              </span>
            )
            midParts.push(
              <span key={`m${bi}`}>
                <span style={{ color: 'var(--accent-bright)' }}>│</span>
                <span style={{ color: 'var(--text-primary)' }}>
                  {' '.repeat(bx.lp) + bx.label + ' '.repeat(bx.rp)}
                </span>
                <span style={{ color: 'var(--accent-bright)' }}>│</span>
              </span>
            )
            botParts.push(
              <span key={`b${bi}`} style={{ color: 'var(--accent-bright)' }}>
                {'└' + '─'.repeat(bx.inner) + '┘'}
              </span>
            )
          })

          // No bottom margin if the next item is a label or this is last
          const next = combos[ci + 1]
          const mb = next === undefined || typeof next === 'string' ? 0 : '1.25rem'

          return (
            <div key={ci} style={{ whiteSpace: 'pre', marginBottom: mb }}>
              <div>{topParts}</div>
              <div>{midParts}</div>
              <div>{botParts}</div>
            </div>
          )
        })}
      </div>
      {note && (
        <div
          className="px-5 py-2 font-mono text-xs"
          style={{
            borderTop: '1px solid var(--border-color)',
            backgroundColor: 'var(--bg-elevated)',
            color: 'var(--text-muted)',
          }}
        >
          {note}
        </div>
      )}
    </div>
  )
}

// ── Numpad Art (shortcut #03 only) ───────────────────────────────

function NumpadArt() {
  // 3×4 numpad: 7 8 9 / 4 5 6 / 1 2 3 / 0 0 . (highlight row 7-9 for the example)
  const rows = [
    ['7', '8', '9'],
    ['4', '5', '6'],
    ['1', '2', '3'],
    [' ', '0', '.'],
  ]
  // Keys that are relevant to the shortcut — highlight them
  const highlighted = new Set(['7', '8', '9', '4', '5', '6', '1', '2', '3', '0'])

  const cellW = 5 // inner width of each key cell
  const border = (left, mid, right, fill) =>
    left + (fill.repeat(cellW) + mid).repeat(2) + fill.repeat(cellW) + right

  const top    = border('┌', '┬', '┐', '─')
  const divider = border('├', '┼', '┤', '─')
  const bottom = border('└', '┴', '┘', '─')

  return (
    <div className="rounded overflow-hidden" style={{ border: '1px solid var(--border-color)' }}>
      <div className="p-5 font-mono text-xs" style={{ backgroundColor: 'var(--bg-surface)', lineHeight: 1.6 }}>
        <div style={{ whiteSpace: 'pre', display: 'inline-block' }}>
          {rows.map((row, ri) => (
            <div key={ri}>
              {/* Top/divider border */}
              <div style={{ color: 'var(--accent-bright)' }}>
                {ri === 0 ? top : divider}
              </div>
              {/* Key labels */}
              <div>
                {row.map((k, ki) => {
                  const pad = Math.floor((cellW - k.length) / 2)
                  const rpad = cellW - k.length - pad
                  const isHot = highlighted.has(k)
                  return (
                    <span key={ki}>
                      <span style={{ color: 'var(--accent-bright)' }}>│</span>
                      <span style={{ color: isHot ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                        {' '.repeat(pad) + k + ' '.repeat(rpad)}
                      </span>
                    </span>
                  )
                })}
                <span style={{ color: 'var(--accent-bright)' }}>│</span>
              </div>
            </div>
          ))}
          {/* Bottom border */}
          <div style={{ color: 'var(--accent-bright)' }}>{bottom}</div>
        </div>
      </div>
      <div
        className="px-5 py-2 font-mono text-xs"
        style={{ borderTop: '1px solid var(--border-color)', backgroundColor: 'var(--bg-elevated)', color: 'var(--text-muted)' }}
      >
        Single digit → X0% (7 = 70%) · Two quick digits → exact % (55 = 55%) · 0 = 100% · 00 = 0%
      </div>
    </div>
  )
}

// ── Scroll / Mouse Art (shortcut #02 only) ───────────────────────

function Kbd({ label }) {
  const bx = box(label)
  return (
    <span style={{ display: 'inline-flex', flexDirection: 'column', lineHeight: 1.6 }}>
      <span style={{ color: 'var(--accent-bright)' }}>{'┌' + '─'.repeat(bx.inner) + '┐'}</span>
      <span>
        <span style={{ color: 'var(--accent-bright)' }}>│</span>
        <span style={{ color: 'var(--text-primary)' }}>{' '.repeat(bx.lp) + bx.label + ' '.repeat(bx.rp)}</span>
        <span style={{ color: 'var(--accent-bright)' }}>│</span>
      </span>
      <span style={{ color: 'var(--accent-bright)' }}>{'└' + '─'.repeat(bx.inner) + '┘'}</span>
    </span>
  )
}

function ScrollArt() {
  const mouseLines = [
    '     │     ',
    '╭────┴────╮',
    '│  ┌───┐  │',
    '│  │ ↕ │  │',
    '│  └───┘  │',
    '│         │',
    '╰─────────╯',
  ]

  function MouseIcon() {
    return (
      <div style={{ whiteSpace: 'pre', lineHeight: 1.6 }}>
        {mouseLines.map((line, i) => (
          <div key={i} style={{ color: 'var(--accent-bright)' }}>{line}</div>
        ))}
      </div>
    )
  }

  const Plus = () => (
    <span style={{ color: 'var(--text-muted)', lineHeight: 1.6, margin: '0 0.4rem' }}>+</span>
  )

  function PlatformBlock({ label, modKey }) {
    return (
      <div>
        <div style={{ color: 'var(--text-muted)', letterSpacing: '0.08em', marginBottom: '0.4rem' }}>{label}</div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Kbd label={modKey} /><Plus /><MouseIcon />
        </div>
      </div>
    )
  }

  return (
    <div className="rounded overflow-hidden" style={{ border: '1px solid var(--border-color)' }}>
      <div className="p-5 font-mono text-xs" style={{ backgroundColor: 'var(--bg-surface)', lineHeight: 1.6 }}>
        <div className="flex flex-col sm:flex-row sm:gap-12 gap-6">
          <PlatformBlock label="MAC" modKey="Opt" />
          <PlatformBlock label="WIN" modKey="Alt" />
        </div>
      </div>
      <div
        className="px-5 py-2 font-mono text-xs"
        style={{ borderTop: '1px solid var(--border-color)', backgroundColor: 'var(--bg-elevated)', color: 'var(--text-muted)' }}
      >
        Hover over any numeric input or the color picker HSV square, then scroll
      </div>
    </div>
  )
}

// ── Page ──────────────────────────────────────────────────────────

export default function FigmaShortcuts() {
  useEffect(() => { document.title = '10 Figma Shortcuts to Improve Your UI Design Proficiencies — Portfolio' }, [])
  return (
    <>
      <ScrollProgressBar />
      <PageWrapper>
      <div className="space-y-8">

        <FadeIn step={0}>
          <Link to="/thoughts" className="inline-flex items-center gap-1.5 font-mono text-xs transition-colors hover:text-[var(--accent)]" style={{ color: 'var(--text-muted)' }}>
            <ArrowLeft size={12} /> Thoughts &amp; Talks
          </Link>
        </FadeIn>

        <FadeIn step={1} as="section" className="space-y-3">
          <p className="section-title">PRACTICES · 9 MIN READ</p>
          <div className="accent-line" />
          <h1 className="text-3xl md:text-4xl font-medium leading-tight" style={{ color: 'var(--text-primary)' }}>
            10 Figma Shortcuts to Improve Your UI Design Proficiencies
          </h1>
          <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>Published May 2, 2023</p>
          <div className="flex flex-wrap gap-2">
            {['Figma', 'UI Design', 'Productivity', 'Tools'].map(t => <span key={t} className="bp-tag">{t}</span>)}
          </div>
        </FadeIn>

        <FadeIn step={2}>
          <div className="relative w-full rounded overflow-hidden" style={{ border: '1px solid var(--border-color)' }}>
            <img
              src="https://sep.com/wp-content/uploads/2023/05/figma_shortcuts.jpg"
              alt="Figma shortcuts"
              className="w-full block"
              loading="lazy"
            />
            <div className="absolute inset-0" style={{ backgroundColor: 'rgba(17,18,17,0.45)' }} />
          </div>
        </FadeIn>

        <FadeIn step={3} as="article" className="space-y-6 max-w-2xl mx-auto">

          <ArticleP>Though most shortcuts in work are ill-advised or perceived as lazy, some have proven otherwise. As Figma has exploded in use amongst many in the design field these last few years, almost all SEP's designers have adopted this tool in their own unique way. Like artists, designers have their own approach to the pieces they create.</ArticleP>
          <ArticleP>Before diving in, I'd like to start by acknowledging that there is no one right way to use this tool. These are simple tricks I felt were worth sharing that you may or may not adopt into your workflow. Small moments of watching other designers use a flurry of commands and keyboard shortcuts inspired me to scrape together a few of the most beloved Figma shortcuts at SEP. Here is what they had to say (in no particular order):</ArticleP>

          <ShortcutBlock
            number="01"
            title="Paste to Replace"
            combos={[
              'MAC',
              ['Cmd', 'Shift', 'R'],
              'WIN',
              ['Ctrl', 'Shift', 'R'],
            ]}
            note="Swaps the selected layer with whatever is on your clipboard"
          >
            Paste to replace cuts the actions down from 3 to 1. This shortcut especially pairs well with designs that utilize Figma's auto layout functionality. Whether you are swapping out an old component for its new replacement, or swapping out two entirely different components, auto layout with this shortcut will ensure that your replacement won't disrupt the existing composition too dramatically.
          </ShortcutBlock>

          <ShortcutBlock
            number="02"
            title="Scroll on Numeric Values and Color Picker"
            art={<ScrollArt />}
          >
            One of our designers said they frequently find themselves scrolling when hovering over the color picker HSV square to change the hue. Taking this a step further, they also mentioned holding the option key on Mac or Alt on Windows and scrolling while hovering over a number input to tweak the value. Utilizing the scroll wheel to sift through subtle changes in numeric values allows for rapid experimentation early on.
          </ShortcutBlock>

          <ShortcutBlock
            number="03"
            title="Number Keys and Changing Opacity"
            art={<NumpadArt />}
          >
            When quickly throwing together a low-fidelity prototype, a commonly shared practice is to work in greyscale. Rather than choosing a bunch of various shades of grey, I quickly copy the same layer and change its opacity with the number keys — pressing 7 sets opacity to 70%, pressing 4 sets it to 40%. This reduces my workflow from manually typing in percentages to simply 1 or 2 keystrokes.
          </ShortcutBlock>

          <ShortcutBlock
            number="04"
            title="Deep Select"
            combos={[['Cmd', 'click']]}
            note="Win: Ctrl + click · Selects a nested layer directly without stepping through parent frames"
          >
            Have you ever had a layer nested into oblivion? Rather than rapid-fire clicking your mouse, hoping you land on the right layer, a more optimal way of selecting that nested layer is through Figma's Deep Select. Use this keyboard shortcut to give your mouse and your index finger a break.
          </ShortcutBlock>

          <ShortcutBlock
            number="05"
            title="Flip Horizontal and Vertical"
            combos={[
              ['Shift', 'H'],
              ['Shift', 'V'],
            ]}
            note="Shift+H: flip horizontal · Shift+V: flip vertical"
          >
            Though I usually default to making final illustrations in Adobe Illustrator, if I am making minor visuals such as icons, I find these two keyboard shortcuts save me a ton of time when working on any kind of symmetrical visual. Rather than right-clicking and trying to remember what option to pick in the pop-up menu, this shortcut takes half the time.
          </ShortcutBlock>

          <ShortcutBlock
            number="06"
            title="Copy and Paste Properties"
            combos={[
              ['Cmd', 'Opt', 'C'],
              ['Cmd', 'Opt', 'V'],
            ]}
            note="Win: Ctrl + Alt + C / Ctrl + Alt + V · Copy fills, effects, and styles from one layer to another"
          >
            There are many times when first putting a design together I find myself wanting two separate components to reflect one another. I use this shortcut to quickly achieve this. For example, if I haven't yet componentized a standard button, I will copy the properties of the latest iteration and paste those properties to all other instances that are now out of date. I would caution against becoming too reliant on this shortcut beyond the early stages of a design.
          </ShortcutBlock>

          <ShortcutBlock
            number="07"
            title="Eyedropper Tool Anywhere"
            combos={[['I']]}
            note="Press I at any time to instantly activate the eyedropper — no need to open the fill panel first"
          >
            If you have yet to set up your color styles in your latest Figma project, this shortcut allows you to quickly access the eyedropper tool with one keystroke — plus, you don't have to worry about memorizing HEX codes or RGB values. This allows for rapid movement and creation within Figma early on while also driving toward a coherent look to your early mockups.
          </ShortcutBlock>

          <ShortcutBlock
            number="08"
            title="Hide UI"
            combos={[['\\']]}
            note="Same on Mac and Win · Also: Cmd + . (Mac) / Ctrl + . (Win)"
          >
            To mitigate distractions when presenting designs within Figma, many designers silence their pop-up notifications but also take it a step further by hiding Figma's UI. This allows the presenter to have full control over what the audience is choosing to look at when sharing their screen.
          </ShortcutBlock>

          <ShortcutBlock
            number="09"
            title="Send to Back & Bring to Front"
            combos={[
              'MAC',
              ['Opt', 'Cmd', '['],
              ['Opt', 'Cmd', ']'],
              'WIN',
              ['Ctrl', 'Shift', '['],
              ['Ctrl', 'Shift', ']'],
            ]}
            note="[ = send to back · ] = bring to front · One step: Cmd+[ / Cmd+] (Mac) or Ctrl+[ / Ctrl+] (Win)"
          >
            Rather than relying on right-clicking and being presented with a menu of 20+ options for your eyes to parse through, use these shortcuts to give your eyes a rest. If you don't need to be so fine-tuned in the way you are organizing layers, use [ and ] by themselves to shift a layer all the way to the back or all the way to the front.
          </ShortcutBlock>

          <ShortcutBlock
            number="10"
            title="Apply Auto Layout"
            combos={[['Shift', 'A']]}
            note="Select the elements first, then apply — adjust spacing and direction in the right sidebar"
          >
            If you are going to use auto layout, here is a little shortcut that will cut down the time it takes to implement this layout feature. You will still need to adjust the layout details within Figma's right sidebar, but this makes it a snappy way to achieve your desired layout without the constant pixel pushing and minor alignment adjustments.
          </ShortcutBlock>

          <ArticleH2>Bonus Shortcuts</ArticleH2>

          <ShortcutBlock
            title="Copy & Paste"
            combos={[
              ['Cmd', 'C'],
              ['Cmd', 'V'],
            ]}
            note="Win: Ctrl + C / Ctrl + V · Drag while holding Opt/Alt to duplicate in place"
          >
            There isn't much to say about this one, but it felt like it had to be in this list. And although these two shortcuts are a great way to pick up speed when designing, there is a way to do it even faster — simply hold the option key on Mac or Alt key on Windows before selecting and dragging the item you want to duplicate. With the amount of iterating we do as designers, this should be default muscle memory.
          </ShortcutBlock>

          <ShortcutBlock
            title="View Shortcuts Panel"
            combos={[['Ctrl', 'Shift', '?']]}
            note="Opens Figma's built-in keyboard shortcut reference — great when you're first learning the tool"
          >
            Early on when I was first picking up Figma, this shortcut was a go-to for me. Though it clutters the screen a bit, it pulls up a handy little guide to remind you of commonly used keyboard shortcuts. Rather than having to look them up every time, I would just keep this shortcut panel up while first getting used to the tool.
          </ShortcutBlock>

          <ArticleH2>Wrapping Up</ArticleH2>
          <ArticleP>There are far more shortcuts beyond the ones mentioned in this list. I would encourage anyone who has read this far to experiment and find shortcuts that best fit the way they work in Figma. Do not feel like you have to memorize all of these shortcuts to be a "good" designer. Yes, it is important to work efficiently, but that should never come at the sacrifice of quality. Everyone is going to work within Figma a little differently. The most important thing you can do when picking up a new tool is to truly spend time with it and be disciplined in learning it. Now go try some of these out for yourself and stay curious!</ArticleP>

        </FadeIn>

        <FadeIn step={4}><div className="accent-line" /></FadeIn>

        <FadeIn step={5} className="pb-8">
          <Link to="/thoughts" className="inline-flex items-center gap-2 px-4 py-2 rounded text-sm font-mono" style={{ color: 'var(--text-muted)', border: '1px solid var(--border-color)' }}>
            <ArrowLeft size={12} /> Back to Thoughts &amp; Talks
          </Link>
        </FadeIn>

      </div>
    </PageWrapper>
    </>
  )
}

// ── Sub-components ────────────────────────────────────────────────

function ShortcutBlock({ number, title, combos, note, art, children }) {
  return (
    <div className="space-y-3">
      <div className="flex items-baseline gap-3">
        {number && (
          <span className="font-mono text-xs flex-shrink-0" style={{ color: 'var(--accent)', opacity: 0.5 }}>{number}</span>
        )}
        <h2 className="font-display text-base font-semibold tracking-widest uppercase" style={{ color: 'var(--accent-bright)' }}>{title}</h2>
      </div>
      {art ?? <KeyArt combos={combos} note={note} />}
      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{children}</p>
    </div>
  )
}

function ArticleH2({ children }) {
  return <h2 className="font-display text-base font-semibold tracking-widest uppercase pt-2" style={{ color: 'var(--accent-bright)' }}>{children}</h2>
}
function ArticleP({ children }) {
  return <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{children}</p>
}
