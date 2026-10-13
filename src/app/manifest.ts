import type { MetadataRoute } from 'next';
import { DEFAULT_DESCRIPTION, LEGAL_NAME, SITE_NAME } from '@/lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: LEGAL_NAME,
    short_name: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    start_url: '/',
    display: 'standalone',
    background_color: '#0B0E14',
    theme_color: '#E51D24',
    icons: [{ src: '/logo.png', sizes: '384x319', type: 'image/png' }],
  };
}
