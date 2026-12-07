# Agent Browser Website

The public website for Agent Browser (agent-browser).
Static site: plain HTML/CSS/JS, no build step. Deployed with the Vercel CLI.

## Structure
- `index.html` — landing page
- `docs.html` — documentation (filterable sidebar)
- `donate.html` — donation page (GitHub Sponsors + GCash/MariBank/GoTyme QR cards)
- `style.css`, `site.js` — shared design system and motion
- `assets/` — real product screenshots (captured from the running app) and QR images
- `downloads/` — the Windows installer served by the download button

## Develop
Open `index.html` directly, or serve the folder:
`python -m http.server 8123`

## Deploy
Live: https://agent-browser-website-de-vj-oash.vercel.app

Pushes to `main` deploy automatically through the Vercel GitHub integration.
Manual deploy: `npx vercel deploy --prod --yes`
