import { apiClient, apiConfig, CachePolicy } from '../../../services/api'
import { SAMPLE_DOCUMENTS } from '../data/sampleDocuments'
import { mapDocumentFromApi, mapDocumentsFromApi, mapDocumentToApi } from './documentMapper'
import { DOCUMENT_ENDPOINTS } from './endpoints'
import { getFileType } from '../utils/helpers'

const MOCK_DELAY_MS = 400

function mockDelay(result) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(result), MOCK_DELAY_MS)
  })
}

/**
 * Documents API service — all document HTTP calls go through here.
 * Uses mock data when VITE_USE_MOCK_API=true or VITE_API_BASE_URL is unset.
 */
export const documentsApi = {
  /** GET /documents — list all documents (cached) */
  async fetchAll(params = {}) {
    if (apiConfig.useMockApi) {
      const data = mapDocumentsFromApi(SAMPLE_DOCUMENTS)
      return mockDelay({ data, fromCache: false, cacheLayer: 'mock' })
    }

    const result = await apiClient.get(DOCUMENT_ENDPOINTS.LIST, {
      params,
      cachePolicy: CachePolicy.DEFAULT,
    })

    return { ...result, data: mapDocumentsFromApi(result.data) }
  },

  /** GET /documents/:id — single document (force cache) */
  async fetchById(id) {
    if (apiConfig.useMockApi) {
      const raw = SAMPLE_DOCUMENTS.find((doc) => doc.id === String(id))
      if (!raw) throw new Error(`Document ${id} not found`)
      return mockDelay({ data: mapDocumentFromApi(raw), fromCache: false, cacheLayer: 'mock' })
    }

    const result = await apiClient.get(DOCUMENT_ENDPOINTS.BY_ID(id), {
      cachePolicy: CachePolicy.FORCE_CACHE,
    })

    return { ...result, data: mapDocumentFromApi(result.data) }
  },

  /** POST /documents/upload — upload files (no cache) */
  async upload(files) {
    if (apiConfig.useMockApi) {
      const uploaded = files.map((file, index) =>
        mapDocumentFromApi({
          id: `${Date.now()}-${index}`,
          name: file.name,
          type: getFileType(file.name),
          size: file.size,
          category: 'Uncategorized',
          tags: [],
          uploadedAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          description: '',
          starred: false,
        }),
      )
      return mockDelay({ data: uploaded, fromCache: false })
    }

    const formData = new FormData()
    files.forEach((file) => formData.append('files', file))

    const result = await apiClient.request('POST', DOCUMENT_ENDPOINTS.UPLOAD, {
      body: formData,
      headers: { Accept: 'application/json' },
      cachePolicy: CachePolicy.NO_CACHE,
    })

    apiClient.invalidateCache(DOCUMENT_ENDPOINTS.LIST)
    return { ...result, data: mapDocumentsFromApi(result.data) }
  },

  /** PATCH /documents/:id — update metadata (no cache) */
  async update(id, updates) {
    if (apiConfig.useMockApi) {
      return mockDelay({
        data: mapDocumentFromApi({ id, ...mapDocumentToApi(updates), ...updates }),
        fromCache: false,
      })
    }

    const result = await apiClient.patch(DOCUMENT_ENDPOINTS.BY_ID(id), mapDocumentToApi(updates), {
      cachePolicy: CachePolicy.NO_CACHE,
    })

    apiClient.invalidateCache(DOCUMENT_ENDPOINTS.LIST)
    apiClient.invalidateCache(DOCUMENT_ENDPOINTS.BY_ID(id))
    return { ...result, data: mapDocumentFromApi(result.data) }
  },

  /** DELETE /documents/:id */
  async remove(id) {
    if (apiConfig.useMockApi) {
      return mockDelay({ data: { id }, fromCache: false })
    }

    const result = await apiClient.delete(DOCUMENT_ENDPOINTS.BY_ID(id))
    apiClient.invalidateCache(DOCUMENT_ENDPOINTS.LIST)
    apiClient.invalidateCache(DOCUMENT_ENDPOINTS.BY_ID(id))
    return result
  },

  /** POST /documents/:id/star — toggle star */
  async toggleStar(id, starred) {
    if (apiConfig.useMockApi) {
      return mockDelay({ data: { id, starred }, fromCache: false })
    }

    const result = await apiClient.post(DOCUMENT_ENDPOINTS.STAR(id), { starred })
    apiClient.invalidateCache(DOCUMENT_ENDPOINTS.LIST)
    apiClient.invalidateCache(DOCUMENT_ENDPOINTS.BY_ID(id))
    return result
  },

  /** POST /documents/bulk-delete */
  async bulkDelete(ids) {
    if (apiConfig.useMockApi) {
      return mockDelay({ data: { deletedIds: ids }, fromCache: false })
    }

    const result = await apiClient.post(DOCUMENT_ENDPOINTS.BULK_DELETE, { ids })
    apiClient.invalidateCache(DOCUMENT_ENDPOINTS.LIST)
    ids.forEach((id) => apiClient.invalidateCache(DOCUMENT_ENDPOINTS.BY_ID(id)))
    return result
  },
}
