import { AnimatePresence, LayoutGroup } from 'framer-motion'
import { X } from 'lucide-react'
import { useState } from 'react'
import { Button } from '../components/Button'
import { MenuItem } from '../components/MenuItem'
import { Modal } from '../components/Modal'
import { Reveal } from '../components/Reveal'
import { Sparkle, Squiggle } from '../components/Ornaments'
import { SectionLabel } from '../components/SectionLabel'
import { formatPrice, menu, menuExtras, menuFilters, type MenuFilter } from '../data/menu'

export function Menu() {
  const [filter, setFilter] = useState<MenuFilter>('All')
  const [cardOpen, setCardOpen] = useState(false)
  const items = menu.filter((m) => filter === 'All' || m.category === filter)
  const count = (f: MenuFilter) => menu.filter((m) => f === 'All' || m.category === f).length

  return (
    <section id="menu" aria-labelledby="menu-title" className="relative overflow-x-clip bg-linen py-24 lg:py-32">
      <Sparkle parallax={40} className="pointer-events-none absolute right-[6%] top-16 w-10 text-clay/80 lg:w-14" />
      <div className="shell">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionLabel index="01" title="Menu" />
            <h2 id="menu-title" data-split className="display mt-5 text-[clamp(2.75rem,6vw,5.5rem)] text-forest">
              Good things, <em className="text-clay">made thoughtfully.</em>
            </h2>
            <Squiggle className="mt-3 w-40 text-clay lg:w-52" />
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-charcoal/80">
              Kopi dan minuman favorit yang dibuat dengan teliti, buat nemenin ritual harianmu.
            </p>
          </Reveal>
          <Reveal className="shrink-0">
            <div role="group" aria-label="Filter menu berdasarkan kategori" className="flex flex-wrap gap-2">
              {menuFilters.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  aria-pressed={filter === f.key}
                  onClick={() => setFilter(f.key)}
                  className={`flex min-h-11 items-center gap-2 rounded-full border px-4 text-[15px] sm:px-5 font-medium transition-colors ${
                    filter === f.key
                      ? 'border-forest bg-forest text-paper'
                      : 'border-forest/25 text-forest hover:border-forest'
                  }`}
                >
                  {f.label}
                  <span className={`font-mono text-xs ${filter === f.key ? 'text-clay-soft' : 'text-moss'}`}>{count(f.key)}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <p className="sr-only" aria-live="polite">
          Menampilkan {items.length} minuman
        </p>

        <LayoutGroup>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-5">
            <AnimatePresence mode="popLayout" initial={false}>
              {items.map((item) => (
                <MenuItem key={item.name} item={item} />
              ))}
            </AnimatePresence>
          </div>
        </LayoutGroup>

        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl bg-paper p-6 md:flex-row md:items-center md:px-8">
          <p className="text-charcoal/80">
            Harga dalam Rupiah. Semua minuman bisa <em className="font-display text-lg text-forest">hot or iced</em>, tinggal bilang aja.
          </p>
          <Button variant="outline" onClick={() => setCardOpen(true)}>
            Lihat menu lengkap
          </Button>
        </div>
      </div>

      <Modal
        open={cardOpen}
        onClose={() => setCardOpen(false)}
        label="Menu lengkap MORROW"
        className="m-auto max-h-[92dvh] w-[min(92vw,40rem)] overflow-y-auto rounded-3xl bg-paper text-charcoal"
      >
        <div className="p-6 md:p-10">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="meta font-medium text-clay">Menu lengkap</p>
              <p className="display mt-3 text-5xl text-forest">Hari ini di morrow.</p>
            </div>
            <button
              type="button"
              onClick={() => setCardOpen(false)}
              aria-label="Tutup menu"
              className="-mr-2 -mt-2 flex size-11 shrink-0 items-center justify-center rounded-full text-forest hover:bg-linen"
            >
              <X size={22} strokeWidth={1.5} />
            </button>
          </div>

          {(['Coffee', 'Non-Coffee'] as const).map((cat) => (
            <div key={cat} className="mt-10">
              <h3 className="meta border-b border-forest/20 pb-2 text-forest">{cat}</h3>
              <ul>
                {menu.filter((m) => m.category === cat).map((m) => (
                  <li key={m.name} className="border-b border-forest/10 py-4">
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-2xl text-forest">{m.name}</span>
                      <span aria-hidden className="flex-1 border-b border-dotted border-forest/30" />
                      <span className="font-mono text-sm text-clay">{formatPrice(m.price)}</span>
                    </div>
                    <p className="mt-1 text-sm text-charcoal/75">{m.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="mt-10">
            <h3 className="meta border-b border-forest/20 pb-2 text-forest">Make it yours</h3>
            <ul className="mt-2">
              {menuExtras.map((x) => (
                <li key={x.name} className="flex items-baseline gap-3 py-2 text-sm">
                  <span>{x.name}</span>
                  <span aria-hidden className="flex-1 border-b border-dotted border-forest/30" />
                  <span className="font-mono">{x.price ? `+${formatPrice(x.price)}` : formatPrice(0)}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="meta mt-10 text-moss">Contoh menu untuk brand fiktif (portfolio).</p>
        </div>
      </Modal>
    </section>
  )
}
