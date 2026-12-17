# CLAUDE.md

Static HTML/CSS/JS site (Abad Travel Agency) served by nginx on Cloud Run, mounted at `/travel-agency/` behind Caddy.

- Content comes from github.com/julesrubin/AbadTravelAgency, copied as-is.
- Caddy strips `/travel-agency`; all site links are relative, so the URL must keep its trailing slash (Caddyfile redirects `/travel-agency` → `/travel-agency/`).
- `error.html` uses `<base href="/travel-agency/">` so its relative links work when nginx serves it for a 404 under the prefix.
- No build step. `just travel-agency::image | push | run`.
