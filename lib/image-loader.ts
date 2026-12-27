import manifest from './image-manifest.json'

type ImageLoaderProps = {
  src: string
  width: number
  quality?: number
}

const availableWidths: Record<string, number[]> = manifest
const optimizedSource = /^\/images\/optimized\/(.+?)(?:-\d+)?\.webp$/i

/**
 * Static-export image loader. Resolves a fallback image from
 * /images/optimized to the pre-built WebP variant closest to the requested
 * width. Sources outside that folder are returned unchanged.
 */
export default function imageLoader({ src, width }: ImageLoaderProps) {
  const match = src.match(optimizedSource)
  if (!match) return src

  const name = match[1]
  const widths = availableWidths[name]
  if (!widths || widths.length === 0) return src

  const target = widths.find((candidate) => candidate >= width) ?? widths[widths.length - 1]

  return `/images/optimized/${name}-${target}.webp`
}
