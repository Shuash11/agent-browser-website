# Hero recording note — Agent Browser, public YouTube demo

**Status: new clip captured and reviewed by Lead. Not committed, pushed or deployed.**

## What the clip is

A second, real screen recording of Agent Browser (OpenCode panel on the left, live
browser on the right). The agent searches YouTube for
“Blender Foundation Big Buck Bunny official”, moves the real mouse cursor onto the
official Blender result, clicks it, and the watch page opens. No mock UI, no
simulation, no voice-over or music.

## Source and segment

- Source (local, **not** in the repo): `agent-browser-demo-raw.mp4` in
  `%LOCALAPPDATA%\Temp\opencode\ab-recording` — 80.0 s, H.264/yuv420p, 1680×1050, 30 fps,
  no audio stream. Captured with FFmpeg `gdigrab` of the real desktop while the
  agent drove the existing Agent Browser session.
- Frame review found the cursor landing on the official result at ~73.9 s,
  a loading spinner from ~74.0 s, and the watch page from ~75 s.
- **Published segment: in 67.0 s → out 79.5 s (12.47 s).** Full frame, **no cropping**.
- `assets/agent-browser-demo.mp4`: H.264/yuv420p, 1680×1050, 30 fps, 12.47 s,
  no audio, faststart, 977 KB.
- `assets/agent-browser-demo-poster.jpg`: still at 78.5 s of the raw capture,
  1280×800, 143 KB.

## Privacy and honesty notes

- The user explicitly chose the existing signed-in profile and asked for **no
  cropping**. The app tab strip, browser tabs and YouTube account avatar are visible.
- The terminal panel shows real agent activity from this session (tool calls and
  thinking text). No credentials or secrets are displayed; it is unedited
  product behaviour, not polished marketing copy.
- A public promoted listing (Tripo) and the real YouTube results are part of the
  page and were not edited.
- No sign-in, like, subscribe, comment, post or other site mutation occurred.
- `ffprobe` and full frame review were run on the published clip; playback was
  verified in the local Agent Browser preview at `http://127.0.0.1:8124/index.html`.

## Site presentation

The hero stage now has three labelled chapter tabs — **01 SEARCH**, **02 THE CLICK**,
**03 RESULT** — that seek the recording to each moment. A green “REAL MOUSE CLICK ·
00:07” flag highlights the click window, a progress line marks the click and result
moments, and the caption follows the active chapter. Video remains muted,
autoplaying, looping and control-free.
