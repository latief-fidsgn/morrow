import { useEffect, useRef, type KeyboardEventHandler, type ReactNode } from 'react'

type Props = {
  open: boolean
  onClose: () => void
  label: string
  className?: string
  onKeyDown?: KeyboardEventHandler<HTMLDialogElement>
  children: ReactNode
}

/**
 * Native <dialog>: focus trap, Escape-to-close, inert background and focus
 * return come from the browser. Clicking the backdrop closes it.
 */
export function Modal({ open, onClose, label, className = '', onKeyDown, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={`p-0 ${className}`}
    >
      {open && children}
    </dialog>
  )
}
