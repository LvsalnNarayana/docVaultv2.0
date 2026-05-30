# API Instructions

This guide explains how HTTP calls work in DocVault v2.0, how caching is applied, and how to add a new endpoint for any feature.

---

## Overview

API calls follow a **three-layer pattern**:

```
UI / Hook  →  Feature API Service  →  ApiClient (services/api)
```

| Layer | Location | Responsibility |
|---|---|---|
| **ApiClient** | `src/services/api/` | HTTP transport, caching, errors, timeouts |
| **Feature API** | `src/features/<feature>/api/` | Endpoint paths, request/response mapping |
| **Hook / Component** | `src/features/<feature>/hooks/` or pages | When to call, loading/error state, UI updates |

Never call `fetch()` directly from components. Always go through a feature API service.

---

## How a Request Flows

Using the documents list as an example:

```
DocumentsPage
  └── useDocumentsContext()
        └── useDocuments()
              └── documentsApi.fetchAll()        ← feature API
                    └── apiClient.get('/documents')  ← abstract client
                          ├── check in-memory cache
                          ├── fetch() with browser cache mode
                          ├── parse JSON
                          └── store in memory cache (GET only)
```

### Sample call (already implemented)

```js
// src/features/documents/hooks/useDocuments.js
const result = await documentsApi.fetchAll()
setDocuments(result.data)
```

`result` shape:

```js
{
  data: [...],           // parsed response body
  status: 200,
  fromCache: false,      // true if served from cache
  cacheLayer: null,      // 'memory' | 'browser' | 'mock' | null
}
```

---

## Caching Strategy

The client uses **two cache layers**:

### 1. Browser HTTP cache

Controlled by the fetch `cache` option via `CachePolicy`:

| Policy | Browser mode | Use case |
|---|---|---|
| `CachePolicy.DEFAULT` | `default` | Normal GET requests |
| `CachePolicy.FORCE_CACHE` | `force-cache` | Static reference data |
| `CachePolicy.REVALIDATE` | `no-cache` | Always check server; may get 304 |
| `CachePolicy.NO_CACHE` | `no-store` | Mutations, sensitive reads |
| `CachePolicy.ONLY_IF_CACHED` | `only-if-cached` | Offline reads |

Your backend should send appropriate headers (`Cache-Control`, `ETag`) for browser caching to work effectively.

### 2. In-memory TTL cache

A JavaScript `Map` stores GET responses for a configurable TTL (default 60 seconds). Supports:

- **Stale-while-revalidate** — return cached data immediately, refresh in background
- **ETag / If-None-Match** — send conditional requests; handle 304 responses
- **Manual invalidation** — cleared automatically on POST/PUT/PATCH/DELETE, or manually via `apiClient.invalidateCache()`

```js
import { apiClient } from '../../services/api'

// Invalidate a specific URL
apiClient.invalidateCache('/documents')

// Invalidate all keys starting with a prefix
apiClient.invalidateCachePrefix('GET:/documents')
```

---

## Environment Configuration

```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_USE_MOCK_API=false
VITE_API_TIMEOUT_MS=15000
```

| Setting | Behavior |
|---|---|
| No `VITE_API_BASE_URL` | Mock mode — feature APIs return local sample data |
| `VITE_USE_MOCK_API=true` | Force mock even when base URL is set |
| `VITE_USE_MOCK_API=false` + base URL | Real HTTP calls to backend |

---

## Adding a New Endpoint

Follow these steps for any new feature (e.g. `users`, `folders`, `settings`).

### Step 1 — Define endpoint paths

Create `src/features/<feature>/api/endpoints.js`:

```js
export const USER_ENDPOINTS = {
  LIST: '/users',
  BY_ID: (id) => `/users/${id}`,
  PROFILE: '/users/me',
}
```

### Step 2 — Create request/response mappers (if needed)

Create `src/features/<feature>/api/userMapper.js`:

```js
export function mapUserFromApi(raw) {
  return {
    id: String(raw.id),
    name: raw.name,
    email: raw.email,
    createdAt: new Date(raw.created_at),
  }
}
```

### Step 3 — Create the feature API service

Create `src/features/<feature>/api/usersApi.js`:

