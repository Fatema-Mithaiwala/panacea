import type { NextConfig } from 'next'

const config: NextConfig = {
  reactStrictMode: true,
  // There is another lockfile one folder up. This project is its own root.
  turbopack: { root: import.meta.dirname },
  // Lets phones on the same Wi-Fi open the dev server.
  allowedDevOrigins: ['192.168.1.*'],
  // The development badge covers the bottom left corner on phones.
  devIndicators: false,
  images: { formats: ['image/avif', 'image/webp'] },
}

export default config
