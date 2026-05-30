import { useState, useRef, useCallback } from 'react'
import { X, Upload, CloudUpload, CheckCircle, File } from 'lucide-react'
import { Modal, ModalFooterButton } from '../../../components/ui/Modal'
import { formatFileSize } from '../utils/helpers'
import { cn } from '../../../utils/cn'

export function UploadModal({ onClose, onUpload }) {
  const [files, setFiles] = useState([])
  const [dragging, setDragging] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [done, setDone] = useState(false)
  const fileInputRef = useRef(null)

  const addFiles = useCallback(
    (newFiles) => {
      const list = Array.from(newFiles).filter(
        (f) => !files.some((ef) => ef.name === f.name && ef.size === f.size),
      )
      setFiles((prev) => [...prev, ...list])
    },
    [files],
  )

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault()
      setDragging(false)
      addFiles(e.dataTransfer.files)
    },
    [addFiles],
  )

  const handleUpload = async () => {
    if (!files.length) return
    setUploading(true)
    await new Promise((r) => setTimeout(r, 1200))
    onUpload(files)
    setUploading(false)
    setDone(true)
    setTimeout(onClose, 800)
  }

  return (
    <Modal
      title="Upload Documents"
      onClose={onClose}
      footer={
        <>
          <ModalFooterButton onClick={onClose}>Cancel</ModalFooterButton>
          <ModalFooterButton
            variant="primary"
            onClick={handleUpload}
            disabled={!files.length || uploading}
          >
            <Upload size={14} />
            Upload {files.length > 0 ? `${files.length} file${files.length > 1 ? 's' : ''}` : ''}
          </ModalFooterButton>
        </>
      }
    >
      <div className="p-6">
        <div
          role="button"
          tabIndex={0}
          onDrop={handleDrop}
          onDragOver={(e) => {
            e.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onClick={() => fileInputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click()
          }}
          className={cn(
            'cursor-pointer rounded-xl border-2 border-dashed px-6 py-10 text-center transition-all',
            dragging
              ? 'border-primary bg-[var(--primary-glow)]'
              : 'border-border-bright bg-bg-surface hover:border-primary/50',
          )}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            className="hidden"
            onChange={(e) => addFiles(e.target.files)}
          />

          {done ? (
            <>
              <CheckCircle size={40} className="mx-auto mb-3 text-success" />
              <div className="text-[15px] font-semibold text-success">Upload complete!</div>
            </>
          ) : uploading ? (
            <>
              <div className="animate-spin-slow mx-auto mb-3 size-10 rounded-full border-[3px] border-border border-t-primary" />
              <div className="text-sm text-text-secondary">
                Uploading {files.length} file{files.length > 1 ? 's' : ''}...
              </div>
            </>
          ) : (
            <>
              <CloudUpload
                size={40}
                className={cn('mx-auto mb-3', dragging ? 'text-primary' : 'text-text-muted')}
              />
              <div
                className={cn(
                  'mb-1 text-sm font-medium',
                  dragging ? 'text-primary' : 'text-text-primary',
                )}
              >
                {dragging ? 'Drop files here' : 'Drag & drop files, or click to browse'}
              </div>
              <div className="text-xs text-text-muted">
                Supports PDF, DOCX, XLSX, images, and more
              </div>
            </>
          )}
        </div>

        {files.length > 0 && !done && (
          <div className="mt-4 flex max-h-[200px] flex-col gap-2 overflow-y-auto">
            {files.map((f, i) => (
              <div
                key={`${f.name}-${i}`}
                className="flex items-center gap-2.5 rounded-lg border border-border bg-bg-surface px-3 py-2.5"
              >
                <File size={15} className="shrink-0 text-primary" />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[13px] font-medium text-text-primary">{f.name}</div>
                  <div className="text-[11px] text-text-muted">{formatFileSize(f.size)}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setFiles((prev) => prev.filter((_, j) => j !== i))}
                  className="shrink-0 text-text-muted transition-colors hover:text-secondary"
                  aria-label={`Remove ${f.name}`}
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </Modal>
  )
}
