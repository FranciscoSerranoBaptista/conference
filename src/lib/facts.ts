/**
 * The Conference's key facts, written once. Every date, price, deadline,
 * place and number on the site is rendered from here; change a fact here
 * and nowhere else.
 *
 * Authority: ~/Documents/Agency-Francisco/client/conference-facts.md (v3.14).
 * Other sites (landleadership.org, franciscobaptista.com) do not repeat
 * these facts; they link to conference.landleadership.org.
 */

export const facts = {
  cohort: {
    name: 'Spring 2027',
    /** Group sessions, ISO dates. August is skipped. */
    sessions: [
      '2027-04-15',
      '2027-05-20',
      '2027-06-17',
      '2027-07-15',
      '2027-09-16',
      '2027-10-14',
    ],
    time: '14:00–15:30 CET',
    /** The day by which participants decide */
    decisionsBy: '2027-03-26',
  },
  length: 'six months',
  groupSize: 'six to eight',
  groupMeetingMinutes: 90,
  privateConversationMinutes: 30,
  privateConversationsDuring: 'two',
  delivery: 'online',
  language: 'English',
  base: 'Switzerland',
  places: ['Geneva', 'Bern', 'Zürich'],
  price: { amount: 2950, currencies: ['EUR', 'CHF'] as const },
  refund: 'Full refund after the first group meeting, with no questions asked',
} as const

/**
 * Every address the site links to, written once. Change a link here and
 * nowhere else.
 */
export const links = {
  painting: 'https://www.metmuseum.org/art/collection/search/451725',
  site: 'https://conference.landleadership.org',
  institute: 'https://www.landleadership.org',
  instituteProgrammes: 'https://www.landleadership.org/programmes',
  /** Where a first conversation is booked */
  booking: 'https://scheduler.zoom.us/francisco-baptista-z8i6jm/45-min-meeting',
  email: 'francisco@franciscobaptista.com',
  francisco: 'https://www.franciscobaptista.com',
  linkedin: 'https://www.linkedin.com/in/franciscobaptistaexecutivecoach/',
} as const

const capitalise = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** "Thursday 15 April 2027" (long) or "Thu 15 Apr" (short) */
export function formatDate(iso: string, style: 'long' | 'short' = 'long') {
  const date = new Date(`${iso}T12:00:00Z`)
  return date.toLocaleDateString('en-GB', {
    weekday: style === 'long' ? 'long' : 'short',
    day: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    ...(style === 'long' ? { year: 'numeric' } : {}),
    timeZone: 'UTC',
  })
    .replace(',', '')
    .replace('Sept', 'Sep')
}

const numberWords = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']

/** "€2,950 or CHF 2,950" */
export function formatPrice() {
  const amount = facts.price.amount.toLocaleString('en-GB')
  return facts.price.currencies
    .map((c) => (c === 'EUR' ? `€${amount}` : `${c} ${amount}`))
    .join(' or ')
}

const { cohort } = facts
const firstSession = cohort.sessions[0]
const lastSession = cohort.sessions[cohort.sessions.length - 1]

/** Ready-made phrases, so the copy never retypes a fact */
export const phrases = {
  question: 'Why does the decision keep coming back to me?',
  length: capitalise(facts.length),
  groupSize: capitalise(facts.groupSize),
  privateDuring: capitalise(facts.privateConversationsDuring),
  delivery: capitalise(facts.delivery),
  startsOn: formatDate(firstSession),
  startsShort: formatDate(firstSession, 'short'),
  endsOn: formatDate(lastSession),
  decisionsBy: formatDate(cohort.decisionsBy),
  sessionList: cohort.sessions.map((d) => formatDate(d, 'short')).join(' · '),
  price: formatPrice(),
  places: facts.places.join(' • '),
  /** "Six", from the number of sessions */
  meetingCount: capitalise(numberWords[cohort.sessions.length]),
  /** The one-line description used in metadata, the hero and the social card */
  programme: `A ${facts.length.replace(' ', '-').replace(/s$/, '')} ${facts.delivery} peer group for directors and senior leaders learning to remain accountable without holding everything themselves.`,
}
