import { getGroup, links, phrases } from '@/lib/facts'

/**
 * The programme's group meetings, for the Institute's files site
 * (files.landleadership.org), which reads this list every hour and shows each
 * participant the next meeting with its documents.
 *
 * An id must never change: documents hang on it. A meeting that moves keeps
 * its place in the shop's list of meetings, and so its id.
 */
export const dynamic = 'force-static'

const ordinals = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth']

/** "2027-04-15" at "16:30" in Zürich, with that day's offset. */
function startsAt(day: string, time: string): string {
  const offset = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Zurich', timeZoneName: 'longOffset' })
    .formatToParts(new Date(`${day}T12:00:00Z`))
    .find((part) => part.type === 'timeZoneName')!
    .value.replace('GMT', '')
  return `${day}T${time}:00${offset}`
}

export async function GET() {
  const group = await getGroup()
  const time = group.time.slice(0, 5)
  return Response.json({
    version: 1,
    items: group.sessions.map((day, i) => ({
      id: `${group.id}-meeting-${i + 1}`,
      kind: 'event',
      title: `${ordinals[i]} group meeting`,
      question: phrases.question,
      startsAt: startsAt(day, time),
      url: `${links.site}/`,
    })),
  })
}
