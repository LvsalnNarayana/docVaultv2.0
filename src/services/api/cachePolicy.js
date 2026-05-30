/**
 * Cache policies combine browser HTTP cache (fetch `cache` option)
 * with an optional in-memory layer for fast repeat reads.
 *
 * @typedef {Object} CachePolicy
 * @property {RequestCache} browserCache - Native fetch cache mode
 * @property {boolean} memoryCache - Enable in-memory TTL cache
 * @property {number} [ttlMs] - Memory cache TTL in milliseconds
 * @property {boolean} [staleWhileRevalidate] - Return stale memory entry while refreshing
 */

/** @type {Record<string, CachePolicy>} */
export const CachePolicy = {
  /** Mutations and sensitive reads — never cache */
  NO_CACHE: {
    browserCache: 'no-store',
    memoryCache: false,
  },

  /** Default GET — browser cache + 60s memory cache */
  DEFAULT: {
    browserCache: 'default',
    memoryCache: true,
    ttlMs: 60_000,
  },

  /** Prefer cached response — good for static reference data */
  FORCE_CACHE: {
    browserCache: 'force-cache',
    memoryCache: true,
    ttlMs: 5 * 60_000,
  },

  /** Always revalidate with server; browser may return 304 */
  REVALIDATE: {
    browserCache: 'no-cache',
    memoryCache: true,
    ttlMs: 30_000,
    staleWhileRevalidate: true,
  },

  /** Read-only offline-friendly cache */
  ONLY_IF_CACHED: {
    browserCache: 'only-if-cached',
    memoryCache: true,
    ttlMs: 10 * 60_000,
  },
}

export const DEFAULT_CACHE_POLICY = CachePolicy.DEFAULT
