import { useState } from 'react'
import { Star, Eye, Pencil, Trash2, Download } from 'lucide-react'
import { FileIcon } from './FileIcon'
import { Checkbox } from '../../../components/ui/Checkbox'
import { formatFileSize, formatDate, FILE_TYPE_CONFIG } from '../utils/helpers'
import { cn } from '../../../utils/cn'

function ListRow({ doc, selected, onSelect, onStar, onView, onEdit, onDelete, onDownload }) {
  const [hovered, setHovered] = useState(false)
  const typeConfig = FILE_TYPE_CONFIG[doc.type] || FILE_TYPE_CONFIG.text

  const actions = [
    { icon: Eye, action: () => onView(doc), title: 'View' },
    { icon: Pencil, action: () => onEdit(doc), title: 'Edit' },
    { icon: Download, action: () => onDownload(doc), title: 'Download' },
    { icon: Trash2, action: () => onDelete(doc.id), title: 'Delete', danger: true },
  ]

  return (
    <tr
      className={cn(
        'animate-fade-in cursor-pointer border-b border-border transition-colors',
        selected ? 'bg-[var(--primary-muted)]' : hovered ? 'bg-bg-card' : 'bg-transparent',
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={(e) => {
        if (e.target.closest('button, [role="checkbox"]')) return
        onView(doc)
      }}
    >
      <td className="w-10 py-3 pl-3">
        <Checkbox checked={selected} onChange={() => onSelect(doc.id)} size="sm" />
      </td>
      <td className="py-3">
        <div className="flex min-w-[200px] items-center gap-3">
          <FileIcon type={doc.type} size={34} />
          <div className="min-w-0">
            <div className="max-w-[240px] truncate text-[13px] font-medium text-text-primary">
              {doc.name}
            </div>
            {doc.description && (
              <div className="mt-0.5 max-w-[280px] truncate text-[11.5px] text-text-muted">
                {doc.description}
              </div>
            )}
          </div>
        </div>
      </td>
      <td className="py-3">
        <span
          className="whitespace-nowrap rounded px-1.5 py-0.5 text-[10px] font-semibold tracking-wide"
          style={{ background: typeConfig.bg, color: typeConfig.color }}
        >
          {typeConfig.label}
        </span>
      </td>
      <td className="py-3">
        <span className="whitespace-nowrap rounded bg-bg-elevated px-1.5 py-0.5 text-[11px] text-text-secondary">
          {doc.category}
        </span>
      </td>
      <td className="py-3 text-[13px] text-text-secondary">{formatFileSize(doc.size)}</td>
      <td className="py-3 text-[13px] text-text-secondary">{formatDate(doc.updatedAt)}</td>
      <td className="w-40 py-3">
        <div
          className={cn(
            'flex items-center gap-1 transition-opacity',
            hovered ? 'opacity-100' : 'opacity-0',
          )}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onStar(doc.id)
            }}
            className={cn(
              'flex p-1',
              doc.starred ? 'text-warning' : 'text-text-muted hover:text-warning',
            )}
            title="Star"
          >
            <Star size={13} fill={doc.starred ? 'currentColor' : 'none'} />
          </button>
          {actions.map(({ icon: Icon, action, title, danger }) => (
            <button
              key={title}
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                action()
              }}
              title={title}
              className={cn(
                'flex size-7 items-center justify-center rounded-md border border-border bg-bg-elevated transition-colors hover:bg-bg-card-hover',
                danger ? 'text-secondary' : 'text-text-secondary',
              )}
            >
              <Icon size={12} />
            </button>
          ))}
        </div>
      </td>
    </tr>
  )
}

export function DocumentList({
  documents,
  selectedIds,
  onSelect,
  onStar,
  onView,
  onEdit,
  onDelete,
  onDownload,
  onSelectAll,
  onClearAll,
}) {
  const allSelected = documents.length > 0 && documents.every((d) => selectedIds.has(d.id))

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead className="sticky top-0 z-10 bg-bg-surface">
          <tr>
            <th className="w-10 border-b border-border py-2.5 pl-3">
              <Checkbox
                checked={allSelected}
                onChange={() =>
                  allSelected ? onClearAll() : onSelectAll(documents.map((d) => d.id))
                }
                size="sm"
              />
            </th>
            {['Document', 'Type', 'Category', 'Size', 'Updated', 'Actions'].map((col) => (
              <th
                key={col}
                className="border-b border-border px-3 py-2.5 text-left text-[11px] font-semibold uppercase tracking-wider text-text-muted"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {documents.map((doc) => (
            <ListRow
              key={doc.id}
              doc={doc}
              selected={selectedIds.has(doc.id)}
              onSelect={onSelect}
              onStar={onStar}
              onView={onView}
              onEdit={onEdit}
              onDelete={onDelete}
              onDownload={onDownload}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}
