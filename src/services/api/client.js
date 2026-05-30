import { apiConfig, buildUrl } from './config'
import { ApiError } from './errors'
import { CachePolicy, DEFAULT_CACHE_POLICY } from './cachePolicy'
import { httpCache, buildCacheKey } from './httpCache'

/**
 * Abstract HTTP client for all API calls.
 * Uses browser fetch cache + optional in-memory TTL cache.
 */
class ApiClient {
  /** @param {string} method @param {string} path @param {object} [options] */
  async request(method, path, options = {}) {
    const {
      params,
      body,
      headers = {},
      cachePolicy = DEFAULT_CACHE_POLICY,
      signal,
    } = options

    const url = buildUrl(path, params)
    const cacheKey = buildCacheKey(method, url)
    const isGet = method.toUpperCase() === 'GET'

    if (isGet && cachePolicy.memoryCache) {
      const cached = httpCache.get(cacheKey)
      if (cached) {
        if (cachePolicy.staleWhileRevalidate) {
          this.refreshInBackground(method, path, options, cacheKey, cachePolicy)
        }
        return {
          data: cached.data,
          status: 200,
          fromCache: true,
          cacheLayer: 'memory',
        }
      }
    }

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), apiConfig.timeoutMs)
    const mergedSignal = signal ?? controller.signal

    try {
      const requestHeaders = {
        ...apiConfig.defaultHeaders,
        ...headers,
      }

      const isFormData = typeof FormData !== 'undefined' && body instanceof FormData
      if (isFormData) {
        delete requestHeaders['Content-Type']
      }

      const cachedEntry = isGet ? httpCache.get(cacheKey) : null
      if (cachedEntry?.etag) {
        requestHeaders['If-None-Match'] = cachedEntry.etag
      }

      const response = await fetch(url, {
        method: method.toUpperCase(),
        headers: requestHeaders,
        body:
          body === undefined
            ? undefined
            : isFormData
              ? body
              : JSON.stringify(body),
        cache: cachePolicy.browserCache,
        signal: mergedSignal,
      })

      if (response.status === 304 && cachedEntry) {
        return {
          data: cachedEntry.data,
          status: 304,
          fromCache: true,
          cacheLayer: 'browser',
        }
      }

      if (!response.ok) {
        throw await ApiError.fromResponse(response, url)
      }

      const data = await parseResponseBody(response)
      const etag = response.headers.get('etag') ?? undefined

      if (isGet && cachePolicy.memoryCache) {
        httpCache.set(cacheKey, data, cachePolicy.ttlMs ?? 60_000, etag)
      }

      if (!isGet) {
        this.invalidateRelatedCache(path)
      }

      return {
        data,
        status: response.status,
        fromCache: false,
        cacheLayer: null,
      }
    } catch (error) {
      if (error.name === 'AbortError') {
        throw new ApiError('Request timed out', { url })
      }
      throw error
    } finally {
      clearTimeout(timeoutId)
    }
  }

  async refreshInBackground(method, path, options, cacheKey, cachePolicy) {
    try {
      const result = await this.request(method, path, {
        ...options,
        cachePolicy: { ...cachePolicy, staleWhileRevalidate: false },
      })
      httpCache.set(cacheKey, result.data, cachePolicy.ttlMs ?? 60_000)
    } catch {
      // Background refresh failures are non-fatal
    }
  }

  invalidateRelatedCache(path) {
    const resourcePrefix = path.split('/').slice(0, 2).join('/')
    httpCache.deleteByPrefix(`GET:${apiConfig.baseUrl}${resourcePrefix}`)
    httpCache.deleteByPrefix(`GET:${resourcePrefix}`)
  }

  invalidateCache(path, params) {
    const url = buildUrl(path, params)
    httpCache.delete(buildCacheKey('GET', url))
  }

  invalidateCachePrefix(prefix) {
    httpCache.deleteByPrefix(prefix)
  }

  get(path, options) {
    return this.request('GET', path, options)
  }

  post(path, body, options) {
    return this.request('POST', path, { ...options, body, cachePolicy: CachePolicy.NO_CACHE })
  }

  put(path, body, options) {
    return this.request('PUT', path, { ...options, body, cachePolicy: CachePolicy.NO_CACHE })
  }

  patch(path, body, options) {
    return this.request('PATCH', path, { ...options, body, cachePolicy: CachePolicy.NO_CACHE })
  }

  delete(path, options) {
    return this.request('DELETE', path, { ...options, cachePolicy: CachePolicy.NO_CACHE })
  }
}

async function parseResponseBody(response) {
  if (response.status === 204) return null

  const contentType = response.headers.get('content-type') ?? ''
  if (contentType.includes('application/json')) {
    return response.json()
  }

  return response.text()
}

export const apiClient = new ApiClient()
