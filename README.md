# DocVault v2.0

A modern document management UI built with React, Vite, and Tailwind CSS. DocVault lets you browse, search, upload, edit, and organize documents with grid/list views, category filters, and a customizable theme system.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 |
| Build tool | Vite 8 |
| Routing | React Router DOM 7 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Icons | Lucide React |
| HTTP | Native `fetch` with custom API client |
| State | React Context + hooks (no external store) |

---

## Getting Started

```bash
cd docVaultv2.0
npm install
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

### Environment variables

Copy `.env.example` to `.env` and adjust as needed:

```bash
cp .env.example .env
```

| Variable | Description | Default |
|---|---|---|
| `VITE_API_BASE_URL` | Backend API base URL | empty (mock mode) |
| `VITE_USE_MOCK_API` | Force mock responses | `true` when no base URL |
| `VITE_API_TIMEOUT_MS` | Request timeout | `15000` |

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## Project Structure

```
docVaultv2.0/
├── documents/                  # Project documentation
│   └── api_instructions.md     # How to add and call API endpoints
├── public/                     # Static assets
├── src/
│   ├── App.jsx                 # Root app — providers + router
│   ├── main.jsx                # Entry point + theme bootstrap
│   ├── index.css               # Global styles + Tailwind theme tokens
│   │
│   ├── config/                 # App-wide configuration
│   │   └── themes.js           # Color presets & theme palettes
│   │
│   ├── context/                # React context providers
│   │   ├── ThemeContext.jsx    # Dark/light mode + color presets
│   │   └── DocumentsContext.jsx# Document state + modal state
│   │
│   ├── routes/
│   │   └── index.jsx           # Route definitions
│   │
│   ├── pages/                  # Route-level page components
│   │   └── DocumentsPage.jsx   # All document views (all/starred/recent/category)
│   │
│   ├── components/
│   │   ├── layout/             # Shell components
│   │   │   ├── AppLayout.jsx   # Sidebar + outlet + modals
│   │   │   ├── Sidebar.jsx     # Navigation
│   │   │   └── Header.jsx      # Page title + theme switch
│   │   └── ui/                 # Reusable UI primitives
│   │       ├── Modal.jsx
│   │       └── Checkbox.jsx
│   │
│   ├── features/               # Feature modules (domain-driven)
│   │   └── documents/
│   │       ├── api/              # Document API service layer
│   │       │   ├── endpoints.js
│   │       │   ├── documentMapper.js
│   │       │   ├── documentsApi.js
│   │       │   └── index.js
│   │       ├── components/       # Document UI components
│   │       ├── data/             # Sample/mock data
│   │       ├── hooks/            # useDocuments hook
│   │       └── utils/            # Helpers (filter, format, file types)
│   │
│   ├── services/               # Shared infrastructure
│   │   └── api/                  # Abstract HTTP client layer
│   │       ├── client.js         # ApiClient (fetch + caching)
│   │       ├── cachePolicy.js    # Browser + memory cache policies
│   │       ├── httpCache.js      # In-memory TTL cache
│   │       ├── config.js         # Base URL, headers, env config
│   │       ├── errors.js         # ApiError class
│   │       └── index.js          # Public exports
│   │
│   └── utils/
│       └── cn.js                 # className utility
│
├── .env.example
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## Routing

| Route | View |
|---|---|
| `/` | All Documents |
| `/starred` | Starred documents |
| `/recent` | Recently updated (top 20) |
| `/category/:name` | Documents in a category |

---

## Architecture Overview

### Feature-based modules

Each domain (e.g. `documents`) owns its UI components, hooks, API service, and utilities. Shared infrastructure lives in `services/` and `components/ui/`.

### API layer

All HTTP calls go through `src/services/api/` — a thin abstraction over `fetch` that supports:

- **Browser HTTP cache** via fetch `cache` modes (`default`, `force-cache`, `no-cache`, etc.)
- **In-memory TTL cache** for fast repeat reads and stale-while-revalidate
- **ETag / 304** support for conditional requests
- **Automatic cache invalidation** on mutations (POST, PUT, PATCH, DELETE)
- **Centralized error handling** via `ApiError`

Feature-specific endpoints are defined in each feature's `api/` folder (see `features/documents/api/documentsApi.js` for a working sample).

See [`documents/api_instructions.md`](./documents/api_instructions.md) for a step-by-step guide on adding new endpoints.

### Theming

CSS variables are set at runtime by `ThemeContext`. Tailwind tokens (`bg-primary`, `text-secondary`, `bg-bg-surface`, etc.) map to those variables. The Header provides:

- Dark / light mode toggle
- Four hardcoded primary/secondary color presets

### State management

| Concern | Location |
|---|---|
| Theme (mode, colors) | `ThemeContext` |
| Documents + modals | `DocumentsContext` → `useDocuments` hook |
| Page UI (search, sort, view mode) | Local state in `DocumentsPage` |

---

## Sample API Integration

Documents are loaded on app mount via `documentsApi.fetchAll()` inside `useDocuments`. When `VITE_API_BASE_URL` is unset or `VITE_USE_MOCK_API=true`, the app uses local sample data with a simulated network delay.

To connect a real backend:

1. Set `VITE_API_BASE_URL=http://localhost:3000/api` in `.env`
2. Set `VITE_USE_MOCK_API=false`
3. Ensure your API implements the endpoints listed in `features/documents/api/endpoints.js`

---

## License

Private project.
