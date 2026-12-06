import { ImageGallery } from '../components/ImageGallery'
import { Reveal } from '../components/Reveal'
import { Rings } from '../components/Rings'
import { SectionLabel } from '../components/SectionLabel'
import { gallery } from '../data/gallery'

export function Space() {
  return (
    <section id="space" aria-labelledby="space-title" className="relative overflow-hidden bg-forest py-24 text-paper lg:py-32">
      <Rings ripple className="pointer-events-none absolute -right-48 -top-56 w-[34rem] text-paper/[0.06] lg:-right-32 lg:w-[44rem]" />
      <div className="shell relative">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end">
          <Reveal>
            <SectionLabel index="02" title="Space" tone="light" />
            <h2 id="space-title" data-split className="display mt-5 text-[clamp(2.75rem,6vw,5.5rem)]">
              Room for ideas, <em className="text-clay-soft">space to breathe.</em>
            </h2>
          </Reveal>
          <Reveal className="max-w-sm">
            <p className="text-lg leading-relaxed text-paper/80">
              Buat kerja, ketemu teman, bikin sesuatu, atau sekadar menikmati momen. Tap fotonya buat lihat lebih dekat.
            </p>
          </Reveal>
        </div>

        <ImageGallery items={gallery} />
      </div>
    </section>
  )
}
