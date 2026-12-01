import { useState } from 'react'
import type { Photo } from '../config/site'
import { brand } from '../config/site'

interface Props {
  photo: Photo
  sizes?: string
  /** Decorative images get an empty alt and are hidden from assistive tech. */
  decorative?: boolean
  priority?: boolean
  className?: string
}

/**
 * Photo with a graceful fallback: if the remote image cannot load, a sage
 * background with the brand mark is shown instead of a broken-image icon.
 */
export function SmartImage({ photo, sizes = '100vw', decorative, priority, className = '' }: Props) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        className={`img-fallback ${className}`}
        role={decorative ? undefined : 'img'}
        aria-label={decorative ? undefined : photo.alt}
        aria-hidden={decorative || undefined}
      >
        <img src={brand.logoLight} alt="" aria-hidden="true" />
      </div>
    )
  }

  return (
    <img
      className={className}
      src={photo.src}
      srcSet={photo.srcSet}
      sizes={photo.srcSet ? sizes : undefined}
      alt={decorative ? '' : photo.alt}
      aria-hidden={decorative || undefined}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      style={{ objectPosition: photo.position }}
      onError={() => setFailed(true)}
    />
  )
}
