import { site } from '@/data/site';

export default function manifest() {
  return {
    name: site.name,
    short_name: 'Velvron',
    description: site.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#070509',
    theme_color: '#070509',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/assets/Logo.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
