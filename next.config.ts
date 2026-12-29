import type { NextConfig } from 'next';

// Used again when the other pages are turned on:
// const PAGES = 'about|awards|communities|contact|delhi-ncr-queens|event|events|insights|lexai-summit|markai-summit|media|partner|privacy|terms|tickets';

const config: NextConfig = {
  turbopack: { root: __dirname },
  images: { remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }], qualities: [70, 75] },
  // Addresses of the old HTML site keep working
  redirects: async () => [
    { source: '/index.html', destination: '/', permanent: true }
    // { source: `/:page(${PAGES}).html`, destination: '/:page', permanent: true },
  ]
};

export default config;
