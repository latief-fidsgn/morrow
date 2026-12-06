/**
 * The lowercase "morrow." wordmark. The full stop is a drawn terracotta dot — the pause —
 * and the same dot returns across the site as stickers, stamps and markers.
 */
export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`font-display tracking-[-0.035em] ${className}`}>
      <span data-letters>morrow</span>
      <Dot className="ml-[0.04em]" />
      <span className="sr-only">.</span>
    </span>
  )
}

export function Dot({ className = '' }: { className?: string }) {
  return <span aria-hidden data-dot className={`inline-block size-[0.15em] rounded-full bg-clay ${className}`} />
}
