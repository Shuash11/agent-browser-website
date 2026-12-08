# Agent Browser Website

The public website for Agent Browser (agent-browser).
Static site: plain HTML/CSS/JS, no build step. Deployed with the Vercel CLI.

## Structure
- `index.html` — landing page
- `docs.html` — documentation (filterable sidebar)
- `donate.html` — donation page (GitHub Sponsors + GCash/MariBank/GoTyme QR cards)
- `style.css`, `site.js` — shared design system and motion
- `assets/` — real product screenshots (captured from the running app) and QR images

## The installer

The download button links straight to the GitHub release asset, for example
`https://github.com/Shuash11/agent-browser/releases/download/v0.7.0/AgentBrowser-Setup-0.7.0.exe`.

The installer is deliberately **not** hosted in this repository. Two reasons:

- **One authoritative copy.** GitHub Releases is where the app's own updater
  fetches the installer from, so the checksum on this page is the checksum of
  the exact file users download *and* the exact file the updater verifies.
- **No large binaries in git.** The 0.6.11 installer was committed here and
  was a *different build* from the one GitHub served for the same version.
  The Vercel project also runs on the Hobby plan, whose static-upload limit is
  100 MB — a future installer larger than that would fail the deployment with
  `File size limit exceeded (100 MB)`.

`index.html` advertises the asset's real size and SHA-256. Keep them in step
with the published release.

## Develop
Open `index.html` directly, or serve the folder:
`python -m http.server 8123`

## Deploy
Live: https://agent-browser-website-de-vj-oash.vercel.app

Pushes to `main` deploy automatically through the Vercel GitHub integration.
Manual deploy: `npx vercel deploy --prod --yes`
