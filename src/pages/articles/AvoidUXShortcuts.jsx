import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import PageWrapper from '../../components/PageWrapper'
import ScrollProgressBar from '../../components/ScrollProgressBar'
import FadeIn from '../../components/FadeIn'

export default function AvoidUXShortcuts() {
  useEffect(() => { document.title = 'Avoid the Hidden Costs of Taking Shortcuts in Software Design — Portfolio' }, [])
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
          <p className="section-title">PRACTICES · 7 MIN READ</p>
          <div className="accent-line" />
          <h1 className="text-3xl md:text-4xl font-medium leading-tight" style={{ color: 'var(--text-primary)' }}>
            Avoid the Hidden Costs of Taking Shortcuts in Software Design
          </h1>
          <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>Published January 30, 2024</p>
          <div className="flex flex-wrap gap-2">
            {['UX', 'Strategy', 'Research', 'Process'].map(t => <span key={t} className="bp-tag">{t}</span>)}
          </div>
        </FadeIn>

        <FadeIn step={2}>
          <div className="relative w-full rounded overflow-hidden" style={{ border: '1px solid var(--border-color)' }}>
            <img
              src="https://sep.com/wp-content/uploads/2024/01/hidden_cost.jpg"
              alt="Hidden cost of shortcuts in software design"
              className="w-full block"
              loading="lazy"
            />
            <div className="absolute inset-0" style={{ backgroundColor: 'rgba(17,18,17,0.45)' }} />
          </div>
        </FadeIn>

        <FadeIn step={3} as="article" className="space-y-6 max-w-2xl mx-auto">

          <ArticleP>In today's risk-averse economy, businesses often adopt conservative spending strategies to mitigate risk. This cautious mindset prompts questions about what expenses can be trimmed, delayed, or replaced with more economical alternatives. We have all experienced meetings where questions such as, "Is it a necessity?", "Could we postpone it to a later date?" and "Is there a more cost-effective alternative?" are asked.</ArticleP>
          <ArticleP>While most of the time these are sensible questions to pose when planning for the future, doing so can inadvertently lead to delayed, prolonged, or even increased costs. UX Theater, a term coined by Tanya Snook, exemplifies this risk. It refers to a deceptive approach to design which prioritizes surface-level design, over-focuses on core user experience issues, and relies on assumption-based design rather than real human feedback.</ArticleP>

          <ArticleH2>Shortcuts in Practice</ArticleH2>
          <ArticleP>Here's an example I witnessed first-hand. I was helping a customer build out a new feature they wanted to add to their existing website. When I asked what kind of preliminary research they had done for this new feature, or if we needed to build a research strategy, I was quickly dismissed and told we didn't have the time or budget to conduct the research. The deadline was the most important factor.</ArticleP>
          <ArticleP>I sat there second-guessing myself, thinking: "How do we know if people want this new feature?" We didn't know, and we were moving forward on assumptions. Fast forward a few months to the launch, and the new feature fell flat — end-users did not use it. Moving forward without real end-user feedback ended up being a waste of time, talent, and cost. Even though the feature was delivered on time, it added no value to end-users and led to a drop in usage of the product.</ArticleP>

          <ArticleH2>Considering the Consequences</ArticleH2>
          <ArticleP>I still cringe when I think back to the above project. Below are a few of the many consequences that can result from a team or business shortcutting UX efforts:</ArticleP>

          <div className="bp-card p-4 space-y-1.5">
            {[
              'Disengaged customers',
              'Tarnished competitive edge',
              'Loss of customer loyalty',
              'Increased cost of digital marketing',
              'Increased customer acquisition costs',
              'Harm to brand reputation',
              'Poor press and reviews',
              'Wasted budget and time',
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="font-mono text-xs flex-shrink-0 mt-0.5" style={{ color: 'var(--accent)', opacity: 0.6 }}>—</span>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{item}</p>
              </div>
            ))}
          </div>

          <ArticleP>How are you ensuring alignment with your target markets? Finding the answer to this kind of strategic question will reduce the risk of making poor investments and avoid leaving end-users with sub-par experiences. By implementing proper UX practices that uncover key information early on with generative research efforts — like user interviews — businesses can actively work towards an ideal balance without introducing unnecessary risk.</ArticleP>
          <ArticleP>The word "Research" can feel heavy and time-consuming. But research can be done in small increments throughout a product's development. It serves to check in on how goals are aligning as we build. With it, you are far more equipped to clear and secure a path to a successful future. Instead of moving forward based on assumptions, your team moves forward with valuable and informative data.</ArticleP>

          <ArticleH2>Listening to the User</ArticleH2>
          <ArticleP>On a recent project, our team experienced a case where early user research significantly boosted business value. While collaborating with a customer on a web application for internal staff and customers, the initial belief was that it should be designed for desktops only. However, after user interviews, it became evident that this assumption was incorrect.</ArticleP>
          <ArticleP>Through interviews, we discovered that both user groups planned to use the application on smartphones, tablets, and desktops. Internal staff emphasized the need for tablet and mobile optimization for on-the-go usage, while most of their customers preferred using the application on shared desktops. As a result of the early-stage research, not only did we save time and money, but the application was optimized for the hardware it would actually be used on. By the end of the project, the customer was already looking to scale the application to be used internationally.</ArticleP>

          <ArticleH2>Don't Let Your Organization Fall Into the UX Theater Trap</ArticleH2>
          <ArticleP>Some businesses will push to skip over initial testing and research. One way I like to challenge this tendency is to invite those who are hesitant to join me in the testing sessions so they can witness feedback firsthand. When they see the user succeed or fail tasks during a session, it becomes abundantly clear to them why testing early on is critical to a product's success. One of my favorite parts of this job is seeing a customer's live reaction to how users interact with early designs.</ArticleP>
          <ArticleP>When businesses have full exposure to the process, they can speak to its value better than just skimming through a findings report. Those who are brought along can be internal champions of doing UX the right way. Having a key stakeholder vouch for early-stage UX activities makes the discussion around the importance of UX on a project much easier, especially compared to the argument being solely on the designer's shoulders.</ArticleP>

          <ArticleH2>Be Proactive, Be Curious</ArticleH2>
          <ArticleP>As a business owner, there will be instances when eliminating design initiatives feels like the only viable option. Challenge yourself to resist this reflex, and instead encourage your team to actively participate in generative research. This research will provide a more informed product that gives greater value to your business. Remember, validating assumptions and misunderstandings early on will save you and your team a lot of time, effort, and money.</ArticleP>
          <ArticleP>I'd like to encourage you to actively practice bringing a curious mind to your next software project. Seek out the design talent that can conduct the research your business and its products require. As designers, a large part of our job is driven by curiosity. Together, with a shared curiosity, we can uncover valuable information through research while avoiding perceived shortcuts and the costly assumptions they introduce.</ArticleP>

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
