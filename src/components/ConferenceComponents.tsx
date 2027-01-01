import Image from 'next/image'
import { AppearanceToggle } from './AppearanceToggle'
import word from './Wordmark.module.css'
import { facts, getGroup, links, phrases, type GroupFacts } from '@/lib/facts'

const instituteUrl = links.institute
const siteUrl = links.site

function Wordmark({ mark = 'A2' }: { mark?: string }) {
  return (
    <a
      href={links.institute}
      className={word.name}
      aria-label="The Land Institute for Leadership Practice"
    >
      LAND
      <span className={word.stake} aria-hidden="true" />
      INSTITUTE
      <span
        aria-hidden="true"
        className={word.impression}
        style={{ maskImage: `url(/marks/${mark}.png)` }}
      />
    </a>
  )
}

function Impression({ mark }: { mark: string }) {
  return (
    <span
      aria-hidden="true"
      className="impression"
      style={{ maskImage: `url(/marks/${mark}.png)` }}
    />
  )
}

const reflections = [
  [
    'Where was the limit?',
    'Which choices would you have stood behind, even if you disagreed?',
    'What would have made you step in?',
  ],
  [
    'What was at stake?',
    'What could your colleague see that you couldn’t?',
    'What would you still have to answer for if things went wrong?',
  ],
  [
    'What did they hear?',
    'What did you say when you handed over the decision?',
    'Which choices did your colleague understand were theirs to make? How do you know?',
  ],
  [
    'Something to test',
    'Ask your colleague when they felt free to act and when they needed to check with you.',
    'What, if anything, would you change after hearing their answer?',
  ],
]

function Opening({ group }: { group: GroupFacts }) {
  return (
    <section className="spread container opening" id="the-work">
      <div>
        <Impression mark="FX8" />
        <p className="label">The Conference of the Birds</p>
        <h1>{phrases.question}</h1>
        <p>
          You’re still accountable for the outcome. How do you tell when
          there’s a risk you need to act on and when you’d simply have
          chosen differently?
        </p>
        <p className="programme">{phrases.programme}</p>
        <a href="#details">
          Starts {group.startsOn}{' '}
          <span className="dates">Dates and fees →</span>
        </a>
      </div>
      <aside className="paper" aria-labelledby="moment">
        <p className="label">Take a moment</p>
        <h2 id="moment">Think of a decision you handed over.</h2>
        {reflections.map(([label, first, second], index) => (
          <details key={label} name="reflection" open={index === 0}>
            <summary>{label}</summary>
            <ul>
              <li>{first}</li>
              <li>{second}</li>
            </ul>
          </details>
        ))}
        <a href="#the-group">What could a group help me see? ↓</a>
      </aside>
    </section>
  )
}

function Group() {
  return (
    <section id="the-group" className="ruled">
      <div className="container spread">
        <div>
          <Impression mark="F1" />
          <p className="label">The group</p>
          <h2>What did you leave them free to decide?</h2>
        </div>
        <div>
          <p>
            Try telling another director how you handed over the decision. Use
            the words you used at the time. Stop before you explain what you
            meant.
          </p>
          <p>
            Ask which choices they would have felt free to make. Where would
            they have stopped to check with you?
          </p>
          <p>
            Part of you might want to give someone room to grow. Another part
            knows what a mistake could cost. In the group, we listen for how
            both come through in what you say.
          </p>
          <p>
            Sometimes a colleague hears a condition you didn’t know you’d put on
            the decision. Sometimes they hear a risk you were right to flag. You
            get to ask them which words gave them that impression.
          </p>
          <p>
            Take their reading back to the person who made the decision.
            What did they understand? Bring their answer to the next meeting.
            The people who heard you the first time can now reconsider what
            they heard.
          </p>
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" data-theme="dark-raised">
      <div className="container spread">
        <div>
          <p className="label">How it works</p>
          <h2>{phrases.length} with the same group of leaders</h2>
          <p>
            {phrases.groupSize} directors and senior leaders from different
            industries meet {facts.delivery}. Two people from
            the same company can join if they don’t work together and both agree.
          </p>
          <p>We ask everyone to come to each meeting. We don’t record them.</p>
        </div>
        <div className="steps">
          <h3>Start in private</h3>
          <p>
            Talk with Francisco about a situation you keep coming back to.
            Together you’ll decide whether this group could help.
          </p>
          <h3>Bring it to the group</h3>
          <p>
            Each meeting lasts {facts.groupMeetingMinutes} minutes. We use short
            readings, guided exercises and conversation to look at decisions
            people are making now.
          </p>
          <h3>Try something at work</h3>
          <p>
            Choose a decision with a colleague. Agree when they can go ahead
            and when you need to be involved. Afterwards, compare what each of
            you expected with what actually happened.
          </p>
          <h3>Take time on your own</h3>
          <p>
            You also have {facts.privateConversationsDuring} private{' '}
            {facts.privateConversationMinutes}-minute conversations with
            Francisco during the programme. You can explore what made you
            hesitate, what you chose to do and what you want to keep private.
          </p>
          <h3>Return to the same people</h3>
          <p>
            As you bring other decisions, the group can ask where they’ve
            heard you draw a similar line before. Does the same risk apply
            this time? What has changed for the people you lead?
          </p>
        </div>
      </div>
    </section>
  )
}

