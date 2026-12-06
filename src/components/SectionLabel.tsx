type Props = { index: string; title: string; tone?: 'dark' | 'light' }

/** Small terracotta section label: number, then name. */
export function SectionLabel({ index, title, tone = 'dark' }: Props) {
  return (
    <p className={`meta flex items-center gap-2.5 font-medium ${tone === 'dark' ? 'text-clay' : 'text-clay-soft'}`}>
      <span>{index}</span>
      <span aria-hidden data-line className="h-px w-10 origin-left bg-current" />
      <span>{title}</span>
    </p>
  )
}
