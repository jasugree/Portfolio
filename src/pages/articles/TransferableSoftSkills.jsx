import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import PageWrapper from '../../components/PageWrapper'
import ScrollProgressBar from '../../components/ScrollProgressBar'
import FadeIn from '../../components/FadeIn'

export default function TransferableSoftSkills() {
  useEffect(() => { document.title = 'Transferable & Soft Skills — Portfolio' }, [])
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
          <p className="section-title">CULTURE · 10 MIN READ</p>
          <div className="accent-line" />
          <h1 className="text-3xl md:text-4xl font-medium leading-tight" style={{ color: 'var(--text-primary)' }}>
            Transferable &amp; Soft Skills: The Unjustly Unsung Heroes of Software Development
          </h1>
          <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>Published March 27, 2023</p>
          <div className="flex flex-wrap gap-2">
            {['Career', 'Soft Skills', 'Communication', 'Professional Development'].map(t => <span key={t} className="bp-tag">{t}</span>)}
          </div>
        </FadeIn>

        <FadeIn step={2}>
          <div className="relative w-full rounded overflow-hidden" style={{ border: '1px solid var(--border-color)' }}>
            <img
              src="https://sep.com/wp-content/uploads/2023/03/Career_shift.jpg"
              alt="Career shift illustration"
              className="w-full block"
              loading="lazy"
            />
            <div className="absolute inset-0" style={{ backgroundColor: 'rgba(17,18,17,0.45)' }} />
          </div>
        </FadeIn>

        <FadeIn step={3} as="article" className="space-y-6 max-w-2xl mx-auto">

          <ArticleP>"If you don't figure out what you want to do for a career, you will fall behind in life." I can remember hearing this loaded statement as early as 8th grade. Which, looking back on it, is about the equivalent of attempting to teach a dog new tricks as a squirrel scampers about in its periphery.</ArticleP>
          <ArticleP>In 8th grade, the farthest thing in the future I worried about was what video game I would play the next weekend. As a 13-year-old, how was I supposed to know what I wanted to do for the rest of my life? If you're like me, you might have some idea of what you want to do for a living, but your career is going to shift and morph from its origins — and guess what, that's okay.</ArticleP>
          <ArticleP>Rather than weigh me down with the gravity of such an impactful life choice, my parents did not care what I chose to do so long as I applied myself. They taught me to always push forward. And when I fell short — which I did and still do a lot — they instilled a level of determination and curiosity that has led me to continuously learn from my mistakes. I'd argue that because they fostered this adaptive and persistent mentality, I've been able to curate a shifting career path that has allowed me to remain as curious as ever.</ArticleP>

          <ArticleH2>These Transferable Skills Gave Me a Leg-Up In Software Development Spaces</ArticleH2>

          <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>The Optimistic Outlook</h3>
          <ArticleP>Outside of my own career shift into software, I regularly hear of colleagues and connections jumping from one discipline to the next. Whether it is a musician joining a coding boot camp to become a full-stack engineer, a freelance artist self-taught to become a full-time motion graphics designer, or an elementary school teacher pivoting to become a top-performing account executive for a tech firm, not much seems off limits. Even if you tell yourself your current career has no similarities to a career in software, I'd probably be able to identify a few shared skill sets.</ArticleP>

          <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Staying Grounded</h3>
          <ArticleP>I am not saying "Anything is possible if you just believe…" It takes a whole lot more than some belief. A career isn't going to fall into your lap because you have an official piece of paper or because you're naturally gifted. A career will present itself once you've put forth the effort and proven you've got what it takes.</ArticleP>

          <div className="bp-card p-4 my-2">
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>
              "A body remains at rest, or in motion at a constant speed in a straight line, unless acted upon by a force."
            </p>
            <p className="font-mono text-xs mt-2" style={{ color: 'var(--text-muted)' }}>— Isaac Newton</p>
          </div>

          <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>When Assessing Your Transferable Skills for a Fit in Software</h3>
          <ArticleP>Let's say you are looking to become a software engineer or a product designer — what would be the first steps? Before any of the tools and technology come into play, one must start with a strong foundation of <strong style={{ color: 'var(--accent-bright)' }}>emotional intelligence</strong> and <strong style={{ color: 'var(--accent-bright)' }}>effective communication</strong>. Software development is a highly collaborative industry and without these two interwoven skills, the other skills that stack on top will be lackluster at best.</ArticleP>
          <ArticleP>The collaboration comes in all shapes and styles. In software development, you regularly find yourself in daily collaboration with teammates and clients via email, in-person, phone, and video. These interactions can range from a 30-second check-in to a full 8-hour day of problem-solving and workshopping with others.</ArticleP>
          <ArticleP>Even if you are a brilliant full-stack engineer building an application with every bell and whistle all on your own, what's the value if you are unable to clearly communicate to others what it is you're building? How are others supposed to help you iterate and grow the product if you can't bring them along? Technical skills cannot thrive without interpersonal skills.</ArticleP>

          <ArticleH2>When It Comes to Honing Your Soft Skills, Keep On Keeping On</ArticleH2>
          <ArticleP>There is one caveat with emotional intelligence and effective communication. There is no "completion" or certification that justifies you are an expert at it. It is something we will all have to continue sharpening as we progress in our careers. If you are able to recognize the importance of both and continue to work at them, making the career shift into software development will be much more attainable.</ArticleP>
          <ArticleP>Be sure you are looking into the other necessary technical skills as well — those are still necessary. Career shifts are not easy, but there are skills you can lean into and hone that others don't always recognize to give yourself an edge. Both aspects need attention and practice. As with just about anything in life, it is a balance.</ArticleP>

          <ArticleH2>Food For Thought</ArticleH2>
          <ArticleP>To keep my emotional intelligence top of mind, I have found reading is a great way to keep myself in check. Below are three books that have recently helped me wrap my head around emotional intelligence and how I might be able to improve my own awareness:</ArticleP>

          <div className="space-y-2">
            {[
              { title: 'Dare to Lead', author: 'Brené Brown', desc: 'Brave work, tough conversations, whole hearts.' },
              { title: 'Articulating Design Decisions', author: 'Tom Greever', desc: 'Communicate with stakeholders, keep your sanity, and deliver the best user experience.' },
              { title: 'Getting Naked', author: 'Patrick Lencioni', desc: 'A business fable about shedding the three fears that sabotage client loyalty.' },
            ].map(({ title, author, desc }) => (
              <div key={title} className="bp-card p-3 flex gap-3">
                <div>
                  <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{title}</p>
                  <p className="font-mono text-xs" style={{ color: 'var(--accent)', opacity: 0.8 }}>{author}</p>
                  <p className="font-mono text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>

          <ArticleP>These are by no means a substitute or all it takes to improve communication or emotional intelligence — rather, they serve as an entry point for anyone interested in sharpening their transferable skills. With this information and resources in mind, I hope this has offered some insight in your pursuit of a career shift. Best of luck!</ArticleP>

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

function ArticleH2({ children }) {
  return <h2 className="font-display text-base font-semibold tracking-widest uppercase pt-2" style={{ color: 'var(--accent-bright)' }}>{children}</h2>
}
function ArticleP({ children }) {
  return <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{children}</p>
}
