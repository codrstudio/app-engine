const SPLASH_SIZES = [
  "750x1334",
  "1170x2532",
  "1179x2556",
  "1284x2778",
  "1290x2796",
  "1320x2868",
  "1536x2048",
  "1668x2388",
  "2048x2732",
] as const;

function setLink(rel: string, href: string, extra?: Record<string, string>): void {
  let link = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!link) {
    link = document.createElement("link");
    link.rel = rel;
    document.head.appendChild(link);
  }
  link.href = href;
  if (extra) {
    for (const [k, v] of Object.entries(extra)) {
      link.setAttribute(k, v);
    }
  }
}

function setMeta(name: string, content: string): void {
  let meta = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = name;
    document.head.appendChild(meta);
  }
  meta.content = content;
}

function buildManifest(
  title: string,
  shortName: string,
  themeColor: string,
  bgColor: string,
) {
  return {
    name: title,
    short_name: shortName,
    start_url: "/",
    display: "standalone",
    theme_color: themeColor,
    background_color: bgColor,
    icons: [
      {
        src: `/brands/current/icons/icon-72.png`,
        sizes: "72x72",
        type: "image/png",
      },
      {
        src: `/brands/current/icons/icon-192.png`,
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: `/brands/current/icons/icon-512.png`,
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: `/brands/current/icons/icon-192-maskable.png`,
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: `/brands/current/icons/icon-512-maskable.png`,
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    screenshots: [
      {
        src: `/brands/current/screenshots/screenshot-wide.png`,
        sizes: "1280x720",
        type: "image/png",
        form_factor: "wide",
      },
      {
        src: `/brands/current/screenshots/screenshot-narrow.png`,
        sizes: "390x844",
        type: "image/png",
        form_factor: "narrow",
      },
    ],
  };
}

function injectSplashLinks(): void {
  for (const size of SPLASH_SIZES) {
    const [w, h] = size.split("x");
    const dpr = parseInt(w!) > 1500 ? 3 : 2;

    // Light
    const lightLink = document.createElement("link");
    lightLink.rel = "apple-touch-startup-image";
    lightLink.href = `/brands/current/splash/splash-${size}.png`;
    lightLink.media = `(device-width: ${Math.round(parseInt(w!) / dpr)}px) and (device-height: ${Math.round(parseInt(h!) / dpr)}px) and (-webkit-device-pixel-ratio: ${dpr}) and (prefers-color-scheme: light)`;
    document.head.appendChild(lightLink);

    // Dark
    const darkLink = document.createElement("link");
    darkLink.rel = "apple-touch-startup-image";
    darkLink.href = `/brands/current/splash/splash-${size}-dark.png`;
    darkLink.media = `(device-width: ${Math.round(parseInt(w!) / dpr)}px) and (device-height: ${Math.round(parseInt(h!) / dpr)}px) and (-webkit-device-pixel-ratio: ${dpr}) and (prefers-color-scheme: dark)`;
    document.head.appendChild(darkLink);
  }
}

let manifestBlobUrl: string | null = null;

export function applyPWAMeta(
  title: string,
  shortName: string,
  themeColor: string,
  bgColor: string,
): void {
  // Favicon
  setLink("icon", `/brands/current/favicon.svg`, { type: "image/svg+xml" });
  setLink("apple-touch-icon", `/brands/current/apple-touch-icon.png`);

  // Meta
  setMeta("theme-color", themeColor);
  document.title = title;

  // Manifest (dynamic blob URL)
  if (manifestBlobUrl) URL.revokeObjectURL(manifestBlobUrl);
  const manifest = buildManifest(title, shortName, themeColor, bgColor);
  const blob = new Blob([JSON.stringify(manifest)], {
    type: "application/json",
  });
  manifestBlobUrl = URL.createObjectURL(blob);
  setLink("manifest", manifestBlobUrl);

  // Splash screens (iOS)
  injectSplashLinks();
}
