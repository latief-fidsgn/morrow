import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { Button } from '../components/Button'
import { Img } from '../components/Img'
import { OpenBadge } from '../components/OpenBadge'
import { site } from '../config/site'
import { photos } from '../data/images'
import { menu } from '../data/menu'
import { ease } from '../styles/motion'

const words = ['Seduh.', 'Singgah.', 'Stay.']

/** The room itself, framed in a rounded window, with a "today" card. */
export function Hero() {
  return (
    <>
      <section id="top" aria-labelledby="hero-title" className="bg-forest p-2 pt-[4.5rem] md:p-3 md:pt-[4.5rem]">
        <div className="relative flex min-h-[calc(100svh-5.25rem)] flex-col justify-end overflow-hidden rounded-[2rem] bg-charcoal text-paper md:rounded-[2.5rem]">
          <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 2.2, ease }}>
            <div data-hero-photo className="h-full">
              <Img photo={photos.bar} priority sizes="100vw" maxWidth={2000} className="object-[50%_60%]" />
            </div>
          </motion.div>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/50 to-charcoal/15" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-charcoal/75 via-charcoal/25 to-transparent" />

          <div className="relative grid gap-8 p-6 pb-8 md:p-10 lg:grid-cols-12 lg:items-end lg:p-14">
            <div data-hero-copy className="lg:col-span-8">
              <OpenBadge />
              <h1 id="hero-title" className="display mt-6 text-[clamp(3.75rem,10vw,9.5rem)] leading-[0.9]">
                {words.map((w, i) => (
                  <span key={w}>
                    <motion.span
                      className={`inline-block pr-[0.06em] ${i === 2 ? 'italic text-clay-soft' : ''}`}
                      initial={{ opacity: 0, y: '0.35em' }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1, ease, delay: 0.1 + i * 0.12 }}
                    >
                      {w}
                    </motion.span>{' '}
                  </span>
                ))}
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-paper/90">
                Kopi yang diseduh pelan, tempat yang bikin betah, dan ruang buat semua hal <em>in between</em>.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="#menu">Lihat menu</Button>
                <Button href={site.mapsUrl} variant="outline-light" icon={<MapPin aria-hidden size={17} strokeWidth={1.75} />}>
                  Petunjuk arah
                </Button>
              </div>
            </div>

            <motion.aside
              aria-label="Info hari ini"
              className="hidden rounded-3xl bg-paper p-6 text-forest lg:col-span-4 lg:block"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 0.6 }}
            >
              <p className="meta font-medium text-clay">Mampir hari ini</p>
              <p className="display mt-3 text-3xl">{site.tagline}</p>
              <dl className="mt-5 space-y-1.5 border-t border-forest/15 pt-4 text-sm">
                {site.hours.map((h) => (
                  <div key={h.label} className="flex justify-between gap-4">
                    <dt>{h.label}</dt>
                    <dd className="font-mono">{h.time}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm text-moss">{site.address.street}, {site.address.city}</p>
            </motion.aside>
          </div>

          <a
            href={photos.bar.credit.url}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute right-5 top-5 rounded-full bg-charcoal/40 px-3 py-1 text-xs text-paper/80 backdrop-blur-sm hover:text-paper md:right-8 md:top-8"
          >
            Foto: {photos.bar.credit.name}
          </a>
        </div>
      </section>

      {/* Running strip of what's on the bar today. */}
      <div aria-hidden className="overflow-hidden bg-clay py-3.5 text-paper">
        <div data-marquee className="flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center">
              {[...menu.map((m) => m.name), 'Slow mornings', 'Unfinished ideas'].map((name) => (
                <li key={name} className="flex items-center gap-8 pr-8 font-display text-2xl italic">
                  {name}
                  <span className="size-2 rounded-full bg-paper/70" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </>
  )
}
