PWA Mobile-First App — apps/app

 Stack

 - Vite 6 + React 19 + TypeScript
 - Tailwind CSS v4 + @tailwindcss/vite
 - shadcn/ui v4 (componentes via CLI)
 - Framer Motion (animacoes e transicoes)
 - React Router v7 (todas as rotas)
 - TanStack Query (data fetching + cache)
 - vite-plugin-pwa (Workbox, manifest, SW, auto-update)

 ---
 Arquitetura de Layout: Mobile-First com Equivalencia Web

 Mobile (< 768px)

 - Bottom Navigation fixo (safe-area, 44px touch targets)
 - Header sticky com backdrop-blur
 - Drawer (Sheet do shadcn) para acoes contextuais
 - Paginas full-screen com transicoes animadas (slide/fade)
 - Pull-to-refresh, swipe gestures

 Web (>= 1024px)

 - Sidebar retratil (sem topbar) — collapse/expand com icones
   - Menu mobile vira items da sidebar
   - Keyboard shortcut (Ctrl+B) para toggle
 - Area util multi-panel: ate 3 colunas alinhadas
   - Col 1: lista (ex: usuarios)
   - Col 2: detalhe (empty state ate selecionar)
   - Col 3: ou popup em vez de drawer
 - Drawer mobile → Dialog/Popup no web (via useMediaQuery)
 - Arredondamento e espacamento otimizados para desktop

 Tablet (768px–1024px)

 - Layout intermediario: sidebar compacta (icons only) + area util

 ---
 Roteamento — Tudo tem rota

 /                           → Dashboard
 /users                      → Lista de usuarios
 /users/:id                  → Visualizacao do usuario
 /users/:id/edit             → Edicao (drawer mobile / dialog web)
 /users/:id/tab/:tabName     → Guias do usuario
 /settings                   → Configuracoes
 /settings/:section          → Secao especifica

 - AnimatePresence com transicoes de pagina (fade+slide 200-300ms)
 - Nested routes com <Outlet> para multi-panel no web
 - Cada drawer/modal tem rota propria (back button funciona)

 ---
 Tokens CSS do Brand

 Compilar specs/brand/agiliza/brand.json em CSS custom properties:

 :root {
   --background: 42 50% 95%;       /* FAF7ED */
   --primary: 262 28% 55%;         /* 836BAE */
   --accent: 44 87% 61%;           /* F2CE45 */
   /* ... todos os tokens light */
 }
 .dark {
   --background: 268 24% 17%;      /* 2A2135 */
   /* ... todos os tokens dark */
 }

 Nenhuma cor hardcoded. Tudo via bg-primary, text-muted-foreground, etc.

 ---
 PWA — Implementacao Impecavel

 Manifest (manifest.webmanifest)

 - name, short_name, description
 - Icons de specs/brand/agiliza/compiled/ (72, 192, 512, maskable)
 - display: standalone, orientation: portrait
 - theme_color e background_color do brand
 - Screenshots (desktop + mobile) para install prompt

 Service Worker (via vite-plugin-pwa + Workbox)

 - Precache: shell da app (HTML, JS, CSS, fontes)
 - Runtime cache:
   - API calls: NetworkFirst (stale-while-revalidate para listas)
   - Imagens: CacheFirst (max 60 entries, 30 dias)
   - Fontes: CacheFirst (1 ano)
 - Auto-update: prompt ao usuario quando nova versao disponivel
   - Toast "Nova versao disponivel" com botao "Atualizar"
   - skipWaiting + clientsClaim controlados pelo user action
 - Offline fallback: pagina offline basica

 Splash Screens (iOS)

 - <link rel="apple-touch-startup-image"> para todos os tamanhos ja compilados em specs/brand/agiliza/compiled/splash/

 Meta Tags

 <meta name="apple-mobile-web-app-capable" content="yes">
 <meta name="apple-mobile-web-app-status-bar-style" content="default">
 <meta name="theme-color" content="#836BAE">
 <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">

 ---
 Estrutura de Arquivos

 apps/app/
 ├── index.html
 ├── package.json
 ├── tsconfig.json
 ├── tsconfig.app.json
 ├── vite.config.ts
 ├── components.json              (shadcn config)
 ├── public/
 │   ├── manifest.webmanifest
 │   ├── favicon.ico
 │   ├── favicon.svg
 │   ├── icons/                   (copiados do brand compiled)
 │   └── splash/                  (copiados do brand compiled)
 ├── src/
 │   ├── main.tsx                 (providers: Query, Router, Theme, Auth)
 │   ├── app.tsx                  (routes + AnimatePresence)
 │   ├── index.css                (tokens CSS do brand + utilities mobile)
 │   ├── sw-update.ts             (logica de update PWA)
 │   ├── components/
 │   │   ├── ui/                  (shadcn components)
 │   │   ├── layout/
 │   │   │   ├── app-shell.tsx        (responsive shell: sidebar web / bottom-nav mobile)
 │   │   │   ├── sidebar.tsx          (web sidebar retratil)
 │   │   │   ├── bottom-nav.tsx       (mobile bottom navigation)
 │   │   │   ├── multi-panel.tsx      (web multi-column layout)
 │   │   │   └── page-transition.tsx  (framer motion wrapper)
 │   │   ├── responsive/
 │   │   │   ├── responsive-modal.tsx (drawer mobile / dialog web)
 │   │   │   └── responsive-menu.tsx  (sheet mobile / sidebar web)
 │   │   └── pwa/
 │   │       └── update-prompt.tsx    (toast de nova versao)
 │   ├── hooks/
 │   │   ├── use-media-query.ts
 │   │   ├── use-mobile.ts           (boolean isMobile)
 │   │   └── use-pwa-update.ts
 │   ├── contexts/
 │   │   ├── theme-provider.tsx       (light/dark/system)
 │   │   └── auth-provider.tsx
 │   ├── lib/
 │   │   ├── utils.ts                 (cn, formatters)
 │   │   └── api.ts                   (client HTTP tipado)
 │   ├── pages/
 │   │   └── (paginas da app)
 │   └── routes.tsx                   (definicao centralizada de rotas)

 ---
 Componentes-Chave

 app-shell.tsx

 - Detecta isMobile via useMediaQuery
 - Mobile: renderiza <BottomNav> + header sticky
 - Web: renderiza <Sidebar> retratil + <MultiPanel>
 - Transicao suave entre layouts

 sidebar.tsx

 - Estado collapsed/expanded persistido em localStorage
 - Animacao com framer-motion (width transition)
 - Items = mesmos do bottom-nav + extras web-only
 - Tooltip nos icones quando collapsed
 - Ctrl+B toggle

 bottom-nav.tsx

 - 4-5 items maximos (thumb zone)
 - Active indicator animado (layout animation framer-motion)
 - Safe area padding (env(safe-area-inset-bottom))
 - Haptic feedback (navigator.vibrate)

 multi-panel.tsx

 - Web only: renderiza ate 3 <Outlet> side-by-side
 - Empty state na col 2 ate selecionarem item
 - Animacoes de entrada/saida por coluna

 responsive-modal.tsx

 - Mobile: <Drawer> (shadcn) com handle de arraste
 - Web: <Dialog> (shadcn) centralizado
 - Ambos controlados pela rota (abrir = navegar, fechar = voltar)

 ---
 Animacoes (Framer Motion)
 ┌────────────────────┬────────────────┬───────────┐
 │      Contexto      │    Duracao     │  Easing   │
 ├────────────────────┼────────────────┼───────────┤
 │ Page transition    │ 200-300ms      │ easeInOut │
 ├────────────────────┼────────────────┼───────────┤
 │ Sidebar toggle     │ 200ms          │ easeOut   │
 ├────────────────────┼────────────────┼───────────┤
 │ Modal enter/exit   │ 200ms          │ easeOut   │
 ├────────────────────┼────────────────┼───────────┤
 │ List item enter    │ 100ms stagger  │ easeOut   │
 ├────────────────────┼────────────────┼───────────┤
 │ Active indicator   │ spring(300,30) │ —         │
 ├────────────────────┼────────────────┼───────────┤
 │ Micro-interactions │ 100-150ms      │ easeOut   │
 └────────────────────┴────────────────┴───────────┘
 ---
 Fases de Implementacao

 Fase 1 — Scaffold + Infra

 1. Scaffold Vite + React + TS
 2. Configurar Tailwind v4 + shadcn/ui
 3. Tokens CSS do brand.json (light/dark)
 4. PWA setup (manifest, SW, meta tags, icons)
 5. Atualizar root package.json workspaces

 Fase 2 — Layout System

 1. app-shell.tsx (responsive detection)
 2. bottom-nav.tsx (mobile nav)
 3. sidebar.tsx (web nav retratil)
 4. page-transition.tsx (AnimatePresence)
 5. multi-panel.tsx (web multi-column)

 Fase 3 — Roteamento + Fundacao

 1. React Router setup com nested routes
 2. Rotas para cada view/drawer/tab
 3. responsive-modal.tsx (drawer↔dialog)
 4. Theme provider (light/dark/system)
 5. Auth provider + protected routes

 Fase 4 — PWA Polish

 1. SW update flow com toast
 2. Offline fallback page
 3. Cache strategies configuradas
 4. iOS splash screens
 5. Install prompt handling

 ---
 Verificacao

 1. npm run dev — app inicia sem erros
 2. Mobile (DevTools 375px): bottom-nav, drawer, touch targets 44px
 3. Web (1280px+): sidebar retratil, multi-panel, dialogs
 4. Lighthouse PWA audit: score 100
 5. Instalar PWA no mobile/desktop
 6. Toggle dark/light mode
 7. Navegacao: back button funciona em drawers/modals
 8. Todas as rotas acessiveis diretamente por URL