```js
import { apiClient, CachePolicy } from '../../../services/api'
import { mapUserFromApi } from './userMapper'
import { USER_ENDPOINTS } from './endpoints'

export const usersApi = {
  /** GET /users — list users (cached 60s) */
  async fetchAll(params = {}) {
    const result = await apiClient.get(USER_ENDPOINTS.LIST, {
      params,
      cachePolicy: CachePolicy.DEFAULT,
    })
    return {
      ...result,
      data: result.data.map(mapUserFromApi),
    }
  },

  /** GET /users/:id — single user (prefer cache) */
  async fetchById(id) {
    const result = await apiClient.get(USER_ENDPOINTS.BY_ID(id), {
      cachePolicy: CachePolicy.FORCE_CACHE,
    })
    return { ...result, data: mapUserFromApi(result.data) }
  },

  /** PATCH /users/:id — update user (no cache) */
  async update(id, payload) {
    const result = await apiClient.patch(USER_ENDPOINTS.BY_ID(id), payload)
    apiClient.invalidateCache(USER_ENDPOINTS.LIST)
    apiClient.invalidateCache(USER_ENDPOINTS.BY_ID(id))
    return { ...result, data: mapUserFromApi(result.data) }
  },
}
```

Export from `src/features/<feature>/api/index.js`:

```js
export { usersApi } from './usersApi'
export { USER_ENDPOINTS } from './endpoints'
```

### Step 4 — Call from a hook

Create `src/features/users/hooks/useUsers.js`:

```js
import { useState, useEffect, useCallback } from 'react'
import { usersApi } from '../api/usersApi'

export function useUsers() {
  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  const loadUsers = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const { data } = await usersApi.fetchAll()
      setUsers(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    loadUsers()
  }, [loadUsers])

  return { users, isLoading, error, reloadUsers: loadUsers }
}
```

### Step 5 — Wire into UI at the right event

| Event | Where to call | Example |
|---|---|---|
| Page load | `useEffect` in hook | `usersApi.fetchAll()` |
| Button click | Event handler | `usersApi.update(id, data)` |
| Form submit | `onSubmit` handler | `usersApi.create(formData)` |
| Modal open | `useEffect` when modal opens | `usersApi.fetchById(id)` |
| After mutation | Callback after success | `reloadUsers()` or optimistic update |

Example — call on button click:

```jsx
import { usersApi } from '../api/usersApi'

async function handleSaveProfile(form) {
  try {
    await usersApi.update(userId, form)
    // refresh list or update local state
  } catch (err) {
    if (err.name === 'ApiError') {
      console.error(err.status, err.message)
    }
  }
}
```

---

## Existing Documents API Reference

Implemented in `src/features/documents/api/documentsApi.js`:

| Method | HTTP | Path | Cache | Called from |
|---|---|---|---|---|
| `fetchAll()` | GET | `/documents` | DEFAULT (60s) | `useDocuments` on mount |
| `fetchById(id)` | GET | `/documents/:id` | FORCE_CACHE | Available for detail views |
| `upload(files)` | POST | `/documents/upload` | NO_CACHE | Upload modal submit |
| `update(id, data)` | PATCH | `/documents/:id` | NO_CACHE | Edit modal save |
| `remove(id)` | DELETE | `/documents/:id` | NO_CACHE | Delete action |
| `toggleStar(id, starred)` | POST | `/documents/:id/star` | NO_CACHE | Star button click |
| `bulkDelete(ids)` | POST | `/documents/bulk-delete` | NO_CACHE | Bulk delete toolbar |

---

## Error Handling

All failed responses throw `ApiError`:

```js
import { ApiError } from '../../services/api'

try {
  await documentsApi.fetchAll()
} catch (err) {
  if (err instanceof ApiError) {
    console.log(err.status)   // HTTP status code
    console.log(err.message)  // Error message
    console.log(err.body)     // Parsed error body from server
  }
}
```

In hooks, catch errors and expose them via state (`error`) so the UI can display feedback.

---

## ApiClient Direct Usage (Advanced)

For one-off calls that don't warrant a feature service:

```js
import { apiClient, CachePolicy } from '../../services/api'

const { data } = await apiClient.get('/health', {
  cachePolicy: CachePolicy.REVALIDATE,
})

await apiClient.post('/auth/logout', null, {
  cachePolicy: CachePolicy.NO_CACHE,
})
```

Prefer feature API services for anything that will be reused.

---

## Checklist for New Endpoints

- [ ] Add paths to `features/<feature>/api/endpoints.js`
- [ ] Add mappers if API shape differs from app model
- [ ] Create methods in `features/<feature>/api/<feature>Api.js`
- [ ] Choose appropriate `CachePolicy` per method
- [ ] Invalidate related caches after mutations
- [ ] Call from hook, not directly from JSX
- [ ] Handle `isLoading` and `error` states in UI
- [ ] Add mock fallback if backend is not ready

---

## Related Files

| File | Purpose |
|---|---|
| `src/services/api/client.js` | Core HTTP client |
| `src/services/api/cachePolicy.js` | Cache policy definitions |
| `src/services/api/httpCache.js` | In-memory cache store |
| `src/services/api/config.js` | Base URL and env config |
| `src/services/api/errors.js` | `ApiError` class |
| `src/features/documents/api/documentsApi.js` | Reference implementation |
