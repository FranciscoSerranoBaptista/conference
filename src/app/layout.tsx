import { type Metadata } from 'next'

import '@/styles/tailwind.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://conference.landleadership.org'),
  title: {
    template: '%s',
    default: 'The Conference of the Birds | A Land Institute programme',
  },
  description:
    'A six-month online peer group for directors and senior leaders learning to remain accountable without holding everything themselves.',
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
