import { useDocumentsContext } from '../../../context/DocumentsContext'
import { UploadModal } from './UploadModal'
import { EditModal } from './EditModal'
import { ViewModal } from './ViewModal'

export function DocumentModals() {
  const {
    uploadOpen,
    setUploadOpen,
    editDoc,
    setEditDoc,
    viewDoc,
    setViewDoc,
    addDocuments,
    updateDocument,
    handleEdit,
    downloadDocument,
    toggleStar,
  } = useDocumentsContext()

  return (
    <>
      {uploadOpen && (
        <UploadModal
          onClose={() => setUploadOpen(false)}
          onUpload={(files) => {
            addDocuments(files)
            setUploadOpen(false)
          }}
        />
      )}

      {editDoc && (
        <EditModal
          doc={editDoc}
          onClose={() => setEditDoc(null)}
          onSave={updateDocument}
        />
      )}

      {viewDoc && (
        <ViewModal
          doc={viewDoc}
          onClose={() => setViewDoc(null)}
          onEdit={handleEdit}
          onDownload={downloadDocument}
          onStar={toggleStar}
        />
      )}
    </>
  )
}
