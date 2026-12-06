import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'
import type { RefObject } from 'react'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, DrawSVGPlugin)

/** The page's Lenis instance while smooth scrolling runs; null under prefers-reduced-motion. */
let lenis: Lenis | null = null

export function scrollToHash(hash: string) {
  const el = document.querySelector<HTMLElement>(hash)
  if (!el) return
  if (lenis) lenis.scrollTo(el)
  else el.scrollIntoView()
  history.replaceState(null, '', hash)
}

type Kind = 'up' | 'tilt' | 'clip'
const hidden: Record<Kind, gsap.TweenVars> = {
  up: { y: 40 },
  tilt: { y: 90, rotate: -5, transformOrigin: '50% 100%' },
  clip: { clipPath: 'inset(16% 12% 16% 12% round 2rem)' },
}
const shown: Record<Kind, gsap.TweenVars> = {
  up: { y: 0 },
  tilt: { y: 0, rotate: 0 },
  clip: { clipPath: 'inset(0% 0% 0% 0% round 1.75rem)' },
}
const out = 'power3.out'
/** Play on the way in from either direction, rewind on the way out, so it runs again on every pass. */
const replay = 'play reverse play reverse'

/**
 * Smooth scroll + every scroll-driven animation on the page, declared in markup with data attributes:
 *   data-reveal="up|tilt|clip"  enter animation, batched so neighbours stagger; replays every pass
 *   data-split                  heading words rise in
 *   data-draw                   SVG stroke draws itself
 *   data-line                   section-label rule grows from the left
 *   data-spin="n"               rotates n turns while it crosses the viewport
 *   data-ripple                 Rings: circles ripple out, then breathe with scroll
 *   data-parallax="n"           drifts ±n% while its section passes
 *   data-marquee                endless strip that speeds up / reverses with scroll velocity
 *   data-hero-photo / -copy     hero eases away as you scroll out
 *   data-wordmark               footer wordmark letters rise, then the dot drops
 * Nothing here runs with prefers-reduced-motion: content simply stays put.
 */
