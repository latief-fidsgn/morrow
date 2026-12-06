import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { photoUrl } from '../data/images'
import type { GalleryItem } from '../data/gallery'
import { Img } from './Img'
import { Modal } from './Modal'
import { Reveal } from './Reveal'

/** Asymmetric gallery + lightbox (arrow keys, Escape, swipe, backdrop click). */
export function ImageGallery({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState<number | null>(null)
  const touchX = useRef(0)
  const step = (d: number) => setActive((i) => (i === null ? i : (i + d + items.length) % items.length))
  const current = active === null ? null : items[active]

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-12 md:auto-rows-[15rem] md:gap-4 lg:auto-rows-[19rem] lg:gap-5">
        {items.map((item, i) => (
          <li key={item.caption} className={item.span}>
            <Reveal variant="clip" className="h-full">
              <button
                type="button"
                onClick={() => setActive(i)}
                className="group relative block h-full w-full overflow-hidden rounded-[1.75rem] bg-charcoal"
                aria-label={`Buka foto: ${item.caption}`}
              >
                <div data-parallax="6" className="absolute inset-x-0 -inset-y-[8%]">
                  <Img
                    photo={item.photo}
                    sizes="(min-width: 1024px) 50vw, (min-width: 768px) 55vw, 100vw"
                    className="transition-transform duration-[1400ms] ease-editorial group-hover:scale-[1.04]"
                  />
                </div>
                <span className="absolute bottom-3 left-3 flex items-center gap-2 whitespace-nowrap rounded-full bg-paper/95 px-3 py-1.5 text-xs font-medium sm:px-3.5 sm:text-sm text-forest">
                  <span className="font-mono text-xs text-clay">{String(i + 1).padStart(2, '0')}</span>
                  {item.caption}
                </span>
              </button>
            </Reveal>
          </li>
        ))}
      </ul>

      <Modal
        open={current !== null}
        onClose={() => setActive(null)}
        label="Galeri foto"
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-charcoal text-paper"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
      >
        {current && active !== null && (
          <div
            className="flex h-full flex-col"
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - touchX.current
              if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1)
            }}
          >
            <div className="shell flex h-16 shrink-0 items-center justify-between">
              <p className="meta text-stone" aria-live="polite">
                {String(active + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')} — {current.caption}
              </p>
              <button type="button" onClick={() => setActive(null)} aria-label="Tutup galeri" className="-mr-2 flex h-11 w-11 items-center justify-center">
                <X size={22} strokeWidth={1.25} />
              </button>
            </div>
            <div className="flex min-h-0 flex-1 items-center justify-center px-4 md:px-20">
              <img
                key={current.photo.id}
                src={photoUrl(current.photo, 1600)}
                srcSet={`${photoUrl(current.photo, 960)} 960w, ${photoUrl(current.photo, 1600)} 1600w, ${photoUrl(current.photo, 2200)} 2200w`}
                sizes="90vw"
                alt={current.photo.alt}
                width={current.photo.w}
                height={current.photo.h}
                className="max-h-full w-auto max-w-full rounded-2xl object-contain"
              />
            </div>
            <div className="shell flex h-20 shrink-0 items-center justify-between gap-4">
              <button type="button" onClick={() => step(-1)} aria-label="Foto sebelumnya" className="flex size-12 items-center justify-center rounded-full border border-paper/30 hover:bg-paper hover:text-charcoal">
                <ArrowLeft size={18} strokeWidth={1.25} />
              </button>
              <a href={current.photo.credit.url} target="_blank" rel="noopener noreferrer" className="meta text-center text-stone hover:text-paper">
                Foto — {current.photo.credit.name} / Unsplash
              </a>
              <button type="button" onClick={() => step(1)} aria-label="Foto berikutnya" className="flex size-12 items-center justify-center rounded-full border border-paper/30 hover:bg-paper hover:text-charcoal">
                <ArrowRight size={18} strokeWidth={1.25} />
              </button>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}
