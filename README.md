# MUMU STUDY

> AI-powered cam-study web app — detects absence and phone use via webcam, plays a YouTube playlist, and tracks your focus sessions.

Made by [MUMU LYST](https://www.youtube.com/@mumu.records)

---

<p>
  <img src="docs/screenshot-intro.png" width="49%">
  <img src="docs/screenshot-study.png" width="49%">
</p>

---

## What is this?

MUMU STUDY keeps you accountable during solo study sessions. A TensorFlow.js model watches your webcam locally — no video ever leaves your browser — and counts every time you leave your desk or pick up your phone (Erosions). A curated YouTube playlist runs in parallel to drive ambient focus.

---

## Features

- **100% On-Device AI** — TensorFlow.js + COCO-SSD. Zero outbound video packets; inference runs entirely in your browser.
- **i18n** — Korean / English / Japanese. Switch via URL hash: `#ko`, `#en`, `#ja`. Auto-detected from browser language.
- **Goal Timer** — Countdown from your chosen goal (1h / 2h / 3h). Session ends when the timer hits zero.
- **Erosion Counter** — Counts violation *incidents* (absence or phone use), not individual ticks.
- **Violation Alert** — YouTube mutes and a siren plays the moment a violation is detected; both restore on return.
- **Focus Strata** — Visual 50-step progress bar for the current session, plus today's and all-time accumulated hours.
- **Cumulative Grade** — MASTER / DIAMOND / GOLD / SILVER / BRONZE, derived from your all-time focus percentage.
- **Result Card** — Session report with grade (SS → D), dual-ring chart, and time splits. Save as PNG.
- **Break Cards** — Pee break (3 min) unlocks at 2h goal; Poop break (7 min) unlocks at 3h goal. Timer pauses during breaks.
- **Playlist Switcher** — Switch playlists mid-session; hover for i18n description tooltip.
- **Remote Playlist via Gist** — Update your playlist without redeploying by pointing `gistUrl` at a GitHub Gist.
- **Backup & Restore** — Export / import all localStorage records as a JSON file.
- **Zero Server Cost** — Three static files. Deploys to GitHub Pages for free.

---

## Fork it for your own channel

**4 steps and you're live.**

### Step 1 — Replace the logo

Swap `logo.png` with your channel logo.

### Step 2 — Edit the CONFIG block in `script.js`

Only this block needs touching — everything else (UI text, storage keys, links) updates automatically.

```js
const CONFIG = {
  channelName:   'MY CHANNEL',                          // Shown in the UI header
  channelUrl:    'https://www.youtube.com/@mychannel',   // Attribution link
  storagePrefix: 'mychannel_',                           // localStorage key prefix (avoid collisions with other forks)

  // Focus Strata grid
  strataSegments:      5,   // number of layers
  strataStepsPerLayer: 10,  // steps per layer (50 total)

  // Detection tuning
  detectionIntervalMs: 2000,  // AI polling interval in ms
  personThreshold:     0.5,   // min confidence to count as "person present"
  phoneThreshold:      0.6,   // min confidence to count as "phone detected"
  minSessionSeconds:   180,   // sessions shorter than this are discarded (set lower for testing)

  // Remote playlist — leave empty to use the playlists array below
  gistUrl: '',

  playlists: [
    {
      id: 'PLAYLIST_ID_1',
      title: 'Lo-Fi',
      desc: { ko: '잔잔한 비트로 집중력 UP', en: 'Laid-back Lo-fi focus beats', ja: '心地よいLo-fiビート' }
    },
    {
      id: 'PLAYLIST_ID_2',
      title: 'Classical',
      desc: { ko: '피아노 선율로 깊은 몰입', en: 'Piano pieces for deep focus', ja: 'ピアノで深い集中' }
    },
  ],
};
```

**Finding a YouTube Playlist ID** — grab the `list=` value from the playlist URL:
```
https://www.youtube.com/playlist?list=PLxxxxxxxxxxxxxxxxx
                                       ^^^^^^^^^^^^^^^^^^^
```

Thumbnail URL pattern (auto-generated from the first video in the playlist):
```
https://img.youtube.com/vi/{VIDEO_ID}/mqdefault.jpg
```

### Step 3 — (Optional) Manage playlists remotely via Gist

Set `gistUrl` to the Raw URL of a GitHub Gist containing `playlists.json`. The app fetches it on load — no redeployment needed to update your playlist.

```json
[
  { "id": "PLAYLIST_ID", "title": "Lo-Fi", "desc": { "ko": "잔잔한 비트", "en": "Chill beats", "ja": "チルビート" } }
]
```

### Step 4 — Deploy

```bash
# GitHub Pages
# 1. Fork this repo
# 2. Settings → Pages → Deploy from branch (main)
# Done — no build step required.
```

---

Built by [MUMU LYST](https://www.youtube.com/@mumu.records) — a sub helps us keep making content.

---

## Tech Stack

| | |
|---|---|
| Frontend | Vanilla JS, HTML5, Tailwind CSS (CDN) |
| AI | TensorFlow.js 4.x + COCO-SSD 2.x |
| Storage | localStorage only |
| Hosting | GitHub Pages |
