import { photoUrl, type Photo } from '../data/images'

const WIDTHS = [400, 640, 960, 1280, 1600, 2000]

type Props = {
  photo: Photo
  /** Rendered width hint for the browser, e.g. "(min-width: 1024px) 40vw, 100vw". */
  sizes: string
  className?: string
  priority?: boolean
  maxWidth?: number
}

/** Responsive Unsplash image: srcset, intrinsic size (no layout shift), lazy unless priority. */
export function Img({ photo, sizes, className = '', priority = false, maxWidth = 1600 }: Props) {
  const widths = WIDTHS.filter((w) => w <= maxWidth)
  return (
    <img
      src={photoUrl(photo, 960)}
      srcSet={widths.map((w) => `${photoUrl(photo, w)} ${w}w`).join(', ')}
      sizes={sizes}
      alt={photo.alt}
      width={photo.w}
      height={photo.h}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      className={`h-full w-full object-cover ${className}`}
    />
  )
}
