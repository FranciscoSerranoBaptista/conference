import Image from 'next/image'

import { facts, phrases } from '@/lib/facts'

const conversationLink = 'https://calendly.com/fbaptista/conference'
const siteUrl = 'https://conference.landleadership.org'
const instituteUrl = 'https://www.landleadership.org'
const instituteProgrammes = `${instituteUrl}/programmes`

/** The Institute's wordmark, LAND\INSTITUTE with its purple dot, set in type. */
function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className={`wordmark ${light ? 'wordmark--light' : ''}`}>
      {'LAND\\INSTITUTE'}
    </span>
  )
}

const recognitionScenes = [
  {
    number: '01',
    title: 'The meeting',
    copy: 'You can see the answer before the room can. You wait, then step in. The meeting moves. The team learns that the difficult calls still belong to you.',
  },
  {
    number: '02',
    title: 'The handover',
    copy: 'Someone brings you work that is seventy per cent there. Revising it yourself feels faster than helping them find the missing thirty. So the work returns to your desk.',
  },
  {
    number: '03',
    title: 'The pressure',
    copy: 'The answer is unclear and the consequences are real. You absorb the uncertainty, keep everything moving, and quietly become the place where responsibility accumulates.',
  },
]

const experienceSteps = [
  {
    label: 'Before',
    title: 'Begin in private',
    copy: 'A private conversation with Francisco establishes what is live for you and whether this is the right room.',
  },
  {
    label: 'Monthly',
    title: 'Meet the same people',
    copy: `${phrases.groupSize} senior leaders meet ${facts.delivery} for ${facts.groupMeetingMinutes} minutes. Real choices, tensions and conversations enter the room.`,
  },
  {
    label: 'During',
    title: 'Make it your own',
    copy: `${phrases.privateDuring} private ${facts.privateConversationMinutes}-minute conversations help you connect what the group reveals to your own work and relationships.`,
  },
  {
    label: 'Between',
    title: 'Return differently',
    copy: 'The work continues in the situations that first brought you there. The familiar response becomes easier to see before it takes over.',
  },
]

const detailRows = [
  ['Next group', `${facts.cohort.name}. First meeting ${phrases.startsOn}`],
  ['Meeting dates', `${phrases.sessionList} ${facts.cohort.sessions[0].slice(0, 4)}, ${facts.cohort.time}`],
  ['Decide by', phrases.decisionsBy],
  ['Length', phrases.length],
  ['Group meetings', `${phrases.meetingCount} ${facts.delivery} meetings, ${facts.groupMeetingMinutes} minutes each`],
  ['Private conversations', `One before the group, plus ${facts.privateConversationsDuring} during the programme`],
  ['Group size', `${phrases.groupSize} leaders`],
  ['Composition', 'Mixed industries by design. We avoid placing colleagues from the same company in one group.'],
  ['Language', facts.language],
  ['Investment', `${phrases.price} for one person`],
  ['Refund', facts.refund],
]

const questions = [
  {
    question: 'Who is this for?',
    answer:
      'Directors and more senior leaders who are doing well, but whose established way of succeeding is no longer enough for the role. The work requires a willingness to examine your own part in what keeps happening. It is not remedial development.',
  },
  {
    question: 'What if I already have a coach?',
    answer:
      'The group does not need to replace them. It reveals something different from a private conversation: how your habits appear while you listen, disagree, advise, hold back or make room for someone else. The individual conversations with Francisco connect that experience back to your situation.',
  },
  {
    question: 'Can my organisation pay?',
    answer:
      'Yes. The invoice can go to you or your organisation and can include a purchase-order number. The programme brief is designed for a manager, HR partner or budget approver who needs the facts in one document.',
  },
  {
    question: 'What remains confidential?',
    answer:
      'What you say in the group and in private conversations stays private. If your organisation pays, it should see the difference in your decisions, conversations and way of sharing responsibility, not receive a report about you.',
  },
  {
    question: 'What if it is not the right group?',
    answer:
      `Fit is mutual and discussed before you join. ${facts.refund}.`,
  },
]

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20">
      <path d="M4 10h11M11 5l5 5-5 5" />
    </svg>
  )
}

