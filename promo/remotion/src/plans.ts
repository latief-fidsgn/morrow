// Scroll scripts for the real site. Stops are resolved against the live page, in seconds.
export type Stop = { t: number; to: (w: Window) => number }
export type Plan = { duration: number; stops: Stop[]; click?: { t: number; selector: (d: Document) => HTMLElement | null } }

const sectionTop = (id: string) => (w: Window) => {
  const s = w.document.getElementById(id)?.closest('section')
  return s ? s.getBoundingClientRect().top + w.scrollY : 0
}
const max = (w: Window) => w.document.documentElement.scrollHeight - w.innerHeight
const coffee = (d: Document) => [...d.querySelectorAll<HTMLElement>('button[aria-pressed]')].find((b) => b.textContent?.trim().startsWith('Coffee')) ?? null

export const desktop: Plan = {
  duration: 10.5,
  stops: [
    { t: 2.0, to: () => 0 },
    { t: 3.6, to: sectionTop('menu-title') },
    { t: 5.6, to: sectionTop('menu-title') },
    { t: 7.0, to: sectionTop('space-title') },
    { t: 8.0, to: sectionTop('space-title') },
    { t: 9.4, to: sectionTop('about-title') },
  ],
  click: { t: 4.5, selector: coffee },
}

export const mobile: Plan = {
  duration: 5.4,
  stops: [
    { t: 0.6, to: () => 0 },
    { t: 1.6, to: sectionTop('menu-title') },
    { t: 2.4, to: sectionTop('menu-title') },
    { t: 4.0, to: max },
  ],
}
