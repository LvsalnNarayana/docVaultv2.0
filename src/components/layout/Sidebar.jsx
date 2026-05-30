import { NavLink } from 'react-router-dom'
import { LayoutGrid, Star, Clock, FolderOpen, HardDrive } from 'lucide-react'
import { CATEGORIES } from '../../features/documents/utils/helpers'
import { cn } from '../../utils/cn'

function NavItem({ to, icon: Icon, label, count, end = false }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        cn(
          'mb-0.5 flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13.5px] transition-all',
          isActive
            ? 'bg-[var(--primary-glow)] font-medium text-primary'
            : 'text-text-secondary hover:bg-bg-card hover:text-text-primary',
        )
      }
    >
      <Icon size={16} className="shrink-0" />
      {label}
      {count !== null && count !== undefined && (
        <span className="ml-auto rounded-full bg-bg-elevated px-1.5 py-px text-[11px] text-text-muted">
          {count}
        </span>
      )}
    </NavLink>
  )
}

export function Sidebar({ documents }) {
  const starredCount = documents.filter((d) => d.starred).length

  const navItems = [
    { to: '/', label: 'All Documents', icon: LayoutGrid, count: documents.length, end: true },
    { to: '/starred', label: 'Starred', icon: Star, count: starredCount },
    { to: '/recent', label: 'Recent', icon: Clock, count: null },
  ]

  return (
    <aside className="flex h-full w-[220px] min-w-[220px] flex-col overflow-hidden border-r border-border bg-bg-surface">
      <div className="border-b border-border px-5 py-5 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary">
            <HardDrive size={16} color="#fff" />
          </div>
          <span className="font-display text-lg font-bold tracking-tight text-text-primary">
            DocVault
          </span>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-2.5 py-3">
        <div className="px-2.5 py-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-text-muted">
          Library
        </div>
        {navItems.map((item) => (
          <NavItem key={item.to} {...item} />
        ))}

        <div className="mt-2 px-2.5 py-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-text-muted">
          Categories
        </div>
        {CATEGORIES.filter((c) => c !== 'All').map((cat) => {
          const count = documents.filter((d) => d.category === cat).length
          if (count === 0) return null
          return (
            <NavItem
              key={cat}
              to={`/category/${encodeURIComponent(cat)}`}
              icon={FolderOpen}
              label={cat}
              count={count}
            />
          )
        })}
      </nav>

      <div className="border-t border-border p-3">
        <div className="rounded-xl bg-bg-card p-3">
          <div className="mb-2 flex justify-between text-[11px] text-text-secondary">
            <span>Storage Used</span>
            <span className="text-primary">34%</span>
          </div>
          <div className="h-1 overflow-hidden rounded-full bg-border">
            <div
              className="h-full w-[34%] rounded-full bg-gradient-to-r from-primary to-[#7cb9ff]"
            />
          </div>
          <div className="mt-1.5 text-[11px] text-text-muted">3.4 GB of 10 GB</div>
        </div>
      </div>
    </aside>
  )
}