function Birds() {
  return (
    <section className="spread container story">
      <div>
        <p className="label">Why the Conference of the Birds?</p>
        <h2>Who sings with the nightingale?</h2>
        <p>
          In Attar’s <cite>Conference of the Birds</cite>, the nightingale can’t
          imagine leaving the rose. Only the rose understands him. Without her,
          he fears he’ll lose his song.
        </p>
        <p>Attar never tells us how the nightingale says goodbye.</p>
        <p>
          We hear him again when the birds have set out. Frightened by the road
          ahead, they crowd around their guide. Before the hoopoe can speak, the
          nightingale and the dove sing together. The whole gathering is moved.
        </p>
        <p>His voice has come with him. And now he has someone to sing with.</p>
        <p>
          <em>
            What would you want to keep about the way you lead, even if you
            shared more of the work?
          </em>
        </p>
      </div>
      <figure>
        <Image
          src="/brand/assets/concourse-of-the-birds.jpg"
          alt="Birds gather around the hoopoe in a wooded clearing."
          width={1340}
          height={2000}
          sizes="(max-width: 400px) 90vw, 340px"
        />
        <figcaption>
          <a href={links.painting}>The Concourse of the Birds</a> · Habiballah
          of Sava, about 1600. The Metropolitan Museum of Art, public domain.
        </figcaption>
      </figure>
    </section>
  )
}

const detailRows = (group: GroupFacts) => [
  ['Next group', `${group.name}. First meeting ${group.startsOn}`],
  [
    'Meeting dates',
    `${group.sessionList} ${group.sessions[0].slice(0, 4)}, ${group.time}`,
  ],
  ['Last day to join', group.lastDay],
  ['Length', phrases.length],
  [
    'Group meetings',
    `${group.meetingCount} ${facts.delivery} meetings, ${facts.groupMeetingMinutes} minutes each`,
  ],
  [
    'Private conversations',
    `One before the group, plus ${facts.privateConversationsDuring} during the programme`,
  ],
  ['Group size', `${phrases.groupSize} leaders`],
  [
    'Composition',
    'We mix industries. Two people from the same company can join if they don’t work together and both agree.',
  ],
  ['Language', facts.language],
  ['Fee', `${group.priceText} for one person`],
  ['Refund', group.refund],
]

const questions = (group: GroupFacts) => [
  [
    'Who is this for?',
    'Directors and senior leaders who want to examine their own part in a situation at work. You’ll need a decision or conversation you’re willing to bring to the group and room to try something between meetings.',
  ],
  [
    'When would you suggest something else?',
    'If you need immediate support in a crisis, a course in a specific skill or help with a performance issue your employer has raised, book a conversation with Francisco before you join. The group is designed for people who choose to take part.',
  ],
  [
    'What if I already have a coach?',
    'You can keep working with your coach. The group gives you a chance to hear how other people experience you as you listen, disagree, offer advice or hold back.',
  ],
  [
    'What stays confidential?',
    'What you say in the group and in private conversations stays private. We don’t send your employer a report about you, even if they pay.',
  ],
  [
    'What if I change my mind?',
    `${group.refund}. If the group doesn’t go ahead, you get your money back.`,
  ],
]

