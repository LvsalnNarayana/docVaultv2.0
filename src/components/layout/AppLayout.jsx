import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { useDocumentsContext } from '../../context/DocumentsContext'
import { DocumentModals } from '../../features/documents/components/DocumentModals'

export function AppLayout() {
  const { documents } = useDocumentsContext()

  return (
    <div className="flex h-screen overflow-hidden bg-bg-deep">
      <Sidebar documents={documents} />

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <Outlet />
      </div>

      <DocumentModals />
    </div>
  )
}
