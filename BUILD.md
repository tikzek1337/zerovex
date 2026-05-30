# Build ZeroVex

## Requirements

- Node.js 20+ recommended.
- npm 10+ recommended.

## Install

```bash
npm install
```

## Run in development

```bash
npm run dev
```

This starts Vite and launches Electron against the local Vite dev server.

## Typecheck and lint

```bash
npm run typecheck
npm run lint
```

## Build app

```bash
npm run build
```

This creates:

- `dist/` for the renderer bundle.
- `dist-electron/` for Electron main/preload code.

## Create installers

```bash
npm run dist
npm run dist:win
```

Installer output is in `release/`.

Windows target:

- NSIS installer.

macOS target:

```bash
npm run dist:mac
```

macOS signing/notarization is not configured in this MVP.

## Installer branding

Electron Builder reads these assets:

- `build/icon.ico`
- `build/icon.icns`
- `build/icon.png`
- `build/installer-sidebar.png`
- `build/installer-header.png`

Run the placeholder generator:

```bash
node scripts/generate-assets.mjs
```

For release quality, export final `.ico` and `.icns` from the SVG identity in `src/assets/icons/zvx-icon.svg`.
