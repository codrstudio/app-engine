# Brand Assets Convention

Each brand is stored under `public/brands/{slug}/` with the following structure:

| Arquivo | Formato | Tamanho | Tema | Uso |
|---------|---------|---------|------|-----|
| `brand.json` | JSON | — | — | Tokens CSS (palette, tokens, custom) light/dark |
| `favicon.ico` | ICO | 32×32 | light | Browser tab (legacy) |
| `favicon.svg` | SVG | any | light | Browser tab (modern) |
| `apple-touch-icon.png` | PNG | 180×180 | light | iOS home screen bookmark |
| `og-image.png` | PNG | 1200×630 | light | Open Graph / social share |
| `og-image-dark.png` | PNG | 1200×630 | dark | Open Graph / social share (dark) |
| `icons/icon-72.png` | PNG | 72×72 | light | Push notifications badge |
| `icons/icon-192.png` | PNG | 192×192 | light | PWA icon (Android, desktop) |
| `icons/icon-192-dark.png` | PNG | 192×192 | dark | PWA icon dark variant |
| `icons/icon-512.png` | PNG | 512×512 | light | PWA icon (splash, store) |
| `icons/icon-512-dark.png` | PNG | 512×512 | dark | PWA icon dark variant |
| `icons/icon-192-maskable.png` | PNG | 192×192 | light | Android adaptive icon (maskable) |
| `icons/icon-512-maskable.png` | PNG | 512×512 | light | Android adaptive icon (maskable) |
| `icons/icon-192-maskable-dark.png` | PNG | 192×192 | dark | Android adaptive icon dark |
| `icons/icon-512-maskable-dark.png` | PNG | 512×512 | dark | Android adaptive icon dark |
| `splash/splash-750x1334.png` | PNG | 750×1334 | light | iOS splash — iPhone 6/7/8 |
| `splash/splash-750x1334-dark.png` | PNG | 750×1334 | dark | iOS splash dark |
| `splash/splash-1170x2532.png` | PNG | 1170×2532 | light | iOS splash — iPhone 12/13 |
| `splash/splash-1170x2532-dark.png` | PNG | 1170×2532 | dark | iOS splash dark |
| `splash/splash-1179x2556.png` | PNG | 1179×2556 | light | iOS splash — iPhone 14/15 |
| `splash/splash-1179x2556-dark.png` | PNG | 1179×2556 | dark | iOS splash dark |
| `splash/splash-1284x2778.png` | PNG | 1284×2778 | light | iOS splash — iPhone 12/13 Pro Max |
| `splash/splash-1284x2778-dark.png` | PNG | 1284×2778 | dark | iOS splash dark |
| `splash/splash-1290x2796.png` | PNG | 1290×2796 | light | iOS splash — iPhone 14/15 Pro Max |
| `splash/splash-1290x2796-dark.png` | PNG | 1290×2796 | dark | iOS splash dark |
| `splash/splash-1320x2868.png` | PNG | 1320×2868 | light | iOS splash — iPhone 16 Pro Max |
| `splash/splash-1320x2868-dark.png` | PNG | 1320×2868 | dark | iOS splash dark |
| `splash/splash-1536x2048.png` | PNG | 1536×2048 | light | iOS splash — iPad Mini/Air |
| `splash/splash-1536x2048-dark.png` | PNG | 1536×2048 | dark | iOS splash dark |
| `splash/splash-1668x2388.png` | PNG | 1668×2388 | light | iOS splash — iPad Pro 11" |
| `splash/splash-1668x2388-dark.png` | PNG | 1668×2388 | dark | iOS splash dark |
| `splash/splash-2048x2732.png` | PNG | 2048×2732 | light | iOS splash — iPad Pro 12.9" |
| `splash/splash-2048x2732-dark.png` | PNG | 2048×2732 | dark | iOS splash dark |
| `screenshots/screenshot-wide.png` | PNG | 1280×720 | neutral | PWA install prompt (desktop) |
| `screenshots/screenshot-narrow.png` | PNG | 390×844 | neutral | PWA install prompt (mobile) |
| `brand/icon.svg` | SVG | — | light | UI icon (sidebar, headers) |
| `brand/icon-dark.svg` | SVG | — | dark | UI icon dark variant |
| `brand/logotype.svg` | SVG | — | light | Full logo (sidebar expanded, login) |
| `brand/logotype-dark.svg` | SVG | — | dark | Full logo dark variant |
| `brand/logotype-squared.svg` | SVG | — | light | Squared logo (avatar, compact) |
| `brand/logotype-squared-dark.svg` | SVG | — | dark | Squared logo dark variant |

## brand.json Schema

```json
{
  "brand": "slug",
  "title": "Display Name",
  "themes": {
    "light": {
      "palette": { "background": "#hex", ... },
      "tokens": { "card-foreground": "{foreground}", ... },
      "custom": { "success": "#hex", ... }
    },
    "dark": { ... }
  }
}
```

Tokens may reference palette values using `{key}` syntax (e.g., `"{foreground}"`).