function Details({ group }: { group: GroupFacts }) {
  return (
    <section id="details" className="ruled">
      <div className="container spread">
        <div>
          <Impression mark="E8" />
          <p className="label">{group.name}</p>
          <h2>Dates and fees</h2>
          <p>
            Join and pay by card by {group.lastDay}, as long as there
            are places. To pay by bank transfer,{' '}
            <a href={`mailto:${links.email}`}>write to Francisco</a> first.
          </p>
          <p>
            <a className="action" href={links.join}>
              Join now →
            </a>
          </p>
          <p>
            <a className="action" href={group.booking}>
              Book a conversation →
            </a>
          </p>
          <a className="action" href="#employer-funding">
            Request funding from your employer ↓
          </a>
        </div>
        <dl>
          {detailRows(group).map(([term, detail]) => (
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

function Proof() {
  return (
    <section className="ruled" aria-labelledby="proof-heading">
      <div className="container voices">
        <p className="label" id="proof-heading">
          From the room
        </p>
        <div className="spread quotes">
          <blockquote>
            <p>
              “I learned a lot about myself and have moved on from where I was
              in the spring of 2025.”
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

function Facilitator() {
  return (
    <section className="container spread">
      <div>
        <Impression mark="H5" />
        <p className="label">Who leads the group?</p>
        <h2>Francisco Baptista</h2>
        <Image
          className="portrait"
          src="/brand/assets/francisco-baptista.jpg"
          alt="Francisco Baptista"
          width={1200}
          height={1500}
          sizes="(max-width: 400px) 60vw, 260px"
        />
      </div>
      <div>
        <p>
          Francisco listens for the moment when people hear the same
          conversation differently. He’ll tell you what he noticed and ask where
          you see it differently.
        </p>
        <p>
          Before he began working with senior leaders in 2011, he spent 13 years
          in global roles at Nestlé. He’s since worked with 324 clients across
          14 countries and more than 19 industries, with over 2,500 hours of
          coaching.
        </p>
        <a href={links.francisco}>More about Francisco →</a>
      </div>
    </section>
  )
}

function ConferenceHeader({ group }: { group: GroupFacts }) {
  return (
    <header className="masthead" data-theme="page">
      <div className="container top">
        <Wordmark mark="FX8" />
        <nav aria-label="Programme">
          <a href="#the-work">The work</a>
          <a href="#the-group">The group</a>
          <a href="#experience">How it works</a>
          <a href="#details">Dates and fees</a>
        </nav>
        <a
          className="book"
          href={group.booking}
          aria-label="Book a conversation with Francisco"
        >
          Book<span> a conversation</span> →
        </a>
        <AppearanceToggle />
      </div>
    </header>
  )
}

export async function ConferencePage() {
  const group = await getGroup()
  return (
    <>
      <ConferenceJsonLd />
      <ConferenceHeader group={group} />
      <main>
        <Opening group={group} />
        <Group />
        <Experience />
        <Birds />
        <Proof />
        <Facilitator />
        <Details group={group} />
        <section className="ruled">
          <div className="container spread">
            <h2>Before you decide</h2>
            <div>
              <details open>
                <summary>Can my organisation pay?</summary>
                <div id="employer-funding">
                  <p>
                    Yes. We can invoice you or your organisation and include a
                    purchase order number. If you need approval, fill in the
                    one-page request, save a copy and attach it to your email.
                  </p>
                  <p>
                    <a className="action" href={links.request} download>
                      Download the budget request (fillable PDF)
                    </a>
                    <br />
                    <a className="action" href={links.emailTemplate}>
                      Open the email template (plain text)
                    </a>
                  </p>
                  <p>
                    Approval alone doesn’t hold a place. Once you have it, join
                    and pay by card, or{' '}
                    <a href={`mailto:${links.email}`}>write to Francisco</a> for
                    an invoice. He’ll confirm your place by email.
                  </p>
                </div>
              </details>
              {questions(group).map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section data-theme="dark-raised">
          <div className="container spread">
            <div>
              <Impression mark="FX8" />
              <h2>Which decision would you bring?</h2>
            </div>
            <div>
              <p>
                You can talk to Francisco in private first. Tell him what
                happened and what you’re still turning over, and decide together
                whether to join the group. If you already know, join now.
              </p>
              <p>
                <a className="action" href={group.booking}>
                  Book a conversation →
                </a>
              </p>
              <a className="action" href={links.join}>
                Join now →
              </a>
              <p className="contact">
                Or write to <a href={`mailto:${links.email}`}>{links.email}</a>
              </p>
            </div>
          </div>
        </section>
      </main>
      <footer className="container end">
        <Wordmark />
        <p>
          The Conference of the Birds is a{' '}
          <a href={links.instituteProgrammes}>Land Institute programme</a>.
        </p>
        <span>{phrases.places}</span>
      </footer>
    </>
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
        url: links.francisco,
        jobTitle: 'Executive Coach',
        worksFor: { '@id': `${instituteUrl}/#organization` },
        sameAs: [links.linkedin],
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
