import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

// Social share preview (WhatsApp, Facebook, X, LinkedIn) for every page without its own image
export const alt = 'Janatha Motors (Pvt) Ltd – Your trusted spare parts partner since 1978';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  const logo = await readFile(join(process.cwd(), 'public/logo.png'), 'base64');

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #0B0E14 0%, #1A0F12 55%, #3A0B0E 100%)',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          <div
            style={{
              display: 'flex',
              width: 132,
              height: 132,
              borderRadius: 28,
              background: 'white',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <img src={`data:image/png;base64,${logo}`} width={112} height={93} alt="" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 30, color: '#FF6B6B', fontWeight: 700, letterSpacing: 4 }}>
              SINCE 1978 · COLOMBO 10
            </div>
            <div style={{ fontSize: 40, color: '#D1D5DB', marginTop: 6 }}>Panchikawatta, Sri Lanka</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05 }}>Janatha Motors (Pvt) Ltd</div>
          <div style={{ fontSize: 40, color: '#E5E7EB', marginTop: 18 }}>
            Your trusted spare parts partner – genuine Perodua &amp; Proton parts
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 24, fontSize: 30, color: '#D1D5DB' }}>
          <div
            style={{
              display: 'flex',
              padding: '10px 22px',
              borderRadius: 14,
              background: '#E51D24',
              color: 'white',
              fontWeight: 700,
            }}
          >
            Island-wide delivery
          </div>
          <div style={{ display: 'flex' }}>Call 071 319 0234 · WhatsApp 076 132 1950</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
