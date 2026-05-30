import { X } from 'lucide-react'
import { cn } from '../../utils/cn'

export function Modal({ title, subtitle, headerLeft, onClose, children, footer, maxWidth = 'max-w-lg' }) {
  return (
    <div
      className="animate-fade-in fixed inset-0 z-[1000] flex items-center justify-center bg-black/70 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? 'modal-title' : undefined}
    >
      <div
        className={cn(
          'animate-scale-in mx-4 flex max-h-[90vh] w-full flex-col overflow-hidden rounded-2xl border border-border-bright bg-bg-card shadow-[0_12px_48px_rgba(0,0,0,0.6)]',
          maxWidth,
        )}
      >
        {(title || headerLeft) && (
          <div className="flex shrink-0 items-center justify-between border-b border-border px-6 py-5">
            {headerLeft ?? (
              <span id="modal-title" className="font-display text-lg font-bold text-text-primary">
                {title}
              </span>
            )}
            {!headerLeft && (
              <button
                type="button"
                onClick={onClose}
                className="flex size-8 items-center justify-center rounded-lg border border-border bg-bg-elevated text-text-secondary transition-colors hover:text-text-primary"
                aria-label="Close"
              >
                <X size={15} />
              </button>
            )}
          </div>
        )}

        <div className="flex-1 overflow-y-auto">{children}</div>

        {footer && (
          <div className="flex shrink-0 justify-end gap-2.5 border-t border-border px-6 py-4">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}

export function ModalFooterButton({ variant = 'secondary', children, className, ...props }) {
  const variants = {
    secondary:
      'border border-border bg-bg-elevated text-text-secondary hover:text-text-primary',
    primary: 'border-0 bg-primary text-white hover:opacity-90',
    success: 'border-0 bg-success text-white hover:opacity-90',
    danger: 'border border-secondary/30 bg-secondary/10 text-secondary hover:bg-secondary/20',
  }

  return (
    <button
      type="button"
      className={cn(
        'flex items-center gap-1.5 rounded-lg px-5 py-2 text-[13.5px] transition-all disabled:cursor-not-allowed disabled:opacity-50',
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
