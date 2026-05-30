import { cn } from '../../utils/cn'

export function Checkbox({ checked, onChange, className, size = 'md' }) {
  const sizeClass = size === 'sm' ? 'size-4 rounded' : 'size-[18px] rounded-[5px]'

  return (
    <div
      role="checkbox"
      aria-checked={checked}
      tabIndex={0}
      onClick={(e) => {
        e.stopPropagation()
        onChange?.()
      }}
      onKeyDown={(e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault()
          e.stopPropagation()
          onChange?.()
        }
      }}
      className={cn(
        'flex shrink-0 cursor-pointer items-center justify-center border-2 transition-all',
        sizeClass,
        checked
          ? 'border-primary bg-primary'
          : 'border-border-bright bg-transparent hover:border-text-muted',
        className,
      )}
    >
      {checked && (
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
          <path
            d="M2 5l2.5 2.5L8 3"
            stroke="#fff"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  )
}
