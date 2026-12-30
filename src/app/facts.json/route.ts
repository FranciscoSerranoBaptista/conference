import { cohortId, facts, links } from '@/lib/facts'

/**
 * The facts the Institute's shop (shop.landleadership.org) copies: it shows
 * them, prints them on receipts and refuses to sell when its price differs.
 * The shop checks every field, so a change of shape needs a new version there.
 */
export const dynamic = 'force-static'

export function GET() {
  return Response.json({
    version: 1,
    group: cohortId,
    programme: 'The Conference of the Birds',
    cohort: facts.cohort.name,
    sessions: facts.cohort.sessions,
    time: facts.cohort.time,
    lastDayToJoin: facts.cohort.lastDayToJoin,
    price: facts.price,
    refund: facts.refund,
    siteUrl: `${links.site}/`,
    bookingUrl: links.booking,
  })
}
