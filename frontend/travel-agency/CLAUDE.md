# CLAUDE.md

Abad Travel Agency: React 19 SPA (Vite + TypeScript + Tailwind v4 + shadcn/ui), built to static files and served by nginx on Cloud Run, mounted at `/travel-agency/` behind Caddy.

- Node 26 (see `.nvmrc`), pnpm. `just travel-agency::dev | build | lint | image | push | run`.
- Caddy strips `/travel-agency`. Vite `base` and `<BrowserRouter basename>` both use `/travel-agency/`; change them together.
- nginx falls back to `index.html` for every unknown path; React Router renders the 404. `absolute_redirect off` keeps nginx redirects on the public host.
- shadcn components live in `src/components/ui/` (generated, add with `pnpm dlx shadcn@latest add <name>`, lint-ignored). Theme tokens (Abad palette, fonts) are in `src/index.css`.
- Trip data is versioned in `src/data/trips.ts`. Images are on the public bucket `portfolio-jrubin-travel-agency-assets` (uploaded out of band, never committed).
- `amsterdam-surprise` is unlisted on purpose, `noindex`. Only way in: the boarding-pass easter egg behind samedi photo 2 of `weekend-a-amsterdam` (`amsterdam-ticket.tsx`). Clicking it sets a `localStorage` flag (`src/lib/surprise.ts`) that unlocks `SurpriseCard` on `/trips`.
- The portfolio is not a reference here: it predates this stack and gets its own rewrite.
