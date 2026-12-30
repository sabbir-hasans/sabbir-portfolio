import { profile } from '@/lib/profile.js';

export default function manifest() {
  return {
    name: `${profile.name}, Software QA Engineer`,
    short_name: 'Sabbir Hasan',
    start_url: '/',
    display: 'standalone',
    background_color: '#4357ad',
    theme_color: '#4357ad',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }],
  };
}
