# Formulary — Medicine Store Frontend

A React frontend for the [Medicine-store-API-](https://github.com/aniketsutar63/Medicine-store-API-)
Spring Boot backend. Manage medicines and suppliers, watch stock levels, and catch
expiring or expired items before they become a problem.

## What's included

- **Dashboard** — inventory value, low-stock/expiring/expired counts, and a "needs attention" list.
- **Medicines** — full CRUD (add, edit, delete) plus name search, backed by `/api/medicines`.
- **Suppliers** — add and search companies, backed by `/api/companies`. (The backend only
  exposes create/list/search for companies, so there's no edit/delete here — that matches
  the API as written.)

Every stock/expiry status is shown as a two-tone capsule pill — in-stock, low stock,
expiring soon, or expired — the app's one recognizable visual signature.

## Prerequisites

- Node.js 18+
- The backend running locally (default: `http://localhost:8080`), with a MySQL database
  it can connect to (see the backend's `application.properties`)

## Setup

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`. During development, Vite proxies any request to
`/api/*` straight through to `http://localhost:8080` (see `vite.config.js`), so the browser
never makes a cross-origin request and you don't need to touch the backend's CORS settings.

If your backend runs somewhere other than `localhost:8080`, either:
- edit the `target` in `vite.config.js`'s proxy config, **or**
- copy `.env.example` to `.env` and set `VITE_API_BASE_URL` to the full API URL (e.g.
  `https://your-api.example.com/api`) — needed for production builds, since the dev proxy
  only applies to `npm run dev`.

## Before you add medicines

The backend requires every medicine to reference a company (`company_id` is non-nullable).
Add at least one supplier from the **Suppliers** page first, then add medicines and pick a
supplier from the dropdown.

## Build for production

```bash
npm run build
npm run preview   # serve the production build locally
```

## Project structure

```
src/
  api/            Axios calls, one file per backend controller
  components/     Reusable UI: sidebar, modals, tables, the capsule status pill
  context/        Toast notifications
  pages/          Dashboard, Medicines, Companies
  utils/status.js Low-stock / expiry-window logic shared across pages
```
