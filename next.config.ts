import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'ajaythorat.com',
        port: '',
        pathname: '/**',
      },
    ],
    formats: ['image/webp'],
    qualities: [75, 85],
  },
  // Enable strict mode for better SEO
  reactStrictMode: true,
  // Compiler optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
}

export default nextConfig
