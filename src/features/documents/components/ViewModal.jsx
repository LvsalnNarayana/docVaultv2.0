import { X, Download, Pencil, Star, Clock, HardDrive } from 'lucide-react'
import { FileIcon } from './FileIcon'
import { Modal, ModalFooterButton } from '../../../components/ui/Modal'
import { formatFileSize, formatDateTime, FILE_TYPE_CONFIG } from '../utils/helpers'
import { cn } from '../../../utils/cn'

export function ViewModal({ doc, onClose, onEdit, onDownload, onStar }) {
  const typeConfig = FILE_TYPE_CONFIG[doc.type] || FILE_TYPE_CONFIG.text

  const stats = [
    { icon: HardDrive, label: 'File Size', value: formatFileSize(doc.size) },
    { icon: Clock, label: 'Uploaded', value: formatDateTime(doc.uploadedAt) },
    { icon: Clock, label: 'Last Updated', value: formatDateTime(doc.updatedAt) },
  ]

  return (
    <Modal maxWidth="max-w-xl" onClose={onClose}>
      <div className="border-b border-border bg-bg-surface px-6 py-5">
        <div className="mb-4 flex items-start gap-4">
          <FileIcon type={doc.type} size={52} />
          <div className="min-w-0 flex-1">
            <h2 className="mb-1.5 break-words font-display text-[19px] font-bold leading-tight text-text-primary">
              {doc.name}
            </h2>
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className="rounded px-2 py-0.5 text-[11px] font-semibold tracking-wide"
                style={{ background: typeConfig.bg, color: typeConfig.color }}
              >
                {typeConfig.label}
              </span>
              <span className="rounded bg-bg-elevated px-2 py-0.5 text-[11px] font-semibold text-text-secondary">
                {doc.category}
              </span>
              {doc.starred && (
                <span className="rounded bg-warning/10 px-2 py-0.5 text-[11px] font-semibold text-warning">
                  ★ Starred
                </span>
              )}
            </div>
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => onStar(doc.id)}
              className={cn(
                'flex items-center gap-1.5 rounded-lg border border-border bg-bg-card px-3.5 py-2 text-[13px] text-text-secondary transition-colors hover:text-text-primary',
                doc.starred && 'text-warning',
              )}
              title="Star"
            >
              <Star size={14} fill={doc.starred ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              onClick={() => onEdit(doc)}
              className="flex items-center gap-1.5 rounded-lg border border-border bg-bg-card px-3.5 py-2 text-[13px] text-text-secondary transition-colors hover:text-text-primary"
              title="Edit"
            >
              <Pencil size={14} />
            </button>
            <button
              type="button"
              onClick={() => onDownload(doc)}
              className="flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-[13px] text-white transition-opacity hover:opacity-90"
            >
              <Download size={14} /> Download
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex items-center rounded-lg border border-border bg-bg-card p-2 text-text-secondary transition-colors hover:text-text-primary"
              aria-label="Close"
            >
              <X size={15} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {stats.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex items-center gap-2 rounded-lg border border-border bg-bg-card px-3 py-2.5"
            >
              <Icon size={14} className="shrink-0 text-primary" />
              <div>
                <div className="text-[13px] font-medium text-text-primary">{value}</div>
                <div className="text-[11px] text-text-muted">{label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-5 p-6">
        {doc.description && (
          <div>
            <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
              Description
            </div>
            <div className="rounded-lg border border-border bg-bg-surface p-3 text-sm leading-relaxed text-text-secondary">
              {doc.description}
            </div>
          </div>
        )}

        {doc.tags.length > 0 && (
          <div>
            <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
              Tags
            </div>
            <div className="flex flex-wrap gap-1.5">
              {doc.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-border bg-bg-elevated px-2.5 py-1 text-[12.5px] text-text-secondary"
                >
                  #{t}
                </span>
              ))}
            </div>
          </div>
        )}

        <div>
          <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            Preview
          </div>
          <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-border bg-bg-surface p-8">
            <FileIcon type={doc.type} size={64} />
            <div className="text-center">
              <div className="text-sm font-medium text-text-secondary">{doc.name}</div>
              <div className="mt-1 text-xs text-text-muted">
                Preview not available — click Download to open
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end border-t border-border px-6 py-3.5">
        <ModalFooterButton onClick={onClose}>Close</ModalFooterButton>
      </div>
    </Modal>
  )
}
