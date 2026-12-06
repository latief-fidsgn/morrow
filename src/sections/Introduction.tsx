import { Img } from '../components/Img'
import { Bean, Sparkle, Stamp } from '../components/Ornaments'
import { Reveal } from '../components/Reveal'
import { SectionLabel } from '../components/SectionLabel'
import { photos } from '../data/images'

const pillars = [
  { word: 'Seduh.', title: 'The Ritual', text: 'Hal kecil yang bikin hari biasa terasa sedikit beda.', photo: photos.ritual, card: 'bg-forest text-paper', accent: 'text-clay-soft' },
  { word: 'Singgah.', title: 'The People', text: 'Tempat ketemunya banyak kepala, cerita, dan ide yang beda-beda.', photo: photos.people, card: 'bg-clay text-paper', accent: 'text-paper/80' },
  { word: 'Stay.', title: 'The Pause', text: 'Tarik napas dulu. Stay a little longer, nggak usah buru-buru.', photo: photos.pause, card: 'bg-stone text-forest', accent: 'text-clay-deep' },
]

/** "Cerita": who MORROW is, then the three ideas behind it. */
export function Introduction() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-x-clip py-24 lg:py-32">
      <div className="shell relative">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <SectionLabel index="03" title="Cerita" />
            <h2 id="about-title" data-split className="display mt-5 text-[clamp(2.75rem,6vw,5.5rem)] text-forest">
              Not just another <em className="text-clay">coffee stop.</em>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-charcoal/85">
              MORROW itu tempat buat curious minds, pagi yang pelan, ide yang belum selesai, dan obrolan yang ternyata lebih panjang dari rencana.
            </p>
            <p className="mt-8 max-w-lg font-display text-2xl italic leading-snug text-forest lg:text-3xl">
              “Somewhere between the first sip and the last conversation, selalu ada ruang buat nemu hal baru.”
            </p>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-8">
            <figure className="relative">
              <Stamp className="absolute -left-2 -top-7 z-10 w-24 md:-left-10 md:-top-10 md:w-36" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-linen">
                <div data-parallax="6" className="absolute inset-x-0 -inset-y-[8%]">
                  <Img photo={photos.idea} sizes="(min-width: 1024px) 36vw, 100vw" />
                </div>
              </div>
              <figcaption className="mt-3 flex justify-between gap-4 text-sm text-moss">
                <span>Meja nomor empat, pagi-pagi.</span>
                <a href={photos.idea.credit.url} target="_blank" rel="noopener noreferrer" className="hover:text-forest">
                  Foto: {photos.idea.credit.name}
                </a>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <Bean parallax={60} className="pointer-events-none absolute -left-3 top-[58%] w-9 rotate-[-25deg] text-clay-soft md:w-12 lg:-left-10" />
        <Bean parallax={90} className="pointer-events-none absolute -right-2 top-[52%] w-7 rotate-[30deg] text-stone md:w-10 lg:-right-8" />
        <Sparkle parallax={50} className="pointer-events-none absolute left-[46%] top-[54%] hidden w-8 text-clay lg:block" />
        <ul className="mt-20 grid gap-4 md:grid-cols-3 lg:mt-28 lg:gap-5">
          {pillars.map((p, i) => (
            <li key={p.title} className="flex">
            <Reveal variant="tilt" className={`flex w-full flex-col rounded-[2rem] p-3 ${p.card}`}>
              <div className="aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-charcoal/20">
                <Img photo={p.photo} sizes="(min-width: 768px) 30vw, 100vw" maxWidth={1280} />
              </div>
              <div className="flex flex-1 flex-col p-4 pt-6 lg:p-5 lg:pt-7">
                <p className={`meta font-medium ${p.accent}`}>0{i + 1} · {p.title}</p>
                <h3 className="display mt-3 text-5xl italic">{p.word}</h3>
                <p className="mt-3 leading-relaxed opacity-90">{p.text}</p>
              </div>
            </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
