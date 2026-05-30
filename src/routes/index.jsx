import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from '../components/layout/AppLayout'
import { DocumentsPage } from '../pages/DocumentsPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<DocumentsPage view="all" />} />
        <Route path="starred" element={<DocumentsPage view="starred" />} />
        <Route path="recent" element={<DocumentsPage view="recent" />} />
        <Route path="category/:categoryName" element={<DocumentsPage view="all" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
