import { ArrowRight, X } from 'lucide-react'
import { useState } from 'react'
import { Img } from '../components/Img'
import { Modal } from '../components/Modal'
import { Reveal } from '../components/Reveal'
import { SectionLabel } from '../components/SectionLabel'
import { articles, type Article } from '../data/journal'

export function Journal() {
  const [open, setOpen] = useState<Article | null>(null)

  return (
    <section id="journal" aria-labelledby="journal-title" className="bg-linen py-24 lg:py-32">
      <div className="shell">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end">
          <Reveal>
            <SectionLabel index="04" title="Morrow Notes" />
            <h2 id="journal-title" data-split className="display mt-5 text-[clamp(2.75rem,6vw,5.5rem)] text-forest">
              Thoughts <em className="text-clay">worth keeping.</em>
            </h2>
          </Reveal>
          <Reveal className="max-w-sm">
            <p className="text-lg leading-relaxed text-charcoal/80">
              Catatan kecil, cerita soal kopi, dan hal-hal yang bikin kami penasaran.
            </p>
          </Reveal>
        </div>

        <ul className="grid gap-4 md:grid-cols-3 lg:gap-5">
          {articles.map((a) => (
            <li key={a.slug} className="flex">
              <Reveal className="w-full">
                <article className="group relative flex h-full flex-col rounded-[2rem] bg-paper p-3">
                  <div className="aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-stone/40">
                    <Img
                      photo={a.photo}
                      sizes="(min-width: 768px) 30vw, 100vw"
                      maxWidth={1280}
                      className="transition-transform duration-[1400ms] ease-editorial group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4 pt-5 lg:p-5">
                    <p className="flex flex-wrap items-center gap-2 text-sm">
                      <span className="rounded-full bg-clay/10 px-3 py-1 font-medium text-clay">{a.category}</span>
                      <span className="text-moss">{a.readingTime}</span>
                    </p>
                    <h3 className="display mt-4 text-3xl text-forest">{a.title}</h3>
                    <p className="mt-3 leading-relaxed text-charcoal/75">{a.excerpt}</p>
                    <button
                      type="button"
                      onClick={() => setOpen(a)}
                      className="mt-auto inline-flex min-h-11 items-center gap-2 pt-5 text-[15px] font-medium text-forest after:absolute after:inset-0 after:content-['']"
                    >
                      <span className="transition-colors group-hover:text-clay">Baca selengkapnya</span>
                      <ArrowRight aria-hidden size={17} strokeWidth={1.75} className="transition-transform duration-300 group-hover:translate-x-1" />
                      <span className="sr-only">: {a.title}</span>
                    </button>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-moss">Contoh tulisan editorial untuk brand fiktif.</p>
      </div>

      <Modal
        open={open !== null}
        onClose={() => setOpen(null)}
        label={open?.title ?? 'Artikel'}
        className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-paper text-charcoal md:m-auto md:h-[min(92dvh,64rem)] md:w-[min(92vw,46rem)] md:rounded-[2rem]"
      >
        {open && (
          <article>
            <div className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-forest/10 bg-paper px-5 md:px-10">
              <p className="meta font-medium text-clay">Morrow Notes · {open.category}</p>
              <button
                type="button"
                onClick={() => setOpen(null)}
                aria-label="Tutup artikel"
                className="-mr-2 flex size-11 items-center justify-center rounded-full text-forest hover:bg-linen"
              >
                <X size={22} strokeWidth={1.5} />
              </button>
            </div>
            <div className="px-5 pb-14 pt-10 md:px-10">
              <p className="text-sm text-moss">{open.readingTime}</p>
              <h2 className="display mt-3 text-[clamp(2.4rem,6vw,4rem)] text-forest">{open.title}</h2>
              <div className="mt-8 aspect-[3/2] overflow-hidden rounded-3xl bg-linen">
                <Img photo={open.photo} sizes="(min-width: 768px) 42rem, 100vw" priority />
              </div>
              <div className="mt-10 space-y-5 text-[17px] leading-[1.75] text-charcoal/90">
                {open.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <p className="mt-12 border-t border-forest/15 pt-4 text-sm text-moss">
                Contoh tulisan untuk konsep fiktif MORROW. Foto —{' '}
                <a href={open.photo.credit.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-forest">
                  {open.photo.credit.name} / Unsplash
                </a>
              </p>
            </div>
          </article>
        )}
      </Modal>
    </section>
  )
}
