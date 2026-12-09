import { type Metadata } from 'next'

import { phrases } from '@/lib/facts'
import '@/styles/tailwind.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://conference.landleadership.org'),
  title: {
    template: '%s',
    default: 'The Conference of the Birds | A Land Institute programme',
  },
  description: phrases.programme,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
