import { useState } from 'react'
import { Star, MoreHorizontal, Eye, Pencil, Trash2, Download } from 'lucide-react'
import { FileIcon } from './FileIcon'
import { Checkbox } from '../../../components/ui/Checkbox'
import { formatFileSize, FILE_TYPE_CONFIG } from '../utils/helpers'
import { cn } from '../../../utils/cn'

export function DocumentCard({
  doc,
  selected,
  onSelect,
  onStar,
  onView,
  onEdit,
  onDelete,
  onDownload,
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const typeConfig = FILE_TYPE_CONFIG[doc.type] || FILE_TYPE_CONFIG.text

  const menuItems = [
    { icon: Eye, label: 'View', action: () => onView(doc) },
    { icon: Pencil, label: 'Edit', action: () => onEdit(doc) },
    { icon: Download, label: 'Download', action: () => onDownload(doc) },
    { icon: Trash2, label: 'Delete', action: () => onDelete(doc.id), danger: true },
  ]

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={(e) => {
        if (e.target.closest('button, [role="checkbox"]')) return
        onView(doc)
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' && !e.target.closest('button, [role="checkbox"]')) onView(doc)
      }}
      onMouseLeave={() => setMenuOpen(false)}
      className={cn(
        'animate-fade-in group relative flex cursor-pointer flex-col gap-3 rounded-xl border p-4 transition-all',
        selected
          ? 'border-[var(--primary-border)] bg-[var(--primary-muted)]'
          : 'border-border bg-bg-card hover:border-border-bright hover:bg-bg-card-hover',
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <Checkbox checked={selected} onChange={() => onSelect(doc.id)} />
          <FileIcon type={doc.type} size={40} />
        </div>

        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onStar(doc.id)
            }}
            className={cn(
              'flex p-0.5 transition-colors',
              doc.starred ? 'text-warning' : 'text-text-muted hover:text-warning',
            )}
            aria-label={doc.starred ? 'Unstar' : 'Star'}
          >
            <Star size={14} fill={doc.starred ? 'currentColor' : 'none'} />
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setMenuOpen(!menuOpen)
              }}
              className="flex rounded p-0.5 text-text-muted transition-colors hover:text-text-primary"
              aria-label="More actions"
            >
              <MoreHorizontal size={15} />
            </button>

            {menuOpen && (
              <div
                className="animate-scale-in absolute right-0 top-full z-[100] mt-1 min-w-[160px] overflow-hidden rounded-lg border border-border-bright bg-bg-elevated shadow-[0_12px_48px_rgba(0,0,0,0.6)]"
                onClick={(e) => e.stopPropagation()}
              >
                {menuItems.map(({ icon: Icon, label, action, danger }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => {
                      setMenuOpen(false)
                      action()
                    }}
                    className={cn(
                      'flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-[13px] transition-colors hover:bg-bg-card',
                      danger ? 'text-secondary' : 'text-text-secondary',
                    )}
                  >
                    <Icon size={13} />
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="line-clamp-2 text-[13.5px] font-medium leading-snug text-text-primary">
          {doc.name}
        </div>
        {doc.description && (
          <div className="line-clamp-2 text-xs leading-snug text-text-secondary">
            {doc.description}
          </div>
        )}
        {doc.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {doc.tags.slice(0, 3).map((t) => (
              <span key={t} className="rounded bg-bg-elevated px-1.5 py-0.5 text-[11px] text-text-secondary">
                #{t}
              </span>
            ))}
            {doc.tags.length > 3 && (
              <span className="rounded bg-bg-elevated px-1.5 py-0.5 text-[11px] text-text-secondary">
                +{doc.tags.length - 3}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-border pt-2">
        <div className="flex items-center gap-1.5">
          <span
            className="rounded px-1.5 py-0.5 text-[10px] font-semibold tracking-wide"
            style={{ background: typeConfig.bg, color: typeConfig.color }}
          >
            {typeConfig.label}
          </span>
          <span className="rounded bg-bg-elevated px-1.5 py-0.5 text-[11px] text-text-secondary">
            {doc.category}
          </span>
        </div>
        <span className="text-[11px] text-text-muted">{formatFileSize(doc.size)}</span>
      </div>
    </div>
  )
}
