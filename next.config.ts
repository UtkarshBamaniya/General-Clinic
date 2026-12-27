import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    loaderFile: './lib/image-loader.ts',
    deviceSizes: [480, 768, 1024, 1344],
    imageSizes: [],
  },
}

export default nextConfig
