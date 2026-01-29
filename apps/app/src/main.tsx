import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BootScreen } from "@/components/pwa/boot-screen";
import { applyBrandTokens, getThemeColor, type BrandConfig } from "@/lib/brand";
import { applyPWAMeta } from "@/lib/pwa";
import { App } from "@/app";

const appTitle = import.meta.env.VITE_APP_TITLE;
const appShortName = import.meta.env.VITE_APP_SHORT_NAME;

const root = createRoot(document.getElementById("root")!);

// Show boot screen immediately
root.render(<BootScreen />);

async function boot() {
  try {
    // 1. Fetch brand.json
    const brandRes = await fetch("/brands/current/brand.json");
    if (!brandRes.ok) throw new Error("Failed to load brand config");
    const brandJson: BrandConfig = await brandRes.json();

    // 2. Apply brand tokens (CSS custom properties)
    applyBrandTokens(brandJson);

    // 3. Apply PWA meta (favicon, manifest, splash, theme-color)
    const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const themeColor = getThemeColor(brandJson, isDark);
    applyPWAMeta(
      appTitle,
      appShortName,
      themeColor,
      brandJson.themes.light.palette.background,
    );

    // 4. Render app
    root.render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Erro ao inicializar";
    root.render(<BootScreen error={message} />);
  }
}

boot();
