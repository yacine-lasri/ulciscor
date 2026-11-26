import { imageProps } from '../lib/format'

/**
 * Image with a fixed aspect-ratio frame (prevents layout shift).
 * `priority` marks the LCP candidate; everything else lazy-loads.
 */
export default function Img({ src, alt = '', ratio = '3/4', sizes = '100vw', priority = false, className = '', imgClassName = '', widths }) {
  return (
    <div className={`relative overflow-hidden bg-paper ${className}`} style={ratio ? { aspectRatio: ratio } : undefined}>
      <img
        {...imageProps(src, widths)}
        sizes={sizes}
        alt={alt}
        loading={priority ? undefined : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  )
}
