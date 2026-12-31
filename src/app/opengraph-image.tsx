import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { getGroup, phrases } from '@/lib/facts'

export const alt = `The Conference of the Birds. ${phrases.question} A Land Institute programme.`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpengraphImage() {
  const [group, bold, mark] = await Promise.all([
    getGroup(),
    readFile(join(process.cwd(), 'public/fonts/Calibre-Bold.otf')),
    readFile(join(process.cwd(), 'public/marks/FX8.png')),
  ])
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '68px 78px',
        background: '#f6eedc',
        color: '#362236',
        fontFamily: 'Calibre',
        fontWeight: 700,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: 32,
          letterSpacing: 2,
        }}
      >
        <span>LAND · INSTITUTE</span>
        <span style={{ color: '#a0391b' }}>THE CONFERENCE OF THE BIRDS</span>
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <span style={{ width: 775, fontSize: 82, lineHeight: 0.98 }}>
          {phrases.question}
        </span>
        <img
          width="225"
          height="225"
          src={`data:image/png;base64,${mark.toString('base64')}`}
          alt=""
        />
      </div>
      <span style={{ fontSize: 36 }}>Starts {group.startsOn}</span>
    </div>,
    { ...size, fonts: [{ name: 'Calibre', data: bold, weight: 700 }] },
  )
}
