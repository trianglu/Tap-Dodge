# Tap Dodge

A one-button endless runner built as a progressive web app. Jump and duck past obstacles, collect coins, and chase high scores across shifting biomes.

## Features

- **Simple controls** — tap/click/Space to jump; swipe down (or hold down) to duck under floating hazards
- **Game modes** — Classic, Zen (slower), and Blitz (fast from the start)
- **Score biomes** — City Night → Desert Dusk → Neon Grid → Deep Space as your run climbs
- **Fever Mode** — build near-miss streaks to trigger a power window
- **Coins & shop** — spend coins on trails, skins, titles, auras, charms, relics, and upgrades
- **Daily / weekly challenges** — rotating targets, missions, and a weekly leaderboard (local)
- **Prestige** — reset upgrades for permanent coin bonuses
- **Achievements, stats, and shareable scores**
- **PWA** — installable with a service worker; mute, pause, accessibility settings (shake, particles, colorblind palette, reduced motion)

## Controls

| Input | Action |
| --- | --- |
| Tap / click / Space | Jump (also starts and restarts) |
| Swipe down | Duck through overhead gaps |
| Mute / pause buttons | Toggle sound and pause mid-run |

Survive as long as you can — speed ramps up over time.

## Run locally

```bash
npm start
# or: python3 -m http.server 8080
```

Open [http://localhost:8080](http://localhost:8080).

### Phone on the same Wi‑Fi

1. Find your computer’s LAN IP (macOS: `ipconfig getifaddr en0`)
2. On your phone, open `http://<your-ip>:8080`

Serve over HTTP rather than opening `index.html` as a file — some browsers restrict `localStorage` and the service worker for `file://` URLs.

## Project layout

| File | Role |
| --- | --- |
| `index.html` | Shell, HUD, menus, screens |
| `game.js` | Core loop, physics, obstacles, rendering |
| `style.css` | Layout and UI styling |
| `meta.js` | Modes, daily missions, settings, stats |
| `shop.js` | Wallet, procedural catalog, upgrades |
| `extras.js` | Prestige, synergies, weekly board, share helpers |
| `biomes.js` | Score-gated visual themes |
| `audio-music.js` | Procedural SFX / music |
| `achievements-data.js` | Achievement definitions |
| `sw.js` / `manifest.webmanifest` | PWA offline shell |
| `capacitor.config.json` | Native wrapper config |
| `netlify.toml` | Static deploy headers |

No build step — static HTML/CSS/JS only.

## Deploy

This is a static site. Point any host (Netlify, GitHub Pages, S3, etc.) at the project root. `netlify.toml` already sets MIME types and `Cache-Control` for the service worker.

## Mobile apps (optional)

[Capacitor](https://capacitorjs.com/) is configured (`com.tapdodge.game`, `webDir: "."`).

```bash
npm run cap:sync      # copy web assets into native projects
npm run cap:ios       # open Xcode
npm run cap:android   # open Android Studio
```

(Requires Capacitor CLI and platform projects set up once.)

## License

Private project — not licensed for redistribution unless you add a license later.
