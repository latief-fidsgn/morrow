// Virtual clock for frame-by-frame capture. Injected as the first script of the built site.
// Time only moves when the Remotion composition calls __vclock.advance(ms).
;(() => {
  const RealDate = Date
  const BASE = RealDate.UTC(2026, 11, 5, 3, 0, 0) // Saturday 10:00 WIB, so the open badge reads "Lagi buka"
  let now = 0
  performance.now = () => now
  class VDate extends RealDate {
    constructor(...a) { if (a.length) super(...a); else super(BASE + now) }
    static now() { return BASE + now }
  }
  window.Date = VDate
  let q = [], id = 0
  window.requestAnimationFrame = (cb) => { q.push([++id, cb]); return id }
  window.cancelAnimationFrame = (i) => { q = q.filter((e) => e[0] !== i) }

  // Framer Motion falls back to its rAF loop when WAAPI is missing, so it follows this clock.
  delete Element.prototype.animate
  // CSS transitions/animations are paused and positioned by hand.
  const started = new WeakMap()
  const adopt = (a) => { if (!started.has(a)) { started.set(a, now); a.pause() } return a }
  const sync = () => {
    for (const a of document.getAnimations()) {
      adopt(a)
      if (a.playState === 'finished') continue
      const t = now - started.get(a)
      const end = a.effect?.getComputedTiming().endTime ?? Infinity
      if (t >= end) a.finish()
      else a.currentTime = t
    }
  }
  window.__vclock = {
    advance(ms) {
      sync() // adopt anything created since the last step at the current time
      now += ms
      const run = q
      q = []
      for (const [, cb] of run) { try { cb(now) } catch (e) { console.error(e) } }
      sync()
    },
  }
})()
