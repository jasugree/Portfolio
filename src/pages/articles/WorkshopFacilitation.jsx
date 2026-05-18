import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import PageWrapper from '../../components/PageWrapper'
import ScrollProgressBar from '../../components/ScrollProgressBar'
import FadeIn from '../../components/FadeIn'

export default function WorkshopFacilitation() {
  useEffect(() => { document.title = "Friday's 13 Tips to Overcome Design Workshop Facilitation Nerves — Portfolio" }, [])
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
          <p className="section-title">CULTURE · 12 MIN READ</p>
          <div className="accent-line" />
          <h1 className="text-3xl md:text-4xl font-medium leading-tight" style={{ color: 'var(--text-primary)' }}>
            Friday's 13 Tips to Overcome Design Workshop Facilitation Nerves
          </h1>
          <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>Published October 28, 2022</p>
          <div className="flex flex-wrap gap-2">
            {['Facilitation', 'Workshops', 'Process', 'UX'].map(t => <span key={t} className="bp-tag">{t}</span>)}
          </div>
        </FadeIn>

        <FadeIn step={2}>
          <div className="relative w-full rounded overflow-hidden" style={{ border: '1px solid var(--border-color)' }}>
            <img
              src="https://sep.com/wp-content/uploads/2022/10/13_design_facilitation_tips.jpg"
              alt="Friday the 13th workshop facilitation"
              className="w-full block"
              loading="lazy"
            />
            <div className="absolute inset-0" style={{ backgroundColor: 'rgba(17,18,17,0.45)' }} />
          </div>
        </FadeIn>

        <FadeIn step={3} as="article" className="space-y-6 max-w-2xl mx-auto">

          <ArticleP>Facilitating design workshops can oftentimes feel as scary as Friday the 13th. The nerves that build up moments before meeting with a client can feel the same as the nerves I would get as a kid while watching the classic 80's slasher film as Jason skulked around Camp Crystal Lake. In both scenarios, I was/am always waiting for something bad to happen.</ArticleP>
          <ArticleP>As a designer who has preferred the safety and comfort of sitting behind my screen with my headphones on, facilitating workshops has been something I have been, and still am, working on. I am sure there are many of you out there that can relate. In the spirit of the spooky holiday, here are 13 tips I have collected that should help you confidently facilitate your next workshop.</ArticleP>

          <ArticleH2>1. Keep the Physical/Virtual Setup in Mind</ArticleH2>
          <ArticleP>Before you think about anything else regarding the workshop, you should first consider the environment. Will it be virtual, in-person, or a little bit of both? Depending on that answer, some tools work far better in-person than virtual. Before stepping into any in-person workshop, ask yourself: How many people will be in this workshop? Does everyone need to participate? Does everyone have the necessary tools? For a virtual workshop: What platform(s) will we be collaborating on? Does everyone have a link? Are your microphone and camera ready? These items might seem trivial at first but are often overlooked.</ArticleP>

          <ArticleH2>2. Choose Your Facilitation Tools and Setup Carefully</ArticleH2>
          <ArticleP>There are hundreds of tools and ways you can facilitate workshops as a designer. However, it is critical that you are intentional about every tool you choose to use. Will those involved in the workshop know how to use the tools you choose, or will you need to prep them beforehand? Just because you read an article saying sticky notes are the superior tool for collaborative workshops does not mean that holds true for your team's specific needs. All tools are valid; they simply have different levels of effectiveness depending on a team's dynamic and capabilities.</ArticleP>

          <ArticleH2>3. Prepare as an Individual and as a Team</ArticleH2>
          <ArticleP>Many of us are driven enough to prepare ahead of time, but do we always keep our teammates in mind? Most, if not all, workshops are highly collaborative and require input from several different perspectives. To ensure your team performs at its best, you must prepare with your teammates and talk through how you will handle obstacles together. I know for myself, before the workshop happens, I often tell my teammates, "I can lead the activity, but if you sense me struggling, please step in and interrupt me at any time." Doing dry runs of workshops with your internal team also helps iron out the flow and gives your team the opportunity for feedback.</ArticleP>

          <ArticleH2>4. Different Workshop Activities for Each Stage of The Triple Diamond</ArticleH2>
          <ArticleP>The Triple Diamond is a visualization of the product design process breaking the work down into 3 core categories: Problem Space, Solution Space, and Execution. Are you able to identify the space your team is in and are you converging or diverging? There are various workshops that work best with different stages of the design process. For example, if you are trying to identify your client's problem, a User Journey Mapping Session would be of greater value than a Design Studio Workshop. Knowing where your project is within the design process will help you determine which activities would be most helpful.</ArticleP>

          <ArticleH2>5. What's the End Goal, and What Will Everyone's Responsibilities Be?</ArticleH2>
          <ArticleP>One of my greatest fears going into workshops is that the end result will not have much value for the client. A great way to get things started on the right foot is to set clear expectations in the beginning — who will be the facilitator, who will be the transcriber, who should contribute? Setting these expectations about roles and responsibilities will only set you and your team up for greater success and an overall smoother workshop.</ArticleP>

          <ArticleH2>6. Break the Ice!</ArticleH2>
          <ArticleP>Icebreaker activities feel surface level at times, but when used properly they can be an advantage to getting a workshop off to the right start. They can be catered to getting your client and teammates into the right headspace. For example, if the team is going to need to think in very granular detail, having them draw out the steps of how to make toast to the most minute detail gets everyone thinking at the right zoom level. Icebreakers also serve as an opportunity to break down barriers and ease the tension and formality — everyone involved should feel empowered to be themselves and bring their own unique perspective to the table.</ArticleP>

          <ArticleH2>7. Always Have a Pivot Plan</ArticleH2>
          <ArticleP>If you have ever facilitated a design workshop, you know they often take turns in unpredictable ways. That tends to be the nature of this ambiguous work, and that's okay. You should always go into workshops having identified where potential pivots could happen. At one point or another, you will have to pivot. Having the flexibility and adaptability to shift with these developments will keep your team's forward momentum and show your clients that you are willing to tackle any obstacle head-on.</ArticleP>

          <ArticleH2>8. Take Breaks Or You Will Break</ArticleH2>
          <ArticleP>Oftentimes, workshops take long chunks of time to get through, especially if the topic at hand is complex and layered. In order to avoid fatigue, be extremely intentional when planning for breaks — try to have one every 90 minutes to keep all members working at their highest capacity. If you tried to go a full 8 hours with little to no room for breaks, the last 4 hours will be some of the most ineffective work you'd ever see. Much like a muscle, your brain needs time to recover and time to context switch.</ArticleP>

          <ArticleH2>9. Encourage Others and Welcome the Inexperienced</ArticleH2>
          <ArticleP>You are not the only one who can be nervous during these workshops. As facilitators, it is our responsibility to encourage others to speak up and have a voice at the table. Whether others are doubtful of their expertise or don't want to speak over more senior individuals, it is important to make all parties feel welcome to give their perspectives. In fact, when I work with a non-designer on a design, their perspective almost always brings new light to a design challenge and frequently plays a large role in solving it.</ArticleP>

          <ArticleH2>10. Prepare a Schedule Ahead of Time but Know That it is Not Law</ArticleH2>
          <ArticleP>There should always be some kind of schedule included with planning. Basic time windows work best for each activity — for example: Intro & Ice Breaker (15min), Activity #1 (30min), Activity #2 (30min), Takeaways & Action Items (10min). This sets expectations for all involved but isn't too rigid. I always like to plan for about a 10-minute buffer between each item to allow for more flexibility as you conduct the workshop.</ArticleP>

          <ArticleH2>11. Lean Into Conflict!</ArticleH2>
          <ArticleP>When confronted with conflict, most people's initial instinct is to run in the other direction. In a workshop setting where a team is looking to create better alignment, it's essential to unravel that conflict. Whether it's two stakeholders who don't see eye to eye, or even two of your own teammates disagreeing, those involved should strive to resolve said conflict to ensure all parties continue efforts in the same direction. Do not avoid it — if it is not solved now, it will come back to haunt you.</ArticleP>

          <ArticleH2>12. Know How to Handle Sidebar Conversations</ArticleH2>
          <ArticleP>Sidebar conversations are going to happen. Sometimes they are necessary, but other times they can serve to distract from the activity at hand. If you find yourself in a workshop where too many sidebars are happening, you will have to face them head-on and politely redirect. Using phrases such as "I don't want to waste your time…" and "To make sure we don't have to reschedule this meeting…" makes addressing sidebars far less accusatory and more team-oriented.</ArticleP>

          <ArticleH2>13. Keep it Casual and Invite Levity</ArticleH2>
          <ArticleP>My last tip is the one that I still actively tell myself before every workshop. I often become too rigid and robotic when I get anxious, which makes the workshop's tone fun for no one. Instead of putting your guard up, invite levity to the discussion and be yourself. Design workshops are messy by nature. If people show up closed off and guarded, participation will be low and idea generation will suffer. Make it fun and empower people to share ideas, even if they are unsure of themselves. It is okay to be wrong — the whole point is to discover what works and what doesn't. At the end of the day, everyone in the workshop is human.</ArticleP>

          <ArticleH2>Final Remarks</ArticleH2>
          <ArticleP>Hopefully, at least one of these 13 tips can help you gain confidence in your ability to facilitate your next workshop. I am sure you will still get nervous, but those nerves will eventually fade, and facilitation will seem far less scary. The best way to overcome those nerves is to continue to facilitate and get more reps in. Face it head-on. You will make mistakes, you will learn, and you will get better. Eventually, that scary figure that lurks in the corner will morph into a routine task you are confident taking on regularly.</ArticleP>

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
