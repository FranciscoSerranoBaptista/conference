/**
 * The Conference's key facts, written once. Every date, price, deadline,
 * place and number on the site is rendered from here; change a fact here
 * and nowhere else.
 *
 * Authority: ~/Documents/Agency-Francisco/client/conference-facts.md (v3.15).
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
    /** Zürich local time: CET or CEST, whichever applies on the day */
    time: '16:30–18:00 Zürich time',
    /** Counts until midnight in Zürich */
    lastDayToJoin: '2027-03-26',
  },
  length: 'six months',
  groupSize: 'six to eight',
  groupMeetingMinutes: 90,
  privateConversationMinutes: 60,
  privateConversationsDuring: 'two',
  delivery: 'online',
  language: 'English',
  base: 'Switzerland',
  places: ['Geneva', 'Bern', 'Zürich'],
  /** Shown once, in the Fee row of Dates and fees */
  price: { amount: 2950, currency: 'EUR' },
  refund: 'Full refund at any time before the second group meeting, with no questions asked',
} as const

/** "spring-2027": names the group in files.json, facts.json and the shop. Never change it for a group. */
export const cohortId = facts.cohort.name.toLowerCase().replace(/\s+/g, '-')

/**
 * Every address the site links to, written once. Change a link here and
 * nowhere else.
 */
export const links = {
  painting: 'https://www.metmuseum.org/art/collection/search/451725',
  site: 'https://conference.landleadership.org',
  institute: 'https://www.landleadership.org',
  instituteProgrammes: 'https://www.landleadership.org/programmes',
  request: '/spring-2027/training-request.pdf',
  emailTemplate: '/spring-2027/request-email.txt',
  /** Where a place is paid for. The product in the shop must have this address. */
  join: `https://shop.landleadership.org/p/conference-of-the-birds-${cohortId}`,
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

/** "€2,950" */
export function formatPrice() {
  return facts.price.amount.toLocaleString('en-GB', {
    style: 'currency',
    currency: facts.price.currency,
    maximumFractionDigits: 0,
  })
}

const { cohort } = facts
const firstSession = cohort.sessions[0]
const lastSession = cohort.sessions[cohort.sessions.length - 1]

/** Ready-made phrases, so the copy never retypes a fact */
export const phrases = {
  question: 'Can I stand behind a decision I wouldn’t have made myself?',
  length: capitalise(facts.length),
  groupSize: capitalise(facts.groupSize),
  privateDuring: capitalise(facts.privateConversationsDuring),
  delivery: capitalise(facts.delivery),
  startsOn: formatDate(firstSession),
  startsShort: formatDate(firstSession, 'short'),
  endsOn: formatDate(lastSession),
  lastDayToJoin: formatDate(cohort.lastDayToJoin),
  sessionList: cohort.sessions.map((d) => formatDate(d, 'short')).join(' · '),
  price: formatPrice(),
  places: facts.places.join(' • '),
  /** "Six", from the number of sessions */
  meetingCount: capitalise(numberWords[cohort.sessions.length]),
  /** The one-line description used in metadata, the hero and the social card */
  programme: `A ${facts.length.replace(' ', '-').replace(/s$/, '')} ${facts.delivery} programme for directors and senior leaders. Work with the same small group on decisions you share with others and still have to answer for.`,
}
