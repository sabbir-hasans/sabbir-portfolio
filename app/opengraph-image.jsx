import { ImageResponse } from 'next/og';
import { profile } from '@/lib/profile.js';

// The picture that LinkedIn, WhatsApp and Facebook show for a shared link
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = `${profile.name}, Software QA Engineer`;

const bars = [[0, 300], [300, 260], [560, 160], [720, 320]];

export default function Image() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, background: '#e9eaec', color: '#111214' }}>
      <div style={{ fontSize: 108, letterSpacing: -5 }}>{profile.name}</div>
      <div style={{ fontSize: 40, marginTop: 20 }}>{profile.role}</div>
      <div style={{ display: 'flex', flexDirection: 'column', marginTop: 64, paddingBottom: 20, borderBottom: '3px solid #111214' }}>
        {bars.map(([left, width], i) => (
          <div key={left} style={{ width, height: 20, marginLeft: left, marginTop: 14, background: i === bars.length - 1 ? '#ff4f00' : '#111214' }} />
        ))}
      </div>
    </div>,
    size,
  );
}
