import { createContext, useContext, useMemo, useState } from 'react'
import { useDocuments, downloadDocument } from '../features/documents/hooks/useDocuments'

const DocumentsContext = createContext(null)

export function DocumentsProvider({ children }) {
  const docState = useDocuments()
  const [uploadOpen, setUploadOpen] = useState(false)
  const [editDoc, setEditDoc] = useState(null)
  const [viewDoc, setViewDoc] = useState(null)

  const handleEdit = (doc) => {
    setViewDoc(null)
    setEditDoc(doc)
  }

  const handleDownloadSelected = () => {
    const selectedDocs = docState.documents.filter((d) => docState.selectedIds.has(d.id))
    selectedDocs.forEach((doc) => downloadDocument(doc))
    docState.clearSelection()
  }

  const value = useMemo(
    () => ({
      ...docState,
      uploadOpen,
      setUploadOpen,
      editDoc,
      setEditDoc,
      viewDoc,
      setViewDoc,
      handleEdit,
      downloadDocument,
      handleDownloadSelected,
    }),
    [docState, uploadOpen, editDoc, viewDoc],
  )

  return <DocumentsContext.Provider value={value}>{children}</DocumentsContext.Provider>
}

export function useDocumentsContext() {
  const ctx = useContext(DocumentsContext)
  if (!ctx) throw new Error('useDocumentsContext must be used within DocumentsProvider')
  return ctx
}
