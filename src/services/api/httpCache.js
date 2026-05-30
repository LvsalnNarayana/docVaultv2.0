/** In-memory HTTP response cache with TTL (complements browser HTTP cache) */
class HttpCacheStore {
  constructor() {
    /** @type {Map<string, { expiresAt: number, data: unknown, etag?: string }>} */
    this.store = new Map()
  }

  /** @param {string} key */
  get(key) {
    const entry = this.store.get(key)
    if (!entry) return null

    if (Date.now() > entry.expiresAt) {
      this.store.delete(key)
      return null
    }

    return entry
  }

  /** @param {string} key @param {unknown} data @param {number} ttlMs @param {string} [etag] */
  set(key, data, ttlMs, etag) {
    this.store.set(key, {
      data,
      etag,
      expiresAt: Date.now() + ttlMs,
    })
  }

  /** @param {string} key */
  delete(key) {
    this.store.delete(key)
  }

  /** @param {string} prefix */
  deleteByPrefix(prefix) {
    for (const key of this.store.keys()) {
      if (key.startsWith(prefix)) this.store.delete(key)
    }
  }

  clear() {
    this.store.clear()
  }
}

export const httpCache = new HttpCacheStore()

export function buildCacheKey(method, url) {
  return `${method.toUpperCase()}:${url}`
}
