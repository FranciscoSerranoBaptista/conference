import { facts, links, phrases } from '@/lib/facts'

/**
 * The programme's group meetings, for the Institute's files site
 * (files.landleadership.org), which reads this list every hour and shows each
 * participant the next meeting with its documents.
 *
 * An id must never change: documents hang on it. A meeting that moves keeps
 * its place in `facts.cohort.sessions`, and so its id.
 */
export const dynamic = 'force-static'

const ordinals = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth']

/** "2027-04-15" at "16:30" in Zürich, with that day's offset. */
function startsAt(day: string): string {
  const time = /^\d{2}:\d{2}/.exec(facts.cohort.time)?.[0]
  if (!time) throw new Error('facts.cohort.time must start with the hour, as 16:30')
  const offset = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Zurich', timeZoneName: 'longOffset' })
    .formatToParts(new Date(`${day}T12:00:00Z`))
    .find((part) => part.type === 'timeZoneName')!
    .value.replace('GMT', '')
  return `${day}T${time}:00${offset}`
}

export function GET() {
  return Response.json({
    version: 1,
    items: facts.cohort.sessions.map((day, i) => ({
      id: `${facts.cohort.name.toLowerCase().replace(/\s+/g, '-')}-meeting-${i + 1}`,
      kind: 'event',
      title: `${ordinals[i]} group meeting`,
      question: phrases.question,
      startsAt: startsAt(day),
      url: `${links.site}/`,
    })),
  })
}
