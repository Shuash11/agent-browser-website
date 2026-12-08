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