function BrandHeader() {
  return (
    <header className="brand-header">
      <div className="page-width brand-header__inner">
        <a
          className="brand-header__logo"
          href={instituteProgrammes}
          aria-label="The Land Institute for Leadership Practice"
        >
          <Wordmark />
        </a>
        <nav className="brand-header__nav" aria-label="Primary navigation">
          <a href="#the-work">The work</a>
          <a href="#the-group">The group</a>
          <a href="#details">Details</a>
        </nav>
        <a className="header-invitation" href={conversationLink}>
          Explore your fit <Arrow />
        </a>
      </div>
    </header>
  )
}

function ConferenceCta({
  inverse = false,
  compact = false,
}: {
  inverse?: boolean
  compact?: boolean
}) {
  return (
    <div className={`invitation ${inverse ? 'invitation--inverse' : ''}`}>
      <a
        className={`button-link ${compact ? 'button-link--compact' : ''}`}
        href={conversationLink}
      >
        Explore whether this is your next move <Arrow />
      </a>
      {!compact && (
        <p>
          A private conversation with Francisco about what is happening and
          whether this is the right room. If it is not, we will say so.
        </p>
      )}
    </div>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div className="page-width hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">Conference of the Birds · A Land Institute programme</p>
          <h1>Lead without carrying it all.</h1>
          <p className="hero__lede">
            The job changed when you reached director level. The strategy that
            built your career—seeing the answer, taking charge, carrying the
            load—can now keep other people from taking responsibility.
          </p>
          <p className="hero__programme">{phrases.programme}</p>
          <ConferenceCta />
        </div>

        <div className="hero__visual" aria-hidden="true">
          <Image
            className="hero__mark"
            src="/brand/assets/concourse-of-the-birds.jpg"
            alt=""
            width={1340}
            height={2000}
            priority
          />
          <div className="hero__fact">
            <span>Starts {phrases.startsOn}</span>
            <span>{phrases.groupSize} leaders</span>
            <span>{phrases.delivery} · {facts.language}</span>
          </div>
        </div>
      </div>
      <div className="page-width hero__foot">
        <span>A Land Institute programme</span>
        <span>For directors and above</span>
        <span>{phrases.delivery} · based in {facts.base}</span>
      </div>
    </section>
  )
}

function Recognition() {
  return (
    <section className="section section--paper" id="the-work">
      <div className="page-width editorial-grid">
        <div className="section-heading">
          <p className="eyebrow">The leadership trap</p>
          <h2>Your strength became the bottleneck.</h2>
        </div>
        <div className="section-body">
          <p className="lede">
            This rarely looks like poor performance. You keep delivering. People
            trust you with difficult work. Your team knows you will not let it fail.
          </p>
          <p>
            But more of your time goes into rescuing work, checking decisions and
            holding things together. Less remains for setting direction, working
            across the organisation and growing other people’s judgement.
          </p>
          <p>
            The more responsibility you take on, the more the organisation depends
            on you. Your job now requires the opposite.
          </p>

          <div className="recognition-scenes">
            {recognitionScenes.map((scene) => (
              <article className="recognition-scene" key={scene.number}>
                <span>{scene.number}</span>
                <div>
                  <h3>{scene.title}</h3>
                  <p>{scene.copy}</p>
                </div>
              </article>
            ))}
          </div>

          <p className="reframe">
            These are not character flaws. They are competent responses that kept
            working long after the role around them changed.
          </p>
        </div>
      </div>
    </section>
  )
}

function WhereTheWorkBegins() {
  return (
    <section className="decision-practice">
      <div className="page-width decision-practice__grid">
        <div>
          <p className="eyebrow eyebrow--light">Where the work begins</p>
          <h2>The difficult part is staying.</h2>
        </div>
        <div className="decision-practice__reflection">
          <p className="lede">
            Not staying silent. Not lowering the standard. Staying present while
            another person thinks, struggles and chooses a route you would not
            have chosen.
          </p>
          <p>
            You still answer for the outcome. What changes is that responsibility
            no longer gives you an automatic reason to control the way there.
          </p>
          <p className="decision-practice__closing">
            The moment you most want to step in is often the moment the pattern
            becomes visible.
          </p>
        </div>
      </div>
    </section>
  )
}

function Responsibility() {
  return (
    <section className="section section--white">
      <div className="page-width">
        <div className="narrow-heading">
          <p className="eyebrow">The director-level move</p>
          <h2>Carry the whole. Not all the work.</h2>
          <p className="lede">
            You do not become less accountable. You stop proving accountability by
            being personally involved in every consequential piece of work.
          </p>
        </div>

        <div className="responsibility-copy">
          <p>
            At this level, responsibility changes shape. It means setting a
            direction other people can use, being clear about what cannot move,
            and remaining available when the work gets difficult.
          </p>
          <p>
            It does not require you to be the most useful person in every room.
            The question is no longer whether you could do the work better. It is
            whether the organisation becomes more capable when the work no longer
            depends on you.
          </p>
        </div>

        <p className="big-statement">
          Remain responsible for the whole without making the whole depend on you.
        </p>
      </div>
    </section>
  )
}

