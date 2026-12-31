/**
 * The Conference's key facts. The group's dates, price, refund words and
 * booking address are edited in the shop's admin (shop.landleadership.org)
 * and read from there. What describes the programme itself is written once,
 * here.
 *
 * Authority: ~/Documents/Agency-Francisco/client/conference-facts.md (v3.15).
 * Other sites (landleadership.org, franciscobaptista.com) do not repeat
 * these facts; they link to conference.landleadership.org.
 */

/** The group this site is about: the address of its product in the shop. Change it for the next group. */
const SHOP_PRODUCT = 'https://shop.landleadership.org/p/conference-of-the-birds-spring-2027'

/** What the shop publishes, with only what this site uses. */
interface Group {
  /** "spring-2027". The documents on the files site hang on it. */
  id: string
  /** "Spring 2027" */
  name: string
  /** Group meetings, ISO dates */
  sessions: [string, ...string[]]
  /** Zürich local time, such as "16:30–18:00 Zürich time" */
  time: string
  /** Counts until midnight in Zürich */
  lastDayToJoin: string
  price: { amount: number; currency: string }
  refund: string
  /** Where a first conversation is booked */
  booking: string
}

const isDay = (value: unknown): value is string =>
  typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)

/**
 * Throws when the shop gives no usable answer. Then a build stops, and a page
 * that is already online stays as it was: no wrong date or price is ever shown.
 */
async function loadGroup(): Promise<Group> {
  const address = `${SHOP_PRODUCT}/facts.json`
  const response = await fetch(address, { next: { revalidate: 300 } })
  if (!response.ok) {
    throw new Error(`${address} answered ${response.status}. The programme must be active in the shop, with its dates and terms.`)
  }
  const f = await response.json()
  const texts = [f.group, f.cohort, f.refund, f.price?.currency]
  if (
    f.version !== 1 ||
    !texts.every((text) => typeof text === 'string' && text) ||
    !Array.isArray(f.sessions) || f.sessions.length === 0 || !f.sessions.every(isDay) ||
    !isDay(f.lastDayToJoin) ||
    typeof f.time !== 'string' || !/^\d{2}:\d{2}/.test(f.time) ||
    typeof f.price.amount !== 'number' ||
    typeof f.bookingUrl !== 'string' || !f.bookingUrl.startsWith('https://')
  ) {
    throw new Error(`${address} does not hold what this site needs`)
  }
  return {
    id: f.group,
    name: f.cohort,
    sessions: f.sessions,
    time: f.time,
    lastDayToJoin: f.lastDayToJoin,
    price: f.price,
    refund: f.refund,
    booking: f.bookingUrl,
  }
}

export const facts = {
  length: 'six months',
  groupSize: 'six to eight',
  groupMeetingMinutes: 90,
  privateConversationMinutes: 60,
  privateConversationsDuring: 'two',
  delivery: 'online',
  language: 'English',
  base: 'Switzerland',
  places: ['Geneva', 'Bern', 'Zürich'],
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
  request: '/spring-2027/training-request.pdf',
  emailTemplate: '/spring-2027/request-email.txt',
  /** Where a place is paid for */
  join: SHOP_PRODUCT,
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
function formatPrice({ amount, currency }: Group['price']) {
  return amount.toLocaleString('en-GB', {
    style: 'currency',
    currency,
    maximumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  })
}

/** Ready-made phrases, so the copy never retypes a fact */
export const phrases = {
  question: 'Can I stand behind a decision I wouldn’t have made myself?',
  length: capitalise(facts.length),
  groupSize: capitalise(facts.groupSize),
  privateDuring: capitalise(facts.privateConversationsDuring),
  delivery: capitalise(facts.delivery),
  places: facts.places.join(' • '),
  /** The one-line description used in metadata, the hero and the social card */
  programme: `A ${facts.length.replace(' ', '-').replace(/s$/, '')} ${facts.delivery} programme for directors and senior leaders. Work with the same small group on decisions you share with others and still have to answer for.`,
}

/** The group's facts from the shop, with the phrases made of them. */
export async function getGroup() {
  const group = await loadGroup()
  return {
    ...group,
    startsOn: formatDate(group.sessions[0]),
    lastDay: formatDate(group.lastDayToJoin),
    sessionList: group.sessions.map((d) => formatDate(d, 'short')).join(' · '),
    priceText: formatPrice(group.price),
    /** "Six", from the number of meetings */
    meetingCount: capitalise(numberWords[group.sessions.length] ?? String(group.sessions.length)),
  }
}

export type GroupFacts = Awaited<ReturnType<typeof getGroup>>
