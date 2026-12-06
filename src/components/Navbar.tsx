import { Menu as MenuIcon, X } from 'lucide-react'
import { useEffect, useState, type MouseEvent } from 'react'
import { fullAddress, nav, site } from '../config/site'
import { scrollToHash } from '../lib/motion'
import { Modal } from './Modal'
import { OpenBadge } from './OpenBadge'
import { Wordmark } from './Wordmark'

export function Navbar() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  // Transparent over the dark hero; turns to paper once the hero has scrolled away.
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight - 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // The page is scroll-locked while the dialog is open, so close it first, then scroll.
  const goFromMenu = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const hash = e.currentTarget.hash
    setOpen(false)
    requestAnimationFrame(() => scrollToHash(hash))
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${
        solid ? 'bg-paper/95 text-forest shadow-[0_1px_0_rgb(52_60_50/0.1)]' : 'text-paper'
      }`}
    >
      <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
        <a href="#top" className="text-[2rem] leading-none" aria-label="MORROW — back to top">
          <Wordmark />
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="rounded-full px-4 py-2 text-[15px] transition-colors hover:bg-current/10">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#visit"
            className="hidden min-h-11 items-center rounded-full bg-clay px-5 text-[15px] font-medium text-paper transition-colors hover:bg-clay-deep md:inline-flex"
          >
            Find your place
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="-mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
            aria-label="Buka navigasi"
            aria-expanded={open}
          >
            <MenuIcon size={24} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} label="Navigasi" className="m-0 h-dvh max-h-none w-screen max-w-none bg-forest text-paper">
        <div className="shell flex h-full flex-col">
          <div className="flex h-[4.5rem] items-center justify-between">
            <Wordmark className="text-[2rem] leading-none" />
            <button type="button" onClick={() => setOpen(false)} className="-mr-2 flex h-11 w-11 items-center justify-center" aria-label="Tutup navigasi">
              <X size={24} strokeWidth={1.5} />
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-6">
            <ul>
              {nav.map((item, i) => (
                <li key={item.href} className="border-b border-paper/15">
                  <a href={item.href} onClick={goFromMenu} className="flex items-baseline gap-5 py-4">
                    <span className="meta text-clay-soft">0{i + 1}</span>
                    <span className="display text-5xl">{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto space-y-5 pb-8 pt-10">
            <OpenBadge />
            <p className="text-sm text-paper/75">{fullAddress}</p>
            <p className="text-sm text-paper/75">{site.hours.map((h) => `${h.label} ${h.time}`).join(' · ')}</p>
            <a href="#visit" onClick={goFromMenu} className="flex min-h-12 items-center justify-center rounded-full bg-clay px-5 font-medium text-paper">
              Find your place
            </a>
          </div>
        </div>
      </Modal>
    </header>
  )
}
