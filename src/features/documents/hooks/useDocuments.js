import { useState, useCallback, useEffect } from 'react'
import { apiClient } from '../../../services/api'
import { documentsApi } from '../api/documentsApi'
import { mapDocumentsFromApi } from '../api/documentMapper'
import { SAMPLE_DOCUMENTS } from '../data/sampleDocuments'
import { getFileType } from '../utils/helpers'

export function useDocuments() {
  const [documents, setDocuments] = useState([])
  const [selectedIds, setSelectedIds] = useState(new Set())
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  const loadDocuments = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      const result = await documentsApi.fetchAll()
      setDocuments(result.data)
    } catch (err) {
      setError(err.message ?? 'Failed to load documents')
      setDocuments(mapDocumentsFromApi(SAMPLE_DOCUMENTS))
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    loadDocuments()
  }, [loadDocuments])

  const addDocuments = useCallback(async (files) => {
    try {
      const result = await documentsApi.upload(files)
      const uploaded = result.data.map((doc, index) => ({
        ...doc,
        content: files[index] ?? null,
      }))
      setDocuments((prev) => [...uploaded, ...prev])
      return uploaded
    } catch {
      const fallback = files.map((file) => ({
        id: Date.now().toString() + Math.random().toString(36).slice(2),
        name: file.name,
        type: getFileType(file.name),
        size: file.size,
        category: 'Uncategorized',
        tags: [],
        uploadedAt: new Date(),
        updatedAt: new Date(),
        description: '',
        content: file,
        starred: false,
      }))
      setDocuments((prev) => [...fallback, ...prev])
      return fallback
    }
  }, [])

  const updateDocument = useCallback(async (id, updates) => {
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id === id ? { ...doc, ...updates, updatedAt: new Date() } : doc,
      ),
    )

    try {
      await documentsApi.update(id, updates)
      apiClient.invalidateCache('/documents')
    } catch {
      // Optimistic update kept on failure
    }
  }, [])

  const deleteDocument = useCallback(async (id) => {
    setDocuments((prev) => prev.filter((doc) => doc.id !== id))
    setSelectedIds((prev) => {
      const next = new Set(prev)
      next.delete(id)
      return next
    })

    try {
      await documentsApi.remove(id)
    } catch {
      await loadDocuments()
    }
  }, [loadDocuments])

  const deleteSelected = useCallback(async () => {
    const ids = [...selectedIds]
    setDocuments((prev) => prev.filter((doc) => !selectedIds.has(doc.id)))
    setSelectedIds(new Set())

    try {
      await documentsApi.bulkDelete(ids)
    } catch {
      await loadDocuments()
    }
  }, [selectedIds, loadDocuments])

  const toggleStar = useCallback(async (id) => {
    let nextStarred = false
    setDocuments((prev) =>
      prev.map((doc) => {
        if (doc.id === id) {
          nextStarred = !doc.starred
          return { ...doc, starred: nextStarred }
        }
        return doc
      }),
    )

    try {
      await documentsApi.toggleStar(id, nextStarred)
    } catch {
      // Revert on failure
      setDocuments((prev) =>
        prev.map((doc) => (doc.id === id ? { ...doc, starred: !nextStarred } : doc)),
      )
    }
  }, [])

  const toggleSelect = useCallback((id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const selectAll = useCallback((ids) => {
    setSelectedIds(new Set(ids))
  }, [])

  const clearSelection = useCallback(() => {
    setSelectedIds(new Set())
  }, [])

  return {
    documents,
    selectedIds,
    isLoading,
    error,
    reloadDocuments: loadDocuments,
    addDocuments,
    updateDocument,
    deleteDocument,
    deleteSelected,
    toggleStar,
    toggleSelect,
    selectAll,
    clearSelection,
  }
}

export function downloadDocument(doc) {
  const a = document.createElement('a')
  if (doc.content) {
    a.href = URL.createObjectURL(doc.content)
  } else {
    a.href = '#'
  }
  a.download = doc.name
  a.click()
}
