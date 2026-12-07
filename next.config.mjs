/** @type {import('next').NextConfig} */

// LOW_MEMORY_BUILD=1 trades build speed for a smaller memory footprint
// (useful on small machines); production builds on Netlify use the defaults.
const lowMemory = process.env.LOW_MEMORY_BUILD === '1';

const nextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  images: {
    // Optimized at serve time by @netlify/plugin-nextjs (WebP/AVIF + resizing)
    unoptimized: false,
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 100],
  },
  ...(lowMemory && {
    experimental: {
      webpackMemoryOptimizations: true,
      webpackBuildWorker: false,
      cpus: 1,
    },
  }),
};

export default nextConfig;
