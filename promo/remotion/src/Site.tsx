import { useLayoutEffect, useRef, useState } from 'react'
import { AbsoluteFill, cancelRender, continueRender, delayRender, IFrame, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import { desktop, mobile, type Plan } from './plans'

type VWin = Window & { __vclock: { advance(ms: number): void } }
const plans = { desktop, mobile }
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2)
const nextPaint = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))

/** Scroll position at time t: hold, then ease between stops. */
function scrollAt(plan: Plan, w: Window, t: number) {
  const s = plan.stops
  if (t <= s[0].t) return s[0].to(w)
  for (let i = 1; i < s.length; i++) {
    if (t <= s[i].t) {
      const p = (t - s[i - 1].t) / (s[i].t - s[i - 1].t)
      const a = s[i - 1].to(w), b = s[i].to(w)
      return a + (b - a) * ease(p)
    }
  }
  return s[s.length - 1].to(w)
}

/** Wait for every image inside the viewport to finish loading. */
async function imagesIn(w: Window) {
  const imgs = [...w.document.images].filter((i) => {
    const r = i.getBoundingClientRect()
    return r.bottom > -200 && r.top < w.innerHeight + 200 && !i.complete
  })
  await Promise.all(imgs.map((i) => new Promise((r) => { i.addEventListener('load', r, { once: true }); i.addEventListener('error', r, { once: true }); setTimeout(r, 20000) })))
}

export function Site({ plan: name }: { plan: 'desktop' | 'mobile' }) {
  const plan = plans[name]
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const iframe = useRef<HTMLIFrameElement>(null)
  const [boot] = useState(() => {
    let resolve!: (w: VWin) => void
    return { p: new Promise<VWin>((r) => (resolve = r)), resolve }
  })
  const chain = useRef(Promise.resolve())
  const last = useRef(-1)
  const [target, setTarget] = useState<{ x: number; y: number } | null>(null)

  const onLoad = () => {
    const w = iframe.current!.contentWindow as VWin
    const h = delayRender('site fonts')
    w.document.fonts.ready.then(async () => { await imagesIn(w); boot.resolve(w); continueRender(h) })
  }

  useLayoutEffect(() => {
    const h = delayRender(`frame ${frame}`, { timeoutInMilliseconds: 120000 })
    chain.current = chain.current
      .then(async () => {
        const w = await boot.p
        // Frames must arrive in order (render with --concurrency=1); earlier frames are not replayed.
        for (let f = last.current + 1; f <= frame; f++) {
          const t = f / fps
          w.scrollTo(0, scrollAt(plan, w, t))
          w.dispatchEvent(new Event('scroll'))
          if (plan.click && f === Math.round(plan.click.t * fps)) plan.click.selector(w.document)?.click()
          if (f > 0) { w.__vclock.advance(500 / fps); w.__vclock.advance(500 / fps) }
        }
        last.current = Math.max(last.current, frame)
        await imagesIn(w)
        if (plan.click) {
          const b = plan.click.selector(w.document)?.getBoundingClientRect()
          if (b && b.top > 0 && b.bottom < w.innerHeight) setTarget((o) => (o && Math.abs(o.y - b.y) < 1 ? o : { x: b.x + b.width / 2, y: b.y + b.height / 2 }))
        }
        await nextPaint()
      })
      .then(() => continueRender(h), (e) => cancelRender(e))
  }, [frame])

  return (
    <AbsoluteFill style={{ background: '#F3F0E7' }}>
      <IFrame ref={iframe} src={staticFile('site/index.html')} onLoad={onLoad} style={{ border: 0, width: '100%', height: '100%' }} />
      {plan.click && target && <Cursor frame={frame} fps={fps} click={plan.click.t} target={target} />}
    </AbsoluteFill>
  )
}

/** The pointer that clicks the filter: in from the lower right, press, then away. */
function Cursor({ frame, fps, click, target }: { frame: number; fps: number; click: number; target: { x: number; y: number } }) {
  const t = frame / fps
  const inP = ease(Math.min(1, Math.max(0, (t - (click - 0.9)) / 0.8)))
  const outP = ease(Math.min(1, Math.max(0, (t - (click + 1.0)) / 0.8)))
  if (t < click - 0.9 || outP >= 1) return null
  const x = interpolate(inP, [0, 1], [target.x + 520, target.x + 6]) + outP * 600
  const y = interpolate(inP, [0, 1], [target.y + 420, target.y + 8]) + outP * 380
  const press = interpolate(t - click, [-0.05, 0, 0.1, 0.2], [1, 0.86, 0.86, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  return (
    <svg width={44} height={44} viewBox="0 0 24 24" style={{ position: 'absolute', left: x, top: y, transform: `scale(${press})`, transformOrigin: '4px 3px', filter: 'drop-shadow(0 4px 8px rgba(37,41,35,.35))' }}>
      <path d="M4 3 L4 19 L8.6 15 L11.6 21.4 L14.4 20.1 L11.5 13.9 L17.6 13.6 Z" fill="#F3F0E7" stroke="#252923" strokeWidth={1.4} strokeLinejoin="round" />
    </svg>
  )
}
