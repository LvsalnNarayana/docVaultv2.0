/** Document resource endpoint paths */
export const DOCUMENT_ENDPOINTS = {
  LIST: '/documents',
  BY_ID: (id) => `/documents/${id}`,
  STAR: (id) => `/documents/${id}/star`,
  UPLOAD: '/documents/upload',
  BULK_DELETE: '/documents/bulk-delete',
}
