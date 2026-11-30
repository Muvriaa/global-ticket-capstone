# Architecture — design target

Browser `public/index.html` mounts React `client/main.tsx` → `App.tsx` → typed `api.ts` → same-origin `/api/*` → Worker `src/index.ts` → D1 for events/reservations, KV for config. React serves generated `public/assets/app.js` via Worker static assets. GitHub PR/CI gates CD; no client admin token. Confirm actual behavior with tests, not source alone.
