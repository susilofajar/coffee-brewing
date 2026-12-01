# Coffee Brewing Lab

A modern coffee brewing platform with interactive recipe calculations, brewing guides, and personalized brewing tools.

Part of the personal digital ecosystem:
- Portfolio: `https://susilofajar.my.id`
- QR Generator: `https://qr.susilofajar.my.id`
- Coffee Brewing Lab: `https://kopi.susilofajar.my.id`

## Features

- **Recipe Explorer**: Searchable and filterable catalog of manual brew, immersion, pressure, and traditional Indonesian coffee recipes.
- **Smart Brewing Calculator**: Real-time calculation of coffee dose, water ratios, optional ingredients, and explicit separation of extraction water, dilution water, cooling ice, and serving ice.
- **Dynamic Brewing Timeline**: Data-driven pouring and steeping stages generated from JSON recipe configurations.
- **Timestamp-Based Brewing Timer**: Accurate real-time timer with stage indicators, progress bar, and optional audio chimes.
- **Brewing Guides & Local Favorites**: Educational guides and browser-persisted favorites without requiring an account.
- **PWA & Offline Support**: Installable web application with Service Worker caching.

## Tech Stack

- Astro + TypeScript
- Tailwind CSS with multi-theme CSS design tokens (`dark`, `light`, `ocean`, `sunset`, `forest`)
- Vitest for unit and integration testing

## Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm test
npm run check
npm run build
```
