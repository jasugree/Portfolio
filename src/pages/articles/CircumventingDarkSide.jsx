import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import PageWrapper from '../../components/PageWrapper'
import ScrollProgressBar from '../../components/ScrollProgressBar'
import FadeIn from '../../components/FadeIn'

export default function CircumventingDarkSide() {
  useEffect(() => { document.title = 'Circumventing The Dark Side of Design — Portfolio' }, [])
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
          <p className="section-title">PRACTICES · 10 MIN READ</p>
          <div className="accent-line" />
          <h1 className="text-3xl md:text-4xl font-medium leading-tight" style={{ color: 'var(--text-primary)' }}>
            Circumventing The Dark Side of Design
          </h1>
          <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>Published May 17, 2022</p>
          <div className="flex flex-wrap gap-2">
            {['Ethics', 'UX', 'Dark Patterns', 'UI'].map(t => <span key={t} className="bp-tag">{t}</span>)}
          </div>
        </FadeIn>

        <FadeIn step={2}>
          <div className="relative w-full rounded overflow-hidden" style={{ border: '1px solid var(--border-color)' }}>
            <img
              src="https://sep.com/wp-content/uploads/2022/05/Dark_Patterns_Header_Image.jpg"
              alt="Dark side of design header"
              className="w-full block"
              loading="lazy"
            />
            <div className="absolute inset-0" style={{ backgroundColor: 'rgba(17,18,17,0.45)' }} />
          </div>
        </FadeIn>

        <FadeIn step={3} as="article" className="space-y-6 max-w-2xl mx-auto">

          <ArticleH2>A Tale Old As Time</ArticleH2>
          <ArticleP>Humans have had the tendency to be deceptive to one another for longer than any existing historical document can recall. One of the most infamous examples of this act being used as a literary device is the myth of the Trojan Horse in Homer's <em>Odyssey</em>. This victory trophy, given to the Trojans by the Greeks, was a deceitful ploy filled with Greek warriors who would lead the Greeks in the final battle that destroyed the city of Troy and in turn, ended the Trojan War. Although this is a story from centuries ago, this kind of deceitful tactic is what modern user experience designers would call a dark pattern.</ArticleP>

          <ArticleH2>History Repeating Itself</ArticleH2>
          <ArticleP>Pretty dramatic stuff, right? Well, these same themes found in literature are seen in many of today's designs. A more modern and relatable example of a dark pattern would be an online purchase. Have you ever bought something online only to then be signed up to receive a litany of marketing emails you unknowingly signed up for? What you and I probably both missed as we checked out our cart was the small pre-checked box in the bottom corner of the screen — barely visible and poorly worded — that then authorized the seller to bombard us with emails. This is a modern-day dark pattern.</ArticleP>
          <ArticleP>A dark pattern is defined as "tricks used in websites and apps that make you do things that you didn't mean to, like buying or signing up for something." The term was first established by Harry Brignull in 2010 and still remains a very relevant term in today's digital landscape. Many dark patterns involve a manipulative use of Nielsen Norman Group's 10 Usability Heuristics.</ArticleP>

          <ArticleH2>Three for One</ArticleH2>
          <ArticleP>The screens below are an unfortunately ubiquitous experience with just about any "free" trial you find online. In fact, a common offender breaks two specific dark patterns at once. You will find many common dark patterns are used in tandem with one another, oftentimes creating quite an unpleasant user experience.</ArticleP>
          <ArticleP>The phrasing of many free trial sign-ups makes them a pretty obvious <strong style={{ color: 'var(--accent-bright)' }}>Bait and Switch</strong> — defined as "You set out to do one thing, but a different, undesirable thing happens instead." On initial understanding, the user is under the impression that what they are signing up for is free. But the problem is there is no true way to get that one free month. Here is where the second dark pattern comes into play: <strong style={{ color: 'var(--accent-bright)' }}>Forced Continuity</strong> — "When your free trial with a service comes to an end and your credit card silently starts getting charged without any warning."</ArticleP>
          <ArticleP>That last sentence alludes to a third tactic known as a <strong style={{ color: 'var(--accent-bright)' }}>Roach Motel</strong>, which is intentionally designed to make it far more difficult to exit than it is to enter. Like many subscription-based services, it can take 6+ interactions and a customer service call to cancel what took 2 interactions to sign up for.</ArticleP>

          <ArticleH2>Now What?</ArticleH2>
          <ArticleP>Steppingstones are being put in place by the European Union and their establishment of the General Data Protection Regulation (GDPR) as well as The State of California and its creation of The California Consumer Privacy Act of 2018 (CCPA). Both of these regulations are forward progress and help protect users' privacy, but they are limited to specific geographies. Additionally, many are skeptical of how well these kinds of regulations are enforced and if they are causing any change.</ArticleP>

          <ArticleH2>For The User</ArticleH2>
          <ArticleP>As users of modern technology — which is all of us — we need to stay informed and have a keen eye for these suspicious practices. When we stumble upon one, there are two primary courses of action. First and foremost, take our business elsewhere. If users in droves abandon technology that preys on them, that technology will have no other choice than to change its ways. The other, louder tactic is to spread the word about a dark pattern publicly — calling attention to the matter in a civil manner applies great pressure on businesses to address the issue.</ArticleP>

          <ArticleH2>For The Business</ArticleH2>
          <ArticleP>Most, if not all, businesses strive to find sustainable practices that enable long and steady financial growth. And though dark patterns clearly have quick, beneficial results, the longer-term consequences can be detrimental to a business's longevity and can even permanently damage its integrity with its client base. Take the alternate path and take the opportunity to prove yourself as the business that respects its customer. Be different and be better.</ArticleP>

          <ArticleH2>For The Designer</ArticleH2>
          <ArticleP>While we are on the topic of designers, it is ultimately up to us to resist the trends that are dark patterns. As designers, it is our job to educate our teams and employers on the importance of ethical design — not only for our moral sanity, but also for the long-term success of whatever project we work on. I like to believe there are solutions to all dark patterns that equally benefit both the business and the user. However, these solutions will not be discovered unless we begin having more discussions around the topic.</ArticleP>

          <ArticleH2>Conclusion</ArticleH2>
          <ArticleP>There is a lot more that could be said about dark patterns. Remember that the software and products we are responsible for designing almost always have a user on the other end. That user is human, just like you. Empathy is a critical component of all user experiences, and it must be taken into consideration. We wouldn't subject ourselves to exploitative tactics, so why do it to customers and clients? As with anything in this world, there is always a balance — and as makers, it is up to us to find and design that sustainable balance.</ArticleP>

        </FadeIn>

        <FadeIn step={4}>
          <div className="flex items-center gap-3">
            <div className="flex-1 accent-line" />
          </div>
        </FadeIn>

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
  return (
    <h2 className="font-display text-base font-semibold tracking-widest uppercase pt-2" style={{ color: 'var(--accent-bright)' }}>
      {children}
    </h2>
  )
}

function ArticleP({ children }) {
  return (
    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
      {children}
    </p>
  )
}