export function useScrollMotion(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const q = gsap.utils.selector(scope)
        const sectionOf = (el: Element) => el.closest('section, footer') ?? el

        // Lenis on GSAP's ticker, so smooth scroll and ScrollTrigger share one clock.
        // Dialogs keep native scrolling (menu card, articles).
        const l = new Lenis({ anchors: true, prevent: (node) => node.closest('dialog') !== null })
        lenis = l
        l.on('scroll', ScrollTrigger.update)
        const raf = (time: number) => l.raf(time * 1000)
        gsap.ticker.add(raf)
        gsap.ticker.lagSmoothing(0)

        // Enter reveals.
        const reveals = q('[data-reveal]') as HTMLElement[]
        const kind = (el: HTMLElement) => (el.dataset.reveal as Kind) || 'up'
        reveals.forEach((el) => gsap.set(el, { autoAlpha: 0, ...hidden[kind(el)] }))
        // Replays every pass: in when it scrolls into view (either direction), quietly back out once it's gone.
        const show = (els: Element[]) =>
          (els as HTMLElement[]).forEach((el, i) =>
            gsap.to(el, { autoAlpha: 1, ...shown[kind(el)], duration: 1.2, ease: out, delay: i * 0.1, overwrite: true }),
          )
        const hide = (els: Element[]) =>
          (els as HTMLElement[]).forEach((el) => gsap.to(el, { autoAlpha: 0, ...hidden[kind(el)], duration: 0.5, ease: 'power2.in', overwrite: true }))
        ScrollTrigger.batch(reveals, { start: 'top 88%', end: 'bottom 12%', onEnter: show, onEnterBack: show, onLeave: hide, onLeaveBack: hide })

        // Headings: words rise one after another. autoSplit re-splits after fonts load / resize.
        q('[data-split]').forEach((el) =>
          SplitText.create(el, {
            type: 'words',
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.words, {
                yPercent: 60,
                rotate: 4,
                autoAlpha: 0,
                stagger: 0.07,
                duration: 1.1,
                ease: out,
                scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 10%', toggleActions: replay },
              }),
          }),
        )

        q('[data-line]').forEach((el) =>
          gsap.from(el, { scaleX: 0, duration: 1.2, ease: out, delay: 0.2, scrollTrigger: { trigger: el, start: 'top 90%', end: 'bottom 10%', toggleActions: replay } }),
        )

        q('[data-draw]').forEach((el) =>
          gsap.from(el, { drawSVG: '0%', duration: 1.8, ease: 'power2.inOut', scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 10%', toggleActions: replay } }),
        )

        ;(q('[data-spin]') as HTMLElement[]).forEach((el) =>
          gsap.to(el, {
            rotate: 360 * (Number(el.dataset.spin) || 1),
            ease: 'none',
            scrollTrigger: { trigger: sectionOf(el), start: 'top bottom', end: 'bottom top', scrub: 1 },
          }),
        )

        q('[data-ripple]').forEach((svg) => {
          gsap.from(svg.querySelectorAll('circle'), {
            scale: 0.3,
            autoAlpha: 0,
            transformOrigin: '50% 50%',
            stagger: { each: 0.12, from: 'end' },
            duration: 1.6,
            ease: out,
            scrollTrigger: { trigger: svg, start: 'top 85%', end: 'bottom 10%', toggleActions: replay },
          })
          gsap.fromTo(svg, { scale: 0.9 }, { scale: 1.1, ease: 'none', scrollTrigger: { trigger: sectionOf(svg), start: 'top bottom', end: 'bottom top', scrub: true } })
        })

        ;(q('[data-parallax]') as HTMLElement[]).forEach((el) => {
          const n = Number(el.dataset.parallax) || 8
          gsap.fromTo(el, { yPercent: -n }, { yPercent: n, ease: 'none', scrollTrigger: { trigger: sectionOf(el), start: 'top bottom', end: 'bottom top', scrub: true } })
        })

        // Marquee: steady drift; scrolling pushes it faster, scrolling up turns it around.
        q('[data-marquee]').forEach((track) => {
          const loop = gsap.to(track, { xPercent: -50, duration: 40, ease: 'none', repeat: -1 })
          loop.totalTime(40 * 500) // headroom so it can run backwards
          ScrollTrigger.create({
            start: 0,
            end: 'max',
            onUpdate: (self) => {
              const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 250, 6)
              gsap.to(loop, {
                timeScale: self.direction * boost,
                duration: 0.25,
                overwrite: true,
                onComplete: () => void gsap.to(loop, { timeScale: self.direction, duration: 1.2, overwrite: true }),
              })
            },
          })
        })

        // Hero eases away as the page scrolls over it.
        const hero = { trigger: '#top', start: 'top top', end: 'bottom top', scrub: true }
        gsap.to(q('[data-hero-photo]'), { yPercent: 14, scale: 1.08, ease: 'none', scrollTrigger: hero })
        gsap.to(q('[data-hero-copy]'), { y: -80, autoAlpha: 0.15, ease: 'none', scrollTrigger: hero })

        // Footer signature: letters rise, then the dot — the pause — drops into place.
        q('[data-wordmark]').forEach((el) => {
          const split = SplitText.create(el.querySelector('[data-letters]'), { type: 'chars' })
          gsap
            .timeline({ scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: replay } })
            .from(split.chars, { yPercent: 70, autoAlpha: 0, stagger: 0.06, duration: 1, ease: out })
            .from(el.querySelector('[data-dot]'), { y: '-1.2em', autoAlpha: 0, duration: 1, ease: 'bounce.out' }, '-=0.35')
        })

        document.fonts.ready.then(() => ScrollTrigger.refresh())

        return () => {
          gsap.ticker.remove(raf)
          l.destroy()
          lenis = null
        }
      })
      return () => mm.revert()
    },
    { scope },
  )
}
