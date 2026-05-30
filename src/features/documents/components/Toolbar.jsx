import { Search, Upload, Grid, List, Trash2, Download, X, ChevronDown } from 'lucide-react'
import { CATEGORIES } from '../utils/helpers'
import { cn } from '../../../utils/cn'

function SelectField({ value, onChange, children, minWidth = 'min-w-[120px]' }) {
  return (
    <div className={cn('relative', minWidth)}>
      <select
        value={value}
        onChange={onChange}
        className="w-full cursor-pointer appearance-none rounded-xl border border-border bg-bg-card px-3 py-2 pr-7 text-[13px] text-text-secondary focus:border-primary focus:outline-none"
      >
        {children}
      </select>
      <ChevronDown
        size={13}
        className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-text-muted"
      />
    </div>
  )
}

function IconButton({ active, onClick, title, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className={cn(
        'flex size-9 shrink-0 items-center justify-center rounded-lg border transition-all',
        active
          ? 'border-primary bg-[var(--primary-glow)] text-primary'
          : 'border-border bg-bg-card text-text-secondary hover:border-border-bright hover:text-text-primary',
      )}
    >
      {children}
    </button>
  )
}

export function Toolbar({
  search,
  setSearch,
  sortBy,
  setSortBy,
  category,
  setCategory,
  viewMode,
  setViewMode,
  selectedIds,
  onDeleteSelected,
  onUploadClick,
  onClearSelection,
  onDownloadSelected,
}) {
  return (
    <>
      <div className="flex shrink-0 flex-wrap items-center gap-2.5 border-b border-border bg-bg-surface px-5 py-3.5">
        <div className="relative min-w-[200px] max-w-[420px] flex-1">
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
          />
          <input
            type="search"
            placeholder="Search documents, tags, categories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-border bg-bg-card py-2 pl-9 pr-3 text-[13px] text-text-primary placeholder:text-text-muted focus:border-primary focus:outline-none"
          />
        </div>

        <SelectField value={category} onChange={(e) => setCategory(e.target.value)}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </SelectField>

        <SelectField value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="uploaded">Date Uploaded</option>
          <option value="updated">Date Updated</option>
          <option value="name">Name A–Z</option>
          <option value="size">File Size</option>
          <option value="type">File Type</option>
        </SelectField>

        <div className="h-5 w-px bg-border" />

        <IconButton active={viewMode === 'grid'} onClick={() => setViewMode('grid')} title="Grid view">
          <Grid size={15} />
        </IconButton>
        <IconButton active={viewMode === 'list'} onClick={() => setViewMode('list')} title="List view">
          <List size={15} />
        </IconButton>

        <div className="h-5 w-px bg-border" />

        <button
          type="button"
          onClick={onUploadClick}
          className="flex shrink-0 items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-[13px] font-medium text-white transition-opacity hover:opacity-90"
        >
          <Upload size={14} />
          Upload
        </button>
      </div>

      {selectedIds.size > 0 && (
        <div className="animate-fade-in flex w-full shrink-0 items-center gap-2.5 border-b border-primary/20 bg-[var(--primary-muted)] px-5 py-2.5">
          <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-white">
            {selectedIds.size} selected
          </span>
          <button
            type="button"
            onClick={onDownloadSelected}
            className="flex items-center gap-1.5 rounded-lg border border-border bg-bg-card px-3 py-1.5 text-[12.5px] text-text-secondary transition-colors hover:text-text-primary"
          >
            <Download size={13} /> Download
          </button>
          <button
            type="button"
            onClick={onDeleteSelected}
            className="flex items-center gap-1.5 rounded-lg border border-secondary/30 bg-secondary/10 px-3 py-1.5 text-[12.5px] text-secondary transition-colors hover:bg-secondary/20"
          >
            <Trash2 size={13} /> Delete
          </button>
          <button
            type="button"
            onClick={onClearSelection}
            className="ml-auto flex items-center gap-1.5 rounded-lg border border-border bg-bg-card px-3 py-1.5 text-[12.5px] text-text-secondary transition-colors hover:text-text-primary"
          >
            <X size={13} /> Clear
          </button>
        </div>
      )}
    </>
  )
}
