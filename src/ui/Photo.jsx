import { unsplashId } from '../data/images'

const at = (src, w) => src.replace(/w=\d+/, `w=${w}`)

/** <img> that fills its box. Unsplash photos get a srcset, so phones download small files. */
export default function Photo({ src, alt = '', sizes = '100vw', priority = false, className, style }) {
  const stock = unsplashId(src)
  return (
    <img
      src={src}
      srcSet={stock ? [640, 1080, 1600, 2400].map((w) => `${at(src, w)} ${w}w`).join(', ') : undefined}
      sizes={stock ? sizes : undefined}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      draggable={false}
      className={className}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', ...style }}
    />
  )
}
