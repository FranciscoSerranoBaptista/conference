import { type Metadata } from 'next'

import { links, phrases } from '@/lib/facts'
import { APPEARANCE_SCRIPT } from '@/lib/appearance'
import '@/styles/tailwind.css'

export const metadata: Metadata = {
  metadataBase: new URL(links.site),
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
    <html lang="en" data-appearance="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: APPEARANCE_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
