import { MapPin } from 'lucide-react'
import { Button } from '../components/Button'
import { Img } from '../components/Img'
import { Reveal } from '../components/Reveal'
import { Rings } from '../components/Rings'
import { site, whatsappUrl } from '../config/site'
import { photos } from '../data/images'

/** Closing call to action: a rounded terracotta block. */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="pb-24 lg:pb-32">
      <div className="shell">
        <Reveal>
          <div className="relative grid gap-10 overflow-hidden rounded-[2.5rem] bg-clay p-4 text-paper md:grid-cols-12 md:items-center md:p-5 lg:gap-8">
            <Rings ripple className="pointer-events-none absolute -left-[22rem] -top-[22rem] w-[44rem] text-paper/[0.07]" />
            <div className="relative p-4 pt-8 md:col-span-7 md:p-8 lg:p-14">
              <h2 id="contact-title" data-split className="display text-[clamp(3rem,7vw,6.5rem)]">
                Make room <em className="text-linen">for something good.</em>
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-paper/90">
                Kopi favoritmu berikutnya mungkin lebih dekat dari yang kamu kira.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button href={site.mapsUrl} variant="light" icon={<MapPin aria-hidden size={17} strokeWidth={1.75} />}>
                  Petunjuk arah
                </Button>
                <Button href={whatsappUrl} variant="outline-light">Say hello</Button>
              </div>
            </div>
            <figure className="relative md:col-span-5">
              <div className="aspect-[4/5] overflow-hidden rounded-[2rem] bg-clay-deep md:aspect-[3/4]">
                <Img photo={photos.closing} sizes="(min-width: 768px) 38vw, 100vw" maxWidth={1280} />
              </div>
              <figcaption className="absolute bottom-3 right-3 rounded-full bg-paper/95 px-3.5 py-1.5 text-sm text-forest">
                <a href={photos.closing.credit.url} target="_blank" rel="noopener noreferrer" className="hover:text-clay">
                  Foto: {photos.closing.credit.name}
                </a>
              </figcaption>
            </figure>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
