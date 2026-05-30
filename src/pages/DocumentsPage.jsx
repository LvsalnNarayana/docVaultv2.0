import { useMemo, useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Header } from '../components/layout/Header'
import { useDocumentsContext } from '../context/DocumentsContext'
import { DocumentCard } from '../features/documents/components/DocumentCard'
import { DocumentList } from '../features/documents/components/DocumentList'
import { EmptyState } from '../features/documents/components/EmptyState'
import { StatsBar } from '../features/documents/components/StatsBar'
import { Toolbar } from '../features/documents/components/Toolbar'
import {
  filterDocuments,
  getEmptyStateType,
  getPageTitle,
} from '../features/documents/utils/helpers'

export function DocumentsPage({ view = 'all' }) {
  const { categoryName } = useParams()
  const categoryFromRoute = categoryName ? decodeURIComponent(categoryName) : 'All'

  const {
    documents,
    selectedIds,
    deleteDocument,
    deleteSelected,
    toggleStar,
    toggleSelect,
    selectAll,
    clearSelection,
    setUploadOpen,
    setViewDoc,
    handleEdit,
    downloadDocument,
    handleDownloadSelected,
    isLoading,
    error,
  } = useDocumentsContext()

  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('uploaded')
  const [viewMode, setViewMode] = useState('grid')
  const [categoryFilter, setCategoryFilter] = useState('All')

  useEffect(() => {
    if (view === 'all' && categoryFromRoute !== 'All') {
      setCategoryFilter(categoryFromRoute)
    }
  }, [view, categoryFromRoute])

  const activeCategory = view === 'all' && categoryFromRoute !== 'All'
    ? categoryFromRoute
    : categoryFilter

  const filteredDocs = useMemo(() => {
    let base = documents
    if (view === 'starred') base = documents.filter((d) => d.starred)
    if (view === 'recent') {
      base = [...documents]
        .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
        .slice(0, 20)
    }
    return filterDocuments(base, {
      search,
      category: view === 'all' ? activeCategory : 'All',
      sortBy,
      filterStarred: false,
    })
  }, [documents, view, search, activeCategory, sortBy])

  const title = getPageTitle(view, activeCategory)
  const emptyType = getEmptyStateType(search, view)

  const docActions = {
    onSelect: toggleSelect,
    onStar: toggleStar,
    onView: setViewDoc,
    onEdit: handleEdit,
    onDelete: deleteDocument,
    onDownload: downloadDocument,
  }

  return (
    <>
      <Header title={title} />

      <Toolbar
        search={search}
        setSearch={setSearch}
        sortBy={sortBy}
        setSortBy={setSortBy}
        category={categoryFilter}
        setCategory={setCategoryFilter}
        viewMode={viewMode}
        setViewMode={setViewMode}
        selectedIds={selectedIds}
        onDeleteSelected={() => {
          deleteSelected()
          clearSelection()
        }}
        onUploadClick={() => setUploadOpen(true)}
        onClearSelection={clearSelection}
        onDownloadSelected={handleDownloadSelected}
      />

      <StatsBar documents={filteredDocs} />

      <div className="flex-1 overflow-y-auto p-5">
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-20 text-text-muted">
            <div className="animate-spin-slow mb-3 size-8 rounded-full border-[3px] border-border border-t-primary" />
            <p className="text-sm">Loading documents...</p>
          </div>
        )}

        {!isLoading && error && (
          <div className="mb-4 rounded-lg border border-secondary/30 bg-secondary/10 px-4 py-3 text-sm text-secondary">
            {error} — showing cached sample data.
          </div>
        )}

        {!isLoading && filteredDocs.length > 0 && viewMode === 'grid' && (
          <>
            <div className="mb-3 flex items-center gap-3 text-[12.5px] text-text-muted">
              <span>
                {filteredDocs.length} document{filteredDocs.length !== 1 ? 's' : ''}
              </span>
              {selectedIds.size > 0 ? (
                <button
                  type="button"
                  onClick={clearSelection}
                  className="text-primary hover:opacity-80"
                >
                  Deselect all
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => selectAll(filteredDocs.map((d) => d.id))}
                  className="text-primary hover:opacity-80"
                >
                  Select all
                </button>
              )}
            </div>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-3">
              {filteredDocs.map((doc) => (
                <DocumentCard
                  key={doc.id}
                  doc={doc}
                  selected={selectedIds.has(doc.id)}
                  {...docActions}
                />
              ))}
            </div>
          </>
        )}

        {!isLoading && filteredDocs.length > 0 && viewMode === 'list' && (
          <DocumentList
            documents={filteredDocs}
            selectedIds={selectedIds}
            onSelectAll={selectAll}
            onClearAll={clearSelection}
            {...docActions}
          />
        )}

        {!isLoading && filteredDocs.length === 0 && (
          <EmptyState type={emptyType} onUploadClick={() => setUploadOpen(true)} />
        )}
      </div>
    </>
  )
}
