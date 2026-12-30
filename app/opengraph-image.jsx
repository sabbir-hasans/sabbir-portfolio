import { ImageResponse } from 'next/og';
import { profile } from '@/lib/profile.js';

// The picture that LinkedIn, WhatsApp and Facebook show for a shared link
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = `${profile.name}, Software QA Engineer`;

export default function Image() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, background: '#4357ad', color: '#ffffff' }}>
      <div style={{ fontSize: 104, letterSpacing: -4 }}>{profile.name}</div>
      <div style={{ fontSize: 44, marginTop: 20 }}>{profile.role}</div>
      <div style={{ display: 'flex', gap: 16, marginTop: 64 }}>
        <div style={{ width: 88, height: 88, background: '#f3d88f' }} />
        <div style={{ width: 88, height: 88, background: '#f0a581', borderRadius: 44 }} />
        <div style={{ width: 88, height: 88, background: '#9fd1e6', borderTopRightRadius: 88 }} />
        <div style={{ width: 88, height: 88, background: '#f2b6c5' }} />
        <div style={{ width: 88, height: 88, background: '#93cfb4', borderRadius: 44 }} />
      </div>
    </div>,
    size,
  );
}
