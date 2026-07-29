const createMDX = require('@next/mdx')

const withMDX = createMDX({})

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [],
  },
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  reactStrictMode: true,
  experimental: {
    optimizeCss: false,
  },
}

module.exports = withMDX(nextConfig)
