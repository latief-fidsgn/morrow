import { fullAddress, nav, site, whatsappUrl } from '../config/site'
import { photos } from '../data/images'
import { Wordmark } from './Wordmark'

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const
const YEAR = new Date().getFullYear()
const credits = [...new Map(Object.values(photos).map((p) => [p.credit.name, p.credit.url])).entries()]

export function Footer() {
  return (
    <footer className="rounded-t-[2.5rem] bg-forest pt-20 text-stone">
      <div className="shell">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-12 lg:gap-x-8">
          <p className="col-span-2 font-display text-3xl leading-tight text-paper md:col-span-12 lg:col-span-4 lg:text-4xl">
            {site.statement}
          </p>
          <nav aria-label="Footer" className="md:col-span-3 lg:col-span-2 lg:col-start-6">
            <p className="meta mb-4 text-clay-soft">Jelajahi</p>
            <ul className="space-y-2">
              {nav.map((n) => (
                <li key={n.href}><a href={n.href} className="hover:text-paper">{n.label}</a></li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3 lg:col-span-2">
            <p className="meta mb-4 text-clay-soft">Ikuti</p>
            <ul className="space-y-2">
              <li><a href={site.instagram.url} {...ext} className="hover:text-paper">Instagram</a></li>
              <li><a href={whatsappUrl} {...ext} className="hover:text-paper">WhatsApp</a></li>
              <li><a href={site.mapsUrl} {...ext} className="hover:text-paper">Petunjuk arah</a></li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-6 lg:col-span-3 lg:col-start-10">
            <p className="meta mb-4 text-clay-soft">Kunjungi</p>
            <address className="not-italic leading-relaxed">{fullAddress}</address>
            <ul className="mt-4 space-y-1 text-sm">
              {site.hours.map((h) => (
                <li key={h.label} className="flex justify-between gap-4">
                  <span>{h.label}</span>
                  <span className="font-mono">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p aria-hidden data-wordmark className="mt-20 select-none whitespace-nowrap text-[min(32vw,30rem)] text-paper lg:mt-24">
          <Wordmark className="block -ml-[0.04em] leading-[0.8]" />
        </p>

        <div className="mt-8 flex flex-col gap-6 border-t border-paper/15 py-8 md:flex-row md:items-start md:justify-between">
          <p className="font-display text-xl italic text-paper">Stay curious. Stay awhile.</p>
          <details className="meta max-w-md text-stone md:text-right">
            <summary className="cursor-pointer list-none hover:text-paper">Kredit foto ↓</summary>
            <p className="mt-3 normal-case tracking-normal">
              Semua foto dari Unsplash:{' '}
              {credits.map(([name, url], i) => (
                <span key={name}>
                  <a href={url} {...ext} className="underline underline-offset-2 hover:text-paper">{name}</a>
                  {i < credits.length - 1 && ', '}
                </span>
              ))}
              .
            </p>
          </details>
          <div className="flex flex-col items-start gap-2 md:items-end">
            <p className="flex flex-wrap items-center gap-x-2 text-sm">
              Brewed &amp; built by
              <a
                href="https://www.instagram.com/latief.fi/"
                {...ext}
                className="inline-flex items-center gap-1.5 text-paper transition-colors hover:text-clay-soft"
              >
                <span className="font-display text-xl italic">Latief</span>
                <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
                </svg>
                <span className="sr-only"> di Instagram (opens in a new tab)</span>
              </a>
              <span aria-hidden className="size-1 rounded-full bg-clay-soft" />
              <span>© {YEAR}</span>
            </p>
            <p className="meta">MORROW · Konsep portfolio fiktif</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
