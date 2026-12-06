/**
 * Brand motif: the terracotta dot of "morrow." with the rings a pour leaves in a cup,
 * seen from above — the pause, rippling out. Decorative only.
 */
export function Rings({ className = '', ripple = false }: { className?: string; ripple?: boolean }) {
  const radii = [110, 190, 270, 350, 430]
  return (
    <svg aria-hidden data-ripple={ripple || undefined} viewBox="0 0 900 900" className={className} fill="none">
      {radii.map((r) => (
        <circle key={r} cx="450" cy="450" r={r} stroke="currentColor" strokeWidth="34" />
      ))}
      <circle cx="450" cy="450" r="46" className="fill-clay" />
    </svg>
  )
}
