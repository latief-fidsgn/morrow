import type { ReactNode } from 'react'

type Props = { children: ReactNode; className?: string; variant?: 'up' | 'tilt' | 'clip' }

/** Marks a block for its enter animation; src/lib/motion.ts animates it (and skips it under reduced motion). */
export function Reveal({ children, className, variant = 'up' }: Props) {
  return (
    <div data-reveal={variant} className={className}>
      {children}
    </div>
  )
}
