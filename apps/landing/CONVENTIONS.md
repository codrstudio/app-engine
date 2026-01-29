# Landing Page Conventions

## Architecture

Next.js App Router. Each landing page is a **route group** under `src/app/`.

```
src/app/
  layout.tsx          # Global: fonts, ThemeProvider, base metadata, JSON-LD
  globals.css         # Brand CSS variables (light/dark)
  sitemap.ts          # Auto-generated sitemap
  robots.ts           # Auto-generated robots.txt

  (landing)/          # Route group = one complete landing page
    page.tsx          # Metadata export + section composition
    hero.tsx
    features.tsx
    how-it-works.tsx
    testimonials.tsx
    cta-section.tsx
    navbar.tsx
    footer.tsx
```

## Creating a New Landing Page

1. Create a new route group: `src/app/(my-landing)/`
2. Add `page.tsx` with `export const metadata` and section imports
3. Add section components in the same folder
4. Register the route in `sitemap.ts`

Content lives **inline** in each component. No separate content files.

## SEO Pattern

Every `page.tsx` exports metadata via Next.js Metadata API:

```tsx
import { createPageMetadata } from "@/lib/metadata"

export const metadata = createPageMetadata({
  title: "Page Title",
  description: "Page description for search engines.",
  path: "/",
})
```

`createPageMetadata` auto-fills: OpenGraph, Twitter Card, canonical URL, robots directives.

Global `layout.tsx` provides: `metadataBase`, `title.template`, viewport, themeColor, icons, JSON-LD (Organization + WebSite).

## Animations

Reusable wrappers in `src/components/animations/`:

| Component | Purpose | Usage |
|-----------|---------|-------|
| `FadeIn` | Fade + slide up on mount | Wrap any element |
| `StaggerContainer` | Sequential child reveals | Wrap a list, children use `staggerItem` variant |
| `ScrollReveal` | Reveal when scrolled into view | Wrap sections or cards |

Button pattern: `whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}`
Card pattern: `whileHover={{ y: -4 }}` with spring `stiffness: 400, damping: 25`

## Theme

CSS variables in `globals.css` mapped from `specs/brand/agiliza/brand.json`. Dark mode via `next-themes` with `class` strategy. Key tokens: `--primary`, `--accent`, `--background`, `--foreground`, `--card`, `--muted`, `--border`.

## Image Generation

`scripts/generate-images.ts` uses OpenRouter API to generate background images. Run `npm run generate:images`. Fallback: CSS gradients with brand colors.

## Key Files

- `src/lib/metadata.ts` - SEO metadata helper
- `src/lib/utils.ts` - `cn()` classname merge
- `src/lib/fonts.ts` - Font config (Inter, swap, preload)
- `src/components/ui/` - shadcn/ui components
- `public/` - Favicon, OG image, apple-touch-icon, generated backgrounds
