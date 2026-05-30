import { useState } from 'react'
import { X, Save, Plus } from 'lucide-react'
import { FileIcon } from './FileIcon'
import { Modal, ModalFooterButton } from '../../../components/ui/Modal'
import { CATEGORIES, formatFileSize, formatDateTime } from '../utils/helpers'

export function EditModal({ doc, onClose, onSave }) {
  const [form, setForm] = useState({
    name: doc.name,
    description: doc.description || '',
    category: doc.category,
    tags: [...doc.tags],
  })
  const [tagInput, setTagInput] = useState('')

  const addTag = () => {
    const t = tagInput.trim().toLowerCase().replace(/[^a-z0-9-]/g, '')
    if (t && !form.tags.includes(t)) {
      setForm((p) => ({ ...p, tags: [...p.tags, t] }))
    }
    setTagInput('')
  }

  const removeTag = (tag) => {
    setForm((p) => ({ ...p, tags: p.tags.filter((t) => t !== tag) }))
  }

  const handleSave = () => {
    onSave(doc.id, form)
    onClose()
  }

  const inputClass =
    'w-full rounded-lg border border-border bg-bg-surface px-3 py-2 text-[13.5px] text-text-primary focus:border-primary focus:outline-none'

  return (
    <Modal
      onClose={onClose}
      headerLeft={
        <div className="flex items-center gap-3">
          <FileIcon type={doc.type} size={38} />
          <div>
            <div className="font-display text-[17px] font-bold text-text-primary">Edit Document</div>
            <div className="mt-0.5 text-xs text-text-muted">
              {formatFileSize(doc.size)} · {formatDateTime(doc.uploadedAt)}
            </div>
          </div>
        </div>
      }
      footer={
        <>
          <ModalFooterButton onClick={onClose}>Cancel</ModalFooterButton>
          <ModalFooterButton variant="success" onClick={handleSave}>
            <Save size={14} /> Save Changes
          </ModalFooterButton>
        </>
      }
    >
      <div className="flex flex-col gap-4 p-6">
        <div>
          <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-wide text-text-secondary">
            File Name
          </label>
          <input
            className={inputClass}
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
          />
        </div>

        <div>
          <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-wide text-text-secondary">
            Description
          </label>
          <textarea
            className={`${inputClass} min-h-20 resize-y`}
            value={form.description}
            onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            placeholder="Add a description..."
          />
        </div>

        <div>
          <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-wide text-text-secondary">
            Category
          </label>
          <select
            className={`${inputClass} cursor-pointer`}
            value={form.category}
            onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
          >
            {CATEGORIES.filter((c) => c !== 'All').map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-wide text-text-secondary">
            Tags
          </label>
          <div className="flex items-center gap-2">
            <input
              className={`${inputClass} flex-1`}
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              placeholder="Add a tag..."
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  addTag()
                }
              }}
            />
            <button
              type="button"
              onClick={addTag}
              className="flex items-center gap-1 rounded-lg bg-primary px-3.5 py-2 text-[13px] text-white"
            >
              <Plus size={14} /> Add
            </button>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {form.tags.map((t) => (
              <span
                key={t}
                className="flex items-center gap-1 rounded-md border border-border-bright bg-bg-elevated px-2 py-1 text-xs text-text-secondary"
              >
                #{t}
                <button
                  type="button"
                  onClick={() => removeTag(t)}
                  className="text-text-muted hover:text-text-primary"
                  aria-label={`Remove tag ${t}`}
                >
                  <X size={11} />
                </button>
              </span>
            ))}
            {form.tags.length === 0 && (
              <span className="text-xs text-text-muted">No tags yet</span>
            )}
          </div>
        </div>
      </div>
    </Modal>
  )
}
