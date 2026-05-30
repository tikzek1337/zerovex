# ZeroVex

ZeroVex is a minimal, privacy-first Chromium desktop browser built with Electron, TypeScript, React and Vite.

## Design direction

The implemented visual system uses an **obsidian / cold silver** palette with muted cyan edge light and tiny amber warmth. It avoids generic AI/SaaS styling: no purple gradients, no heavy UI kits, no analytics dashboards. The shell uses rounded pill tabs, a dark layered surface, soft blur, restrained glow, subtle noise and custom SVG icons.

Alternative palettes considered:

- Graphite / obsidian / cold silver with muted cyan edge light — selected.
- Deep blue-black with amber micro-accents — kept as secondary glow language.
- Frosted charcoal with green phosphor accents — rejected as too terminal-like.

## Features

- Custom Electron browser chrome.
- Tabs, active tab state, new/close tab.
- Address bar with URL/search detection.
- DuckDuckGo, Brave Search and Startpage engines.
- Local start page, local settings page and first-run welcome modal.
- Bookmark bar and editable bookmarks in Settings.
- Privacy-first defaults: no telemetry, no sync, no crash reporting integration.
- Electron hardening: `contextIsolation`, `nodeIntegration: false`, sandboxed renderer/webviews and permission blocking.
- Electron Builder distribution with an NSIS Windows installer.

## Development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run dist
npm run dist:win
```

Build output is written to `release/`.

## Change project links

Update these files:

- `src/renderer/components/StartPage.tsx`
- `src/renderer/components/WelcomeModal.tsx`
- `src/renderer/components/SettingsPage.tsx`
- `src/main/store.ts` for default GitHub bookmark.

## Change default bookmarks

Edit `defaults.bookmarks` in `src/main/store.ts`.

## Change app name

Update:

- `package.json` `name`, `productName`, `appId`
- `src/main/main.ts` `app.setName`
- visible labels in React components.

## Change icons and installer branding

Replace:

- `build/icon.png`
- `build/icon.ico`
- `build/icon.icns`
- `build/installer-sidebar.png`
- `build/installer-header.png`
- `src/assets/logo.svg`

The included script can regenerate placeholder PNG branding:

```bash
node scripts/generate-assets.mjs
```

For production Windows/macOS releases, replace generated placeholders with hand-exported `.ico` and `.icns`.
