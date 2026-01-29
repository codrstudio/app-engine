export interface BrandTheme {
  palette: Record<string, string>;
  tokens: Record<string, string>;
  custom: Record<string, string>;
}

export interface BrandConfig {
  brand: string;
  title: string;
  description: string;
  slogan: string;
  themes: {
    light: BrandTheme;
    dark: BrandTheme;
  };
}

function hexToHsl(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;

  if (max === min) return `${0} 0% ${Math.round(l * 100)}%`;

  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
  else if (max === g) h = ((b - r) / d + 2) / 6;
  else h = ((r - g) / d + 4) / 6;

  return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}

function resolveValue(value: string, palette: Record<string, string>): string {
  const refMatch = value.match(/^\{(\w[\w-]*)\}$/);
  if (refMatch) {
    const key = refMatch[1]!;
    return palette[key] ?? value;
  }
  return value;
}

function resolveTheme(theme: BrandTheme): string {
  const vars: string[] = [];
  const resolvedPalette: Record<string, string> = {};

  // Palette — direct hex values
  for (const [key, hex] of Object.entries(theme.palette)) {
    resolvedPalette[key] = hex;
    vars.push(`--${key}: ${hexToHsl(hex)};`);
  }

  // Tokens — may reference palette via {key}
  for (const [key, value] of Object.entries(theme.tokens)) {
    const resolved = resolveValue(value, resolvedPalette);
    const isHex = resolved.startsWith("#");
    // Handle alpha hex (e.g. #3B2D52CC)
    if (isHex && resolved.length === 9) {
      const alpha = parseInt(resolved.slice(7, 9), 16) / 255;
      vars.push(`--${key}: ${hexToHsl(resolved.slice(0, 7))} / ${alpha.toFixed(2)};`);
    } else if (isHex) {
      vars.push(`--${key}: ${hexToHsl(resolved)};`);
    } else {
      vars.push(`--${key}: ${resolved};`);
    }
  }

  // Custom tokens
  for (const [key, value] of Object.entries(theme.custom)) {
    const resolved = resolveValue(value, resolvedPalette);
    const isHex = resolved.startsWith("#");
    if (isHex) {
      vars.push(`--${key}: ${hexToHsl(resolved)};`);
    } else {
      vars.push(`--${key}: ${resolved};`);
    }
  }

  return vars.join("\n  ");
}

function getOrCreateStyle(id: string): HTMLStyleElement {
  let el = document.getElementById(id) as HTMLStyleElement | null;
  if (!el) {
    el = document.createElement("style");
    el.id = id;
    document.head.appendChild(el);
  }
  return el;
}

export function applyBrandTokens(brandJson: BrandConfig): void {
  const style = getOrCreateStyle("brand-tokens");
  const lightVars = resolveTheme(brandJson.themes.light);
  const darkVars = resolveTheme(brandJson.themes.dark);
  style.textContent = `:root {\n  ${lightVars}\n}\n.dark {\n  ${darkVars}\n}`;
}

export function getThemeColor(brandJson: BrandConfig, dark: boolean): string {
  return dark
    ? brandJson.themes.dark.palette.background
    : brandJson.themes.light.palette.background;
}
