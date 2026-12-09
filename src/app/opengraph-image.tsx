import { ImageResponse } from 'next/og'

import { phrases } from '@/lib/facts'

export const alt =
  'The Conference of the Birds. Lead without carrying it all. A Land Institute programme.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/** The social card, in the Institute's look. The start date comes from the facts module. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#f4f2ee',
          color: '#000000',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: 24,
            letterSpacing: 6,
            color: '#5020d6',
            textTransform: 'uppercase',
          }}
        >
          The Conference of the Birds
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            fontSize: 92,
            fontWeight: 700,
            letterSpacing: 6,
            lineHeight: 1.02,
            textTransform: 'uppercase',
          }}
        >
          <span>Lead without</span>
          <span>carrying it all.</span>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            fontSize: 28,
          }}
        >
          <span>{`Starts ${phrases.startsOn}`}</span>
          <span style={{ display: 'flex', alignItems: 'center', fontWeight: 700, letterSpacing: 4 }}>
            LAND\INSTITUTE
            <span
              style={{
                width: 12,
                height: 12,
                marginLeft: 4,
                borderRadius: 6,
                background: '#5020d6',
              }}
            />
          </span>
        </div>
      </div>
    ),
    size,
  )
}
