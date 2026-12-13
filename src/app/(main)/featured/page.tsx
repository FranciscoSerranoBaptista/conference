import type { Metadata } from 'next'
import { ConferencePage } from '@/components/ConferenceComponents'
import { links, phrases } from '@/lib/facts'

const images = [
  {
    url: new URL('/featured-conference.png', links.site).href,
    width: 1440,
    height: 810,
    alt: `The Conference of the Birds. ${phrases.question}`,
  },
]

export const metadata: Metadata = {
  title: phrases.question,
  description: phrases.programme,
  alternates: { canonical: links.site },
  robots: { index: false, follow: true },
  openGraph: {
    type: 'website',
    url: new URL('/featured', links.site).href,
    title: 'The Conference of the Birds',
    description: `${phrases.question} ${phrases.programme}`,
    images,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Conference of the Birds',
    description: phrases.programme,
    images,
  },
}

export default ConferencePage
