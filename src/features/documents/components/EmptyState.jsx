import { CloudUpload, Search, Star } from 'lucide-react'

const CONFIGS = {
  empty: {
    icon: CloudUpload,
    title: 'No documents yet',
    desc: 'Upload your first document to get started with DocVault.',
    showUpload: true,
  },
  search: {
    icon: Search,
    title: 'No results found',
    desc: "Try adjusting your search terms or filters to find what you're looking for.",
    showUpload: false,
  },
  starred: {
    icon: Star,
    title: 'No starred documents',
    desc: 'Star documents to pin them here for quick access.',
    showUpload: false,
  },
}

export function EmptyState({ type, onUploadClick }) {
  const config = CONFIGS[type] || CONFIGS.empty
  const Icon = config.icon

  return (
    <div className="animate-fade-in flex flex-col items-center justify-center px-6 py-20 text-center">
      <div className="mb-5 flex size-[72px] items-center justify-center rounded-[20px] border border-border bg-bg-card">
        <Icon size={28} className="text-text-muted" />
      </div>
      <h2 className="mb-2 font-display text-lg font-bold text-text-primary">{config.title}</h2>
      <p className="mb-6 max-w-[280px] text-[13.5px] leading-relaxed text-text-muted">
        {config.desc}
      </p>
      {config.showUpload && (
        <button
          type="button"
          onClick={onUploadClick}
          className="flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-[13.5px] font-medium text-white transition-opacity hover:opacity-90"
        >
          <CloudUpload size={15} />
          Upload Document
        </button>
      )}
    </div>
  )
}
