import { FILE_TYPE_CONFIG, formatFileSize } from '../utils/helpers'

export function StatsBar({ documents }) {
  const totalSize = documents.reduce((sum, d) => sum + d.size, 0)
  const typeCounts = documents.reduce((acc, d) => {
    acc[d.type] = (acc[d.type] || 0) + 1
    return acc
  }, {})

  const topTypes = Object.entries(typeCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)

  return (
    <div className="flex shrink-0 items-center gap-5 overflow-x-auto border-b border-border bg-bg-surface px-5 py-2.5">
      <div className="flex shrink-0 items-center gap-1.5">
        <span className="font-display text-[22px] font-extrabold text-text-primary">
          {documents.length}
        </span>
        <span className="text-xs leading-tight text-text-muted">
          total
          <br />
          docs
        </span>
      </div>

      <div className="h-7 w-px shrink-0 bg-border" />

      <div className="flex shrink-0 items-center gap-1.5">
        <span className="font-display text-[15px] font-bold text-text-primary">
          {formatFileSize(totalSize)}
        </span>
        <span className="text-xs text-text-muted">total size</span>
      </div>

      <div className="h-7 w-px shrink-0 bg-border" />

      <div className="flex items-center gap-2">
        {topTypes.map(([type, count]) => {
          const config = FILE_TYPE_CONFIG[type] || FILE_TYPE_CONFIG.text
          return (
            <div
              key={type}
              className="flex shrink-0 items-center gap-1 rounded-md px-2 py-1"
              style={{ background: config.bg }}
            >
              <span className="text-xs font-semibold" style={{ color: config.color }}>
                {config.label}
              </span>
              <span className="text-[11px] opacity-75" style={{ color: config.color }}>
                {count}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