function WhyAGroup() {
  return (
    <section className="section section--warm group-section" id="the-group">
      <div className="page-width editorial-grid editorial-grid--foreground">
        <div className="section-heading">
          <p className="eyebrow">Why a group</p>
          <h2>Patterns happen between people.</h2>
        </div>
        <div className="section-body">
          <p className="lede">
            A coach can give you undivided attention. A room of peers adds something
            a private conversation cannot reproduce.
          </p>
          <p>
            Other directors recognise the pressure from inside the role. There is
            no boss or reporting line in the room. You cannot rely on rank, take
            over the work or retreat into being the expert.
          </p>
          <p>
            The habit becomes visible in how you listen, disagree, advise, hold
            back—or make room for someone else. The group is not incidental to the
            work. It is where the work can be seen.
          </p>

          <div className="group-principles">
            <div>
              <span>Same room</span>
              <p>The same {facts.groupSize} leaders build enough trust to stop performing certainty.</p>
            </div>
            <div>
              <span>Real material</span>
              <p>Current choices, difficult conversations and moments of pressure enter the room.</p>
            </div>
            <div>
              <span>No spectators</span>
              <p>You learn from what happens between people, not only from talking about leadership.</p>
            </div>
          </div>

          <aside className="name-note">
            <p className="name-note__label">The name</p>
            <p>
              In Attar’s Persian poem, a group of birds searches for the leader it
              believes it lacks. What they find at the end is not another answer
              outside themselves. The group has made something visible that none
              of them could see alone.
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section className="section section--white" id="experience">
      <div className="page-width">
        <div className="narrow-heading">
          <p className="eyebrow">The experience</p>
          <h2>{phrases.length}. One room.</h2>
          <p className="lede">
            Meetings combine ideas, personal reflection, guided exercises and
            honest discussion. There are no recordings. The room depends on
            everyone being there.
          </p>
        </div>

        <div className="experience-steps">
          {experienceSteps.map((step) => (
            <article key={step.label}>
              <span>{step.label}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Proof() {
  return (
    <section className="proof-section" aria-labelledby="proof-heading">
      <div className="page-width">
        <p className="eyebrow" id="proof-heading">
          From the room
        </p>
        <div className="proof-grid">
          <blockquote>
            <p>
              “I learned a lot about myself and have moved on from where I was in
              the spring of 2025.”
            </p>
            <footer>
              <span>SVP, Pharmaceutical Industry</span>
              After the Conference of the Birds and individual coaching
            </footer>
          </blockquote>
          <blockquote>
            <p>
              “The poems, inputs, and notes were not just techniques — they were
              little mirrors.”
            </p>
            <footer>
              <span>Senior Scientist, Pharmaceutical Industry</span>
              After the Conference of the Birds · translated from German
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  )
}

function Fit() {
  return (
    <section className="section section--paper">
      <div className="page-width fit-grid">
        <div>
          <p className="eyebrow">Who belongs in the room</p>
          <h2>Readiness matters more than rank.</h2>
          <p className="lede">
            The group is for directors and more senior leaders. The title is
            necessary; it is not sufficient. There must be a live tension in how
            you lead that you are willing to examine.
          </p>
        </div>
        <div className="fit-columns">
          <div>
            <h3>This may be the right room if</h3>
            <ul>
              <li>You are succeeding, but the way you succeed has become costly.</li>
              <li>You can see the pattern and still repeat it under pressure.</li>
              <li>You are willing to be known by peers, not merely impressive to them.</li>
              <li>You want a change that reaches beyond another leadership framework.</li>
            </ul>
          </div>
          <div>
            <h3>It is probably not the right room if</h3>
            <ul>
              <li>You primarily want techniques, templates or an action-plan course.</li>
              <li>Your organisation is sending you to correct a performance problem.</li>
              <li>You need immediate stabilisation during an acute personal crisis.</li>
              <li>You are not willing to examine your own part in what is happening.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Details() {
  return (
    <section className="section section--white" id="details">
      <div className="page-width details-grid">
        <div className="details-intro">
          <p className="eyebrow">The details</p>
          <h2>What you need to know.</h2>
          <p>
            If you need a programme brief for an internal decision, ask for one
            in the first conversation.
          </p>
        </div>
        <dl className="facts-list">
          {detailRows.map(([term, detail]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="about-section">
      <div className="page-width about-grid">
        <div className="about-mark" aria-hidden="true">
          <span className="about-dot" />
        </div>
        <div className="about-copy">
          <p className="eyebrow eyebrow--light">Who holds the room</p>
          <h2>Francisco Baptista</h2>
          <p className="lede">
            Francisco has worked with senior leaders since 2011. His work is built
            for the moment when expertise has stopped being the answer and the
            person behind the role needs room to think.
          </p>
          <p>
            He has worked with 324 clients for more than 2,500 hours, across 14
            countries and more than 19 industries. Before this work, he spent 13
            years at Nestlé in global roles.
          </p>
          <p>
            He listens for what is already happening rather than arriving with a
            model to apply. He offers what he sees, keeps every interpretation open
            to challenge, and leaves the final authority with the person doing the
            work.
          </p>
        </div>
      </div>
    </section>
  )
}

function Questions() {
  return (
    <section className="section section--paper">
      <div className="page-width questions-grid">
        <div>
          <p className="eyebrow">Questions people ask</p>
          <h2>Before you decide</h2>
        </div>
        <div className="questions-list">
          {questions.map((item, index) => (
            <details key={item.question} open={index === 0}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function FinalInvitation() {
  return (
    <section className="final-invitation">
      <div className="page-width final-invitation__inner">
        <p className="eyebrow eyebrow--light">
          The next group starts on {phrases.startsOn}. Decide by {phrases.decisionsBy}.
        </p>
        <h2>What keeps returning to you?</h2>
        <p className="lede">
          Bring one real situation to a private conversation with Francisco. We
          will begin there and decide together whether this is the right room.
        </p>
        <ConferenceCta inverse />
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width site-footer__inner">
        <div className="site-footer__brand">
          <a href={instituteUrl} aria-label="The Land Institute for Leadership Practice">
            <Wordmark />
          </a>
          <p>
            The Conference of the Birds is a programme of{' '}
            <a href={instituteProgrammes}>
              the Land Institute for Leadership Practice
            </a>
            .
          </p>
          <p className="site-footer__credit">
            Picture: <em>The Concourse of the Birds</em>, Habiballah of Sava,
            about 1600.{' '}
            <a href="https://www.metmuseum.org/art/collection/search/451725">
              The Metropolitan Museum of Art
            </a>
            , public domain.
          </p>
        </div>
        <div>
          <span>{phrases.places}</span>
          <a href="mailto:francisco@franciscobaptista.com">
            francisco@franciscobaptista.com
          </a>
        </div>
      </div>
    </footer>
  )
}

export function ConferencePage() {
  return (
    <div className="conference-site">
      <ConferenceJsonLd />
      <BrandHeader />
      <main>
        <Hero />
        <Recognition />
        <WhereTheWorkBegins />
        <Responsibility />
        <WhyAGroup />
        <Experience />
        <Proof />
        <Fit />
        <Details />
        <About />
        <Questions />
        <FinalInvitation />
      </main>
      <Footer />
    </div>
  )
}

export function ConferenceJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${instituteUrl}/#organization`,
        name: 'The Land Institute for Leadership Practice',
        url: instituteUrl,
      },
      {
        '@type': 'Person',
        '@id': 'https://franciscobaptista.com/#francisco-baptista',
        name: 'Francisco Baptista',
        url: 'https://www.franciscobaptista.com',
        jobTitle: 'Executive Coach',
        worksFor: { '@id': `${instituteUrl}/#organization` },
        sameAs: ['https://www.linkedin.com/in/franciscoserranobaptista'],
      },
      {
        '@type': 'Service',
        '@id': `${siteUrl}/#conference-of-the-birds`,
        name: 'Conference of the Birds',
        serviceType: 'Executive leadership peer group',
        description: phrases.programme,
        provider: { '@id': `${instituteUrl}/#organization` },
        areaServed: 'Worldwide',
        url: siteUrl,
        offers: facts.price.currencies.map((currency) => ({
          '@type': 'Offer',
          price: String(facts.price.amount),
          priceCurrency: currency,
          availability: 'https://schema.org/LimitedAvailability',
          validThrough: facts.cohort.decisionsBy,
        })),
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
