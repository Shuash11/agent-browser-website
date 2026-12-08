# Plan — Homepage real Agent Browser screen-recorded demo

## Goal and acceptance
Replace the static hero screenshot with an actual screen recording of Agent Browser (including its integrated OpenCode agent) opening YouTube and clicking a video result. The visitor sees the real app and real tool calls, not a fabricated browser mock.

- A real H.264 MP4 screen recording, approximately 8–15 seconds, shows the Agent Browser window with OpenCode actively navigating to YouTube, searching, clicking a public video result, and confirming the result.
- **Superseded by the user's latest instruction:** the new recording uses the existing signed-in Agent Browser profile, full frame, with no cropping. No credentials are typed or shown; no site state is mutated. See the later "User clarification" note and `RECORDING.md` for the accepted privacy posture.
- User approved one real configured-model run to drive the actual agent. Keep it to this public browse-and-open flow; do not sign in, like, subscribe, comment, post, or mutate site state.
- Website video is muted, autoplaying, and loops continuously with **no play/pause/replay controls**. The user explicitly prioritizes autoplay for this demo over `prefers-reduced-motion`; other site animations still respect that preference.
- Centered product-stage framing preserves the existing near-black console design; crop/contain the real app so browser and agent panel are legible, with captions if needed.
- Responsive at narrow mobile through desktop without horizontal overflow. Video has a poster, fixed aspect ratio, `playsinline`, lazy/deferred loading when appropriate.
- The video must be honest screen-recorded product behavior, not a mock UI or generated simulation.

## Confirmed context
- Website is a static HTML/CSS/vanilla-JS site in its own Vercel-connected GitHub repository: `C:\projects\workflow\agent-browser-website`.
- Current homepage hero has a static screenshot (`.console#stage`), amber annotations, and a separate generic live-tool ticker. Existing design direction: near-black console, thin rules, cyan/amber accents, Space Grotesk + JetBrains Mono.
- User explicitly requires Implementer ownership (not Lead-authored mock) and specifies a real screen recording, auto-loop, no playback controls.
- FFmpeg 8.1.1 with `gdigrab` is available. Agent Browser uses a persistent WebView2 profile derived from the executable root; the public recording must not use the user's profile.
- The default integrated terminal is a plain shell; `opencode-harness <project>` is the documented way to start OpenCode in the panel.

