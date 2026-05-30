export function getFileType(name) {
  const ext = name.split('.').pop().toLowerCase()
  if (['pdf'].includes(ext)) return 'pdf'
  if (['doc', 'docx'].includes(ext)) return 'docx'
  if (['xls', 'xlsx', 'csv'].includes(ext)) return 'spreadsheet'
  if (['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg'].includes(ext)) return 'image'
  if (['mp4', 'mov', 'avi'].includes(ext)) return 'video'
  if (['zip', 'rar', '7z', 'tar'].includes(ext)) return 'archive'
  if (['js', 'ts', 'jsx', 'tsx', 'py', 'rb', 'java', 'c', 'cpp', 'go'].includes(ext)) return 'code'
  return 'text'
}

export function formatFileSize(bytes) {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`
}

export function formatDate(date) {
  if (!date) return ''
  const d = new Date(date)
  const now = new Date()
  const diff = now - d
  const days = Math.floor(diff / 86400000)
  if (days === 0) return 'Today'
  if (days === 1) return 'Yesterday'
  if (days < 7) return `${days} days ago`
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export function formatDateTime(date) {
  if (!date) return ''
  const d = new Date(date)
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export const FILE_TYPE_CONFIG = {
  pdf: { label: 'PDF', color: '#e8685a', bg: 'rgba(232, 104, 90, 0.12)' },
  docx: { label: 'DOCX', color: '#4f8ef7', bg: 'rgba(79, 142, 247, 0.12)' },
  spreadsheet: { label: 'Sheet', color: '#3ecf8e', bg: 'rgba(62, 207, 142, 0.12)' },
  image: { label: 'Image', color: '#c084fc', bg: 'rgba(192, 132, 252, 0.12)' },
  video: { label: 'Video', color: '#fb923c', bg: 'rgba(251, 146, 60, 0.12)' },
  archive: { label: 'Archive', color: '#f5a623', bg: 'rgba(245, 166, 35, 0.12)' },
  code: { label: 'Code', color: '#34d399', bg: 'rgba(52, 211, 153, 0.12)' },
  text: { label: 'Text', color: '#94a3b8', bg: 'rgba(148, 163, 184, 0.12)' },
}

export const CATEGORIES = [
  'All',
  'Finance',
  'Product',
  'Design',
  'HR',
  'Engineering',
  'Marketing',
  'Legal',
  'Uncategorized',
]

export function filterDocuments(documents, { search, category, sortBy, filterStarred }) {
  let result = [...documents]

  if (filterStarred) {
    result = result.filter((d) => d.starred)
  }

  if (category && category !== 'All') {
    result = result.filter((d) => d.category === category)
  }

  if (search.trim()) {
    const q = search.toLowerCase()
    result = result.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.tags.some((t) => t.toLowerCase().includes(q)),
    )
  }

  result.sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name)
      case 'size':
        return b.size - a.size
      case 'type':
        return a.type.localeCompare(b.type)
      case 'updated':
        return new Date(b.updatedAt) - new Date(a.updatedAt)
      case 'uploaded':
      default:
        return new Date(b.uploadedAt) - new Date(a.uploadedAt)
    }
  })

  return result
}

export const VIEW_TITLES = {
  all: 'All Documents',
  starred: 'Starred',
  recent: 'Recently Updated',
}

export function getPageTitle(view, category) {
  if (view === 'all' && category !== 'All') return category
  return VIEW_TITLES[view] || 'Documents'
}

export function getEmptyStateType(search, view) {
  if (search) return 'search'
  if (view === 'starred') return 'starred'
  return 'empty'
}
