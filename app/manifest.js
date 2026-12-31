import { profile } from '@/lib/profile.js';

export default function manifest() {
  return {
    name: `${profile.name}, Software QA Engineer`,
    short_name: profile.shortName,
    start_url: '/',
    display: 'standalone',
    background_color: '#e9eaec',
    theme_color: '#111214',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }],
  };
}
