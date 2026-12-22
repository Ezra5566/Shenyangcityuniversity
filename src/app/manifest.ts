import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Shenyang City University - International Student Portal',
    short_name: 'SYCU',
    description:
      'Shenyang City University International Student Portal — programmes, admissions and campus life in Shenyang, China.',
    start_url: '/',
    display: 'standalone',
    lang: 'en',
    background_color: '#f6f2e9',
    theme_color: '#203276',
    icons: [
      {
        src: '/icons/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icons/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/icons/icon-maskable-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}
