# Varnam Kitchen & Family Restaurant

A restaurant website for Varnam Kitchen & Family Restaurant in Gollapudi, Vijayawada. The frontend presents restaurant information, menu content, gallery imagery, and visitor-facing pages in a responsive React experience.

## Stack

- Frontend: React 19, TypeScript, Vite, React Router, Tailwind CSS, Framer Motion
- Backend: Node.js service in `backend/`

## Run locally

Use Node.js and npm. From the repository root:

```bash
npm install --prefix frontend
npm install --prefix backend
npm run dev:frontend
```

The backend can be started separately with `npm run dev:backend`. The frontend runs with Vite; check its terminal output for the local URL. Frontend production build: `npm run build:frontend`. Backend test script: `npm run test:backend`.

## Layout

- `frontend/` — customer-facing website
- `backend/` — Node.js service and its tests
- `package.json` — workspace-level convenience scripts

## Content and media

Restaurant details and visual assets may belong to their respective owners. The MIT license in this repository applies to original source code and documentation, not third-party names, marks, photographs, or other media.
