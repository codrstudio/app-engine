# apps/app — PWA Mobile-First

## Stack
Vite 6 + React 19 + TS, Tailwind v4, shadcn/ui v4, Framer Motion, React Router v7, TanStack Query, vite-plugin-pwa.

## Branding
- Título e nome curto via `.env`: `VITE_APP_TITLE`, `VITE_APP_SHORT_NAME`.
- Assets fixos em `public/brands/current/` (ver `CONVENTIONS.md`).
- `brand.json` → hex→HSL → CSS custom properties (`:root` light, `.dark` dark).
- Manifest PWA gerado em runtime via blob URL com icons/splash do brand.

## Layout
- Mobile (<768px): bottom-nav + header sticky + drawers.
- Tablet (768–1024): sidebar compacta (icons only).
- Desktop (≥1024): sidebar retrátil (Ctrl+B) + multi-panel.
- Drawer mobile → Dialog desktop (via `useMediaQuery`).
- Todas as rotas navegáveis por URL (drawers/modals têm rota própria).

## Proxy (`apps/proxy`)
- Ponto de entrada único em dev e produção (porta 9000).
- Roteia por path: `/api/*` → backbone, resto → app, landing por domínio/path.
- SSE e WebSocket sem buffering (http-proxy direto, sem middleware de transform).
- Substitui nginx/traefik em dev — `npm run dev:all` e pronto.

## PWA
- Service Worker: precache do shell, runtime cache (brand assets CacheFirst 30d, API NetworkFirst, fonts CacheFirst 1y).
- Auto-update: toast "Nova versão disponível" com skip-waiting.
- iOS: splash screens e apple-touch-icon injetados no boot por slug.
- Manifest dinâmico com nome/ícone do brand.

## Porta
`5180` — não alterar (ver CLAUDE.md).
