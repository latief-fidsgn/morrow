import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { MouseEventHandler, ReactNode } from 'react'

const variants = {
  solid: 'bg-clay text-paper hover:bg-clay-deep',
  outline: 'border border-forest/30 text-forest hover:border-forest hover:bg-forest hover:text-paper',
  light: 'bg-paper text-forest hover:bg-linen',
  'outline-light': 'border border-paper/30 text-paper hover:border-paper hover:bg-paper hover:text-forest',
}

type Props = {
  children: ReactNode
  variant?: keyof typeof variants
  href?: string
  onClick?: MouseEventHandler
  /** Leading icon; when given, the trailing arrow is dropped. */
  icon?: ReactNode
  className?: string
}

/** Pill button. Link when given `href` (external links open in a new tab), button otherwise. */
export function Button({ children, variant = 'solid', href, onClick, icon, className = '' }: Props) {
  const external = href?.startsWith('http')
  const Arrow = external ? ArrowUpRight : ArrowRight
  const cls = `group inline-flex min-h-12 items-center gap-2.5 rounded-full px-6 py-3 text-[15px] font-medium transition-colors duration-300 ${variants[variant]} ${className}`
  const inner = (
    <>
      {icon}
      <span>{children}</span>
      {!icon && (
        <Arrow aria-hidden size={17} strokeWidth={1.75} className="transition-transform duration-300 ease-editorial group-hover:translate-x-0.5" />
      )}
    </>
  )
  if (href)
    return (
      <a href={href} onClick={onClick} className={cls} {...(external && { target: '_blank', rel: 'noopener noreferrer' })}>
        {inner}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    )
  return (
    <button type="button" onClick={onClick} className={cls}>
      {inner}
    </button>
  )
}
