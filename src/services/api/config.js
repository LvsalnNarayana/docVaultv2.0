/** Central API configuration — override via Vite env variables */
export const apiConfig = {
  baseUrl: import.meta.env.VITE_API_BASE_URL ?? '',
  timeoutMs: Number(import.meta.env.VITE_API_TIMEOUT_MS ?? 15000),
  useMockApi: import.meta.env.VITE_USE_MOCK_API === 'true' || !import.meta.env.VITE_API_BASE_URL,
  defaultHeaders: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
}

export function buildUrl(path, params = {}) {
  const base = apiConfig.baseUrl.replace(/\/$/, '')
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  const url = base ? `${base}${normalizedPath}` : normalizedPath

  const searchParams = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.set(key, String(value))
    }
  })

  const query = searchParams.toString()
  return query ? `${url}?${query}` : url
}
