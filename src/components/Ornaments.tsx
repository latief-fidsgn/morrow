/**
 * MORROW's small ornaments, all decorative (aria-hidden). They come from the brand's own story:
 * the stamp carries the tagline, the squiggle is steam (time slowing down), the bean and the sparkle
 * are the playful accents. Rings (the ripple of a pour, seen from above) live in Rings.tsx.
 * Motion comes from data attributes read by src/lib/motion.ts.
 */

/** Round terracotta stamp with the tagline; turns as you scroll past it. */
export function Stamp({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden data-spin="1" viewBox="0 0 200 200" className={className}>
      <defs>
        <path id="stamp-path" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
      </defs>
      <circle cx="100" cy="100" r="100" className="fill-clay" />
      <circle cx="100" cy="100" r="90" fill="none" className="stroke-paper/35" strokeWidth="1.5" />
      <text className="fill-paper font-mono text-[16px] uppercase">
        <textPath href="#stamp-path" textLength="448" lengthAdjust="spacing">
          A place between moments ·
        </textPath>
      </text>
      <circle cx="100" cy="100" r="16" className="fill-paper" />
    </svg>
  )
}

/** A line of steam that draws itself in. Colour follows currentColor. */
export function Squiggle({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 248 40" fill="none" className={className}>
      <path
        data-draw
        d="M4 20 C 24 4, 44 36, 64 20 S 104 4, 124 20 S 164 36, 184 20 S 224 4, 244 20"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Bean({ className = '', parallax }: { className?: string; parallax?: number }) {
  return (
    <svg aria-hidden data-parallax={parallax} viewBox="-30 -40 60 80" className={className}>
      <ellipse rx="24" ry="33" fill="currentColor" />
      <path d="M0 -26 C-10 -8 10 8 0 26" stroke="rgb(0 0 0 / 0.3)" strokeWidth="5" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export function Sparkle({ className = '', parallax }: { className?: string; parallax?: number }) {
  return (
    <svg aria-hidden data-parallax={parallax} viewBox="0 0 80 80" className={className}>
      <path d="M40 0 Q45 35 80 40 Q45 45 40 80 Q35 45 0 40 Q35 35 40 0Z" fill="currentColor" />
    </svg>
  )
}
