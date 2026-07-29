import { type Metadata } from 'next'

import '@/styles/tailwind.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://conference.franciscobaptista.com'),
  title: {
    template: '%s',
    default: 'Conference of the Birds | Executive Peer Group for Directors',
  },
  description:
    'A six-month online peer group for directors and senior leaders learning to remain accountable without holding everything themselves.',
  icons: {
    icon: '/brand/assets/fbec-mark.png',
    apple: '/brand/assets/fbec-mark.png',
  },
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
