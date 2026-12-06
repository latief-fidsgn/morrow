import { useEffect, useState } from 'react'
import { site } from '../config/site'
import { nowIn, openStatus } from '../lib/openStatus'

const read = () => {
  const { day, minutes } = nowIn(site.timeZone)
  return openStatus(site.hours, day, minutes)
}

/** Live "Lagi buka / Lagi tutup" pill, from the configured hours in Jakarta time. Refreshes every minute. */
export function OpenBadge({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const [status, setStatus] = useState(read)
  useEffect(() => {
    const id = setInterval(() => setStatus(read()), 60_000)
    return () => clearInterval(id)
  }, [])
  const colors = tone === 'light' ? 'border-paper/25 text-paper' : 'border-forest/25 text-forest'
  const dot = tone === 'light' ? 'bg-clay-soft' : 'bg-clay'
  return (
    <p className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm ${colors}`}>
      <span aria-hidden className="relative flex size-2">
        {status.open && <span className={`absolute inset-0 animate-ping rounded-full ${dot} opacity-60 motion-reduce:animate-none`} />}
        <span className={`relative size-2 rounded-full ${status.open ? dot : 'bg-current opacity-50'}`} />
      </span>
      {status.label}
    </p>
  )
}