## Design and implementation decisions
- Use a real app capture, no mock or manual animation. Keep only the hero demonstration in scope; preserve other homepage sections and the existing visual system.
- A compact caption may identify the workflow (“Agent Browser in action · public YouTube demo”); do not imply ongoing live control.
- Safe capture plan: disposable app root/profile, public YouTube without login, one model-driven task; inspect footage before adding it. Do not stage private profile/config data.
- Target encoded asset size under ~12 MB; use MP4 H.264/yuv420p around 720p, `faststart`; provide poster and descriptive accessible text. No narration/music.
- The screen-recorded video is a real MP4 source in the semantic video element; reserve its aspect ratio to avoid layout shift. Do not gate this single demo clip on reduced-motion because the user explicitly requires it to autoplay in their Agent Browser.
- Existing site nav, feature sections, docs, donate page, installer and Vercel project are out of scope.
- User clarification (current request): the demo needs **both** legible tabs inside the recording and clear chapter tabs on the website. The new capture keeps the full 1680×1050 frame (no cropping at the user's explicit instruction) and the site adds 01 SEARCH / 02 THE CLICK / 03 RESULT tabs with a real-click flag and progress markers.
- The new recording reuses the current signed-in Agent Browser profile; the user explicitly declined cropping or a clean-profile restart.

## Work package and owner
1. Implementer paused the scripted-mock implementation and reported its exact diff; no commit/push/deploy. The old mock is superseded and must be removed.
2. Implementer runs one user-approved model-driven workflow in an isolated disposable Agent Browser profile, captures the actual desktop app with FFmpeg, reviews footage for private data, and exports compressed MP4 + poster into `assets/`.
3. Implementer integrates the video as muted autoplay loop with no controls; no mock browser UI or synthetic video.
4. Lead reviews recording and diff, checks video metadata/size and HTML refs, then verifies playback in Agent Browser.
5. No commit/push/deploy until the Lead confirms current user authorization. Vercel auto-deploy on push to `main` is configured.

## Verification
- Inspect captured footage end-to-end to confirm it is a real app recording, the workflow succeeds, and no personal data/secrets appear.
- `ffprobe`: validate duration, codec, resolution, audio/no-audio, playback compatibility; keep asset below target size.
- Validate site HTML/asset links and Git diff scope.
- Render in Agent Browser; verify the video element is advancing while the demo is visible, loop/no-controls, and no broken poster or layout shift.
- Review diff scope and confirm existing live site sections, download links, and other pages remain unchanged.

## Status
- Previous Implementer session `ses_daf044be7ffepgt7HFyF4vpfTi` stopped; no recording or model run occurred. It left only the reported simulated-demo changes in `index.html`, `style.css`, `site.js`, and new `demo.js`; these are superseded and must be replaced.
- Fresh Implementer launch `ses_dae66efd4ffehgBkvyaDr9YbDu` failed before execution because the prompt exceeded the eight-image limit. No work was done by that launch.
- Started a fresh `opencode run --agent implementer` process from the website repo (shell job `sh_2540e9717001xb0K8meq4aSm9j`): use the already-running Agent Browser tools (no process check/restart), FFmpeg-record the entire app window to `C:\Users\joashua\AppData\Local\Temp\opencode\ab-still`, perform the public YouTube interaction, then integrate a muted autoplay loop without controls. User approved one configured-model browse-and-open run. Raw capture stays local for Lead review before publication. State: Running.
- Fresh CLI Implementer session captured a public YouTube workflow to `C:\Users\joashua\AppData\Local\Temp\opencode\ab-still\agent-browser-demo-raw.mp4` (90 seconds, H.264, 1680×1050, 10.9 MB). It used the existing Agent Browser tool connection; no new app instance was started. The raw capture is local and not yet approved for publication.
- The Implementer run hit the image-preview cap after making the real video and site changes. Final implementation evidence is recorded below.
- A fresh Implementer session finished the video work without any new navigation or capture. It trimmed the existing raw clip to **30.0 s → 43.5 s (13.5 s)** using `ffprobe` + ffmpeg scene detection, cropped it to 1600×944 (app tab strip with a `facebook.com` tab and the YouTube account avatar cropped out; the agent-panel prompt lines carrying a local user path blurred), and published `assets/agent-browser-demo.mp4` (H.264/yuv420p, no audio, 1.29 MB) plus `assets/agent-browser-demo-poster.jpg`. The scripted mock hero is replaced by a `.stage` component with a muted autoplay looping `playsinline` video and no controls; `prefers-reduced-motion` visitors get the poster only and never download the MP4. `demo.js` is deleted; `RECORDING.md` holds the short recording note. **The clip is pending Lead privacy review before publication** — no commit/push/deploy was performed.
- Fresh text-only OpenCode Implementer job `sh_2547dbfa7001NK6sfrd6IsCOnw` completed the hero integration. MP4 is 13.5 s, H.264/yuv420p 1600×944 at 30 fps, no audio, 1.35 MB; poster is 1280×755. `node --check site.js`, static asset checks, and full ffmpeg decode passed. The first embed attempted to hide the video behind a poster and gated playback; Lead removed that gate and uses the native autoplay source. Playback is now verified in Agent Browser: `browser_page_state` reports video `currentTime=3.4`, `paused=false` under the environment's reduced-motion preference. Local preview is open in tab 8.
- Follow-up playback fix: use a native `src` on the visible video element (no script-delayed source or hidden-video state). Verified in local Agent Browser tab 8 with `paused=false`; time advanced from 3.4s to 10.4s, then wrapped to 9.9s after another wait, confirming loop. This intentionally prioritizes the user's explicit autoplay request even in reduced-motion mode.
- **Second recording (current request):** captured a fresh 80 s desktop recording with FFmpeg `gdigrab` while driving the real Agent Browser session: YouTube search query typed, real mouse moved onto the official Blender result and clicked, watch page opened. Lead reviewed frame sheets; click at ~73.9 s. Published 67.0–79.5 s as `assets/agent-browser-demo.mp4` (12.47 s, H.264/yuv420p, 1680×1050, no audio, 977 KB) with a 1280×800 poster. No crop per user instruction. `RECORDING.md` rewritten.
- **UI increment:** hero stage now has a labelled ARIA tablist (01 SEARCH / 02 THE CLICK / 03 RESULT) that seeks the video to 1 s / 6.6 s / 8.8 s, a green click flag during 6.4–8 s, progress fill and click/result markers, and a caption that follows the active chapter. `index.html`, `style.css`, `site.js` updated; `node --check site.js`, asset/ID checks and Git diff scope pass. Local preview verified: video playing (`paused=false`, `duration=12.5`), tabs visible, clicking THE CLICK tab selects it green and seeks to the click moment. Narrow-width layout was reviewed in CSS but not visually exercised (browser zoom keys unavailable); deployment/vercel preview remains unchanged. No commit/push/deploy.
- Reviewer pass (stopped at user request) found two actionable issues, fixed: chapter tabs no longer auto-change while the video loops (`sync()` only updates progress and the click flag), and `object-fit: contain` now guarantees the full uncropped frame. Progress markers were aligned to the 6.6 s / 8.8 s seek points (53% / 71%). Caption and stage title now explicitly name **OpenCode** and state that nothing is scripted, per the user's instruction. Remaining review notes (ticker removal, section numbering, reduced-motion autoplay) were checked against the actual HEAD version and/or are explicit user decisions, so no change was made.

---

## Release: 0.7.0 (2026-12-08/09)

The user authorized a bump and push, then confirmed two decisions with the Lead:
- **Version: 0.7.0** (minor — the install shape changes from 28 MB to a 55 MB download / ~130 MB
  installed, and a private Python runtime is added, so a patch number would misrepresent the change).
- **Scope: full release** — merge to `main` and push, tag `v0.7.0`, let the tag-triggered CI build
  and publish the new `.exe`, then point the website at it and deploy.

The app release is executed by the release manager (session `ses_da9a391a3ffe90s3KKkoKrUsdH`) against
`C:\Users\joashua\AppData\Local\Temp\opencode\agent-browser-release-integration`, remote
`github.com/Shuash11/agent-browser`. The Lead owns the website repository as a separate release target.

### Blocker found and resolved: the installer no longer lives in this repository

The website served the installer from `downloads/AgentBrowser-Setup-0.6.11.exe` (28 MB), committed to the
repo. The Vercel project runs on the **Hobby** plan, whose static-upload limit is 100 MB.

Verified empirically, not assumed: a preview deployment of the site with a 135 MB file in `downloads/`
failed with `Error: File size limit exceeded (100 MB)` from `vercel deploy`. The same site without the
large file deployed **Ready** in 2 s.

The published 0.7.0 installer turned out to be **54,718,046 bytes** (55 MB), because NSIS compresses the
127.6 MB staged tree — so it would in fact have fitted under the Vercel limit. The hosting was moved to the
**GitHub release asset** anyway, for two stronger reasons:

- **One authoritative copy.** The 0.6.11 installer committed here was a *different build* from the one GitHub
  served for the same version (28,168,423 bytes here vs 27,819,000 on the release). The site therefore
  advertised a checksum for a file the app's own updater would never install. GitHub Releases is where the
  updater fetches from, so one checksum now covers both paths.
- **No large binaries in git.** The next installer could exceed the limit again, and every release would add
  its full size to the repository history permanently.

`downloads/` was removed and the website README now explains the reasoning.

### Integrity of the advertised checksum

`index.html` advertises the asset's real size and SHA-256. These are written from the published asset
itself: the release asset is downloaded, its bytes are hashed locally, and the result is compared against
the digest GitHub reports for the asset before the page is patched. A mismatch aborts the update, so the
page can never advertise a checksum that does not match the file it links to.

Verified for v0.7.0: downloaded 54,718,046 bytes, SHA-256
`7D3F34283175B52E5DDD498F21B8304D83ED87D8416A4A0E7CF2CB301F4CB546`, matching GitHub's reported digest
exactly. The page shows `55 MB` and the first twelve hex digits of that digest.

### Delegation ledger

| Task | Specialist | Mode | Session ID | Scope | State | Result | Integration |
|---|---|---|---|---|---|---|---|
| App 0.7.0 release | release-manager | Background | `ses_da9a391a3ffe90s3KKkoKrUsdH` | agent-browser repo: commit, merge `origin/main`, bump to 0.7.0, push, tag, monitor CI | Done | Released | `v0.7.0` → `3f5e521`; CI and Release runs both **success** |
| Website 0.7.0 release | release-manager | Foreground (same session) | `ses_da9a391a3ffe90s3KKkoKrUsdH` | website repo: commit and push the updated site | Done | Deployed | commits `766e8f2`, `b1aafce`; deployment `dpl_86hkgA3nkn5jxto3t1dAJS6KqaMo`, **Ready** |
| App 0.7.1 release | release-manager | Background | `ses_da9a391a3ffe90s3KKkoKrUsdH` | agent-browser repo: bump to 0.7.1, push `main`, tag, monitor CI | Done | Released | `v0.7.1` → `9f979f2`; CI run `48129568870` and Release run `48129661251` both **success** |
| Website 0.7.1 update | release-manager | Foreground (same session) | `ses_da9a391a3ffe90s3KKkoKrUsdH` | website repo: correct the icon claim, add the 0.7.1 notes, update the download button | Done | Deployed | commits `9301269` (docs) + `53fae58` (homepage); deployment **Ready**, live page verified byte-identical to the commit |

### Verification of the published 0.7.1 installer (Lead, independent of the release manager)

The release manager reported the published asset; the Lead downloaded that exact binary and **installed it for
real** into a throwaway directory with a silent NSIS install, then verified the installed tree
(`ab-pkg/smoke-published-install.py`): **18/18 passed**.

- downloaded 55,113,010 bytes, SHA-256 `A2FB6BD038280BE5A2D7DF3CBB31A30B90AE8690BC1AC01ACDB4A95E55212267`,
  matching GitHub's reported digest exactly
- the installer lays down 129.1 MB, and the app, private Python runtime, Visual Observer server and llama.cpp
  archive are all present (the llama archive matches its recorded SHA-256)
- the observer service runs on the **bundled** interpreter and answers on its port (HTTP 401 = up and enforcing
  its token); the observer MCP lists 18 tools and reaches the live service
- the installed `opencode.jsonc` points at the bundled interpreter and is still valid JSON
- the browser MCP server answers `initialize`
- the user's global OpenCode config and the registry keys the installer writes are restored afterwards

The homepage advertises **55 MB** — the decimal rounding of 55,113,010 bytes — and the checksum prefix
`A2FB6BD03828`. The binary is a **different build** from v0.7.0 (55,113,010 vs 54,718,046 bytes) even though
both round to "55 MB".

### Verification of the published 0.7.0 installer (Lead, independent of the release manager)

The release manager reported the published asset; the Lead downloaded that exact binary and **installed it for
real** into a throwaway directory with a silent NSIS install, then verified the installed tree
(`ab-pkg/smoke-published-install.py`): **18/18 passed**.

- the installer runs and exits cleanly, and lays down 127.6 MB
- the app executable, the private Python runtime, the Visual Observer server and the llama.cpp archive are all
  present, and the llama archive matches its recorded SHA-256
- the app starts from the install directory and stays running
- the observer service runs on the **bundled** interpreter and answers on its port (HTTP 401 = up and enforcing
  its token)
- the observer MCP server lists 18 tools and reaches the live service (`observer_status: monitoring`)
- the installed `opencode.jsonc` points at the bundled interpreter and is still valid JSON
- the browser MCP server answers `initialize`
- the user's global OpenCode config and the registry keys the installer writes are restored afterwards

### Correction: the taskbar-icon claim was wrong

The docs said the generic taskbar icon was *"fixed in 0.6.11"*. That was **false** — the icon fix was not in
0.6.11, not in 0.7.0, and existed on no branch at all. It was unreleased work sitting in a different worktree
of the same repository, and it is now released as **0.7.1**.

The Lead proved the fix with a capture of the real running window: the fixed build shows the app's blue-ring
icon in the title bar, and a binary built from `origin/main` shows a generic green/white placeholder in the
same place. The docs now say **0.7.1**.

### Resolved: the published release notes described the wrong release

The release notes GitHub publishes were a **fixed string inside the release workflow**, so every release
published the same text. `v0.7.1` shipped the taskbar-icon and saved-links-banner fixes but its notes
described the harness-identity feature from an earlier release. The notes were wrong about the release, not
merely incomplete.

This is now fixed in the app repository. `scripts/release-notes.ps1` builds the notes from the commits between
the previous tag and the tag being released, and the workflow passes that to `gh release create --notes-file`.
The already-published `v0.7.0` and `v0.7.1` notes were corrected in place with `gh release edit --notes-file`;
the tags, assets, digests and publish dates were not touched.

---

## Feature: documentation expansion + agent-harness explanation (2026-12-08)

User request: improve the Documentation and Website sections — documentation should cover what real app docs normally
contain (backed by web search), and the site must explain what agent harnesses are and which ones are available
(OpenCode is the one targeted). Companion app work: the installer ships the full package and the "+ Terminal" button
stops corrupting UI state (tracked in the app repo's `Plan.md`).

### Requirements and decisions

| # | Requirement | Decision |
|---|---|---|
| W1 | Docs must gain web-search-backed content covering what real app docs normally contain | Expand the docs page from 10 to 23 sections: install, requirements, first run, concepts, MCP servers, configuration, permissions, data/privacy, troubleshooting, FAQ, uninstall, accessibility, releases, support, licence |
| W2 | Website must explain what agent harnesses are and which are available | Dedicated docs section `#harnesses` plus a homepage section; a 10-harness table verified against each project's own documentation |
| W3 | Search must actually work | The pre-existing sidebar filter box had no behaviour — implement it: filter, highlight, sidebar sync, TOC sync, result count, empty state, `/` and `Ctrl+K` shortcuts |
| W4 | The docs must match the app's real behaviour | Every claim checked against the app source (tool counts, policy defaults, storage paths, log files, licence, no telemetry) |

### Verified facts the copy is built on

47 `browser_*` MCP tools and 18 `observer_*` tools (counted from `src/mcp.rs` and `visual-observer/mcp_server.py`);
MIT licence © 2026 Shuash11; staged install 127.6 MB (runtime/python 93.6 MB); zero telemetry matches in the source;
`agent-policy.json` defaults (`allow_password_entry:false`, `allow_outside_viewport:true`, `allow_new_tabs`,
`allow_url_navigation`, `allow_close_last_tab`, `fresh_layout_actions`); storage paths (`%USERPROFILE%\Agent Browser\shared`,
`saved-links.json`, `%USERPROFILE%\.config\opencode\opencode.json`, app-root `data/webview`, `logs/actions.jsonl`,
`logs/terminal-actions.jsonl`, `data/update-state.json`, `local-model.json`); no app-level custom keyboard shortcuts.

The harness table was checked against each project's own documentation on **8 December 2026**: OpenCode, Claude Code,
Gemini CLI, Codex CLI, Aider (MCP support **not confirmed** — stated as such), Continue, Cline, Roo Code, Goose,
OpenHands.

### Work packages (Lead-implemented, direct)

1. `docs.html` — 10 → 23 sections, on-page TOC, last-updated stamp, tables/callouts/definition lists/keys.
2. `site.js` — documentation search: per-section highlight with a saved-HTML restore, sidebar group + TOC sync,
   result count, empty state, keyboard shortcuts, scroll-spy.
3. `style.css` — doc components (TOC, tables, callouts, keys, definitions) and responsive fixes.
4. `index.html` — homepage `#harnesses` section, renumbered nav and section titles, test counter updated to 65/65.

### Delegation ledger

| Task | Specialist | Mode | Session ID | Scope | State | Result | Integration |
|---|---|---|---|---|---|---|---|
| (none) | — | Direct (Lead) | — | Docs page, search JS, CSS, homepage section | Integrated | Verified below | In-tree, uncommitted |

No background assignments were made: the website work is a single tightly-coupled HTML/CSS/JS change set verified by
one browser-driven harness, so delegation would not have added value.

### Verification (actual commands and observed results, final tree)

| Check | Command | Result |
|---|---|---|
| Docs functional | `ab-term-repro/verify-docs.mjs` | **14/14 passed** — 23 sections, 23 sidebar links in 5 groups, TOC matches the sections, 5 tables, 6 callouts, 57 in-page links all resolve, search narrows (11 visible / 12 hidden), 40 highlights, sidebar and TOC follow, count reported, empty state shown, clearing restores every section with 0 leftover marks, `/` focuses the search box, no page errors |
| Docs responsive | `ab-term-repro/verify-docs-responsive.mjs` | **23/23 passed** — no unintended horizontal scrolling at 1400/1024/900/768/390/320 px, sidebar stacks below 900 px, TOC drops to one column below 780 px, wide tables scroll inside their own box, wide code samples scroll inside their own box, 200% text zoom causes no horizontal scrolling; 4 screenshots captured and visually inspected |
| Homepage | `ab-term-repro/verify-home.mjs` | **12/12 passed** — harness section present with 4 rows, links to `docs.html#harnesses`, section numbers 01–04 in order, nav points at the harness section, test counter matches the current suite (65/65), all in-page links resolve, no horizontal scrolling at 1400/900/390/320 px, no page errors; screenshot visually inspected |
| JS syntax | `node --check site.js` | exit 0 |

### Bugs found and fixed during verification

- **Shared dirty flag left highlights behind.** Clearing the search restored the sections but kept 39 `<mark>`
  elements, because one flag was shared across all sections. Fixed by tracking the state per section.
- **Responsive grid blowout at mobile widths.** Grid items default to `min-width: auto`, so wide tables and code
  samples pushed the page to 591 px at a 390 px viewport. Fixed with `min-width: 0` on the grid children, `overflow-x:
  auto` on code samples and table wrappers, and `overflow-wrap: anywhere` on inline code.
- **Mobile sidebar pushed the content far below the fold.** Fixed by laying the index out in columns between 560 and
  900 px, dropping to one column with a capped, scrollable sidebar below 560 px.
- **Dead code.** `clearMarks()` in `site.js` was superseded by the per-section HTML restore and removed.

### Known limitations / not done

- ~~**No commit, push or deploy.**~~ **Superseded:** the user authorized a bump and push, and the website was
  committed (`766e8f2`, `b1aafce`), pushed and deployed by the release manager. The deployment
  `dpl_86hkgA3nkn5jxto3t1dAJS6KqaMo` reached **Ready**, and the live `index.html` was verified to contain
  `v0.7.0`, the new filename, `55 MB`, the checksum prefix `7D3F34283175` and the GitHub release download URL,
  byte-identical to the committed blob. The stale `downloads/AgentBrowser-Setup-0.6.11.exe` now returns 404.
- ~~The homepage still advertises the shipped **0.6.11 / 28 MB** download.~~ **Superseded:** the homepage
  advertises the published 0.7.0 asset — 55 MB, with the checksum taken from the published bytes.
- The docs "Last updated" stamp is a literal date (8 December 2026), not a build-time value.
