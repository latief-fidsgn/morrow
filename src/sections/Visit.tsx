import { AtSign, Clock, MapPin, MessageCircle, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button } from '../components/Button'
import { OpenBadge } from '../components/OpenBadge'
import { Reveal } from '../components/Reveal'
import { SectionLabel } from '../components/SectionLabel'
import { fullAddress, site, whatsappUrl } from '../config/site'

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const
const icon = { 'aria-hidden': true, size: 18, strokeWidth: 1.75 } as const

function Card({ title, icon, children }: { title: string; icon: ReactNode; children: ReactNode }) {
  return (
    <div className="rounded-3xl bg-linen p-6">
      <h3 className="flex items-center gap-2.5 text-sm font-medium text-clay">
        {icon}
        {title}
      </h3>
      <div className="mt-3 text-forest">{children}</div>
    </div>
  )
}

export function Visit() {
  const { address, hours, phone, instagram } = site
  return (
    <section id="visit" aria-labelledby="visit-title" className="py-24 lg:py-32">
      <div className="shell">
        <Reveal className="mb-12 lg:mb-16">
          <SectionLabel index="05" title="Kunjungi" />
          <h2 id="visit-title" data-split className="display mt-5 text-[clamp(2.75rem,6vw,5.5rem)] text-forest">
            We’ll leave a <em className="text-clay">seat for you.</em>
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-charcoal/80">
            Mampir buat ngopi, stay buat ngobrol. Kami ada di tengah kota {address.city}.
          </p>
        </Reveal>

        <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          <Reveal className="grid content-start gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-5">
            <Card title="Alamat" icon={<MapPin {...icon} />}>
              <address className="text-lg not-italic leading-snug">
                {address.street}
                <br />
                {address.city}, {address.region}
              </address>
              <Button href={site.mapsUrl} className="mt-5">Petunjuk arah</Button>
            </Card>
            <Card title="Jam buka" icon={<Clock {...icon} />}>
              <OpenBadge tone="dark" />
              <dl className="mt-4 space-y-1.5">
                {hours.map((h) => (
                  <div key={h.label} className="flex justify-between gap-4">
                    <dt>{h.label}</dt>
                    <dd className="font-mono text-sm">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </Card>
            <Card title="Say hello" icon={<MessageCircle {...icon} />}>
              <ul className="space-y-2">
                <li>
                  <a href={whatsappUrl} {...ext} className="inline-flex min-h-11 items-center gap-2.5 hover:text-clay">
                    <MessageCircle {...icon} /> Chat via WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
                <li>
                  <a href={`tel:${phone.tel}`} className="inline-flex min-h-11 items-center gap-2.5 hover:text-clay">
                    <Phone {...icon} /> {phone.display}
                  </a>
                </li>
                <li>
                  <a href={instagram.url} {...ext} className="inline-flex min-h-11 items-center gap-2.5 hover:text-clay">
                    <AtSign {...icon} /> {instagram.handle}<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              </ul>
            </Card>
          </Reveal>

          <Reveal className="lg:col-span-7">
            <div className="h-[24rem] overflow-hidden rounded-[2rem] bg-linen sm:h-[30rem] lg:h-full lg:min-h-[36rem]">
              <iframe
                title={`Peta lokasi: ${fullAddress}`}
                src={site.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 grayscale-[35%]"
              />
            </div>
          </Reveal>
        </div>

        {site.isDemo && (
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-moss">
            <strong className="font-medium text-forest">Data demo.</strong> MORROW adalah konsep fiktif untuk portfolio. Alamat, jam buka, nomor telepon, dan akun sosialnya placeholder — bukan kafe yang benar-benar beroperasi.
          </p>
        )}
      </div>
    </section>
  )
}
