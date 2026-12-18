// The site's colours ("Bazaar Bold": red, saffron, near-black). globals.css holds the same values as CSS
// variables; palette.test.ts checks the two agree and that text stays readable.
export type Token =
  | "bg"
  | "surface"
  | "surface-2"
  | "tile"
  | "ink"
  | "muted"
  | "line"
  | "accent"
  | "accent-hover"
  | "on-accent"
  | "sale"
  | "ok"
  | "warm"
  | "deal"
  | "on-deal";

export const PALETTE: Record<"light" | "dark", Record<Token, string>> = {
  light: {
    bg: "#FFFFFF",
    surface: "#FBF8F2",
    "surface-2": "#F3EDE1",
    tile: "#F4F2EE",
    ink: "#141414",
    muted: "#5E5A53",
    line: "#E9E1D2",
    accent: "#C8102E",
    "accent-hover": "#A50D26",
    "on-accent": "#FFFFFF",
    sale: "#B00D27",
    ok: "#17733F",
    warm: "#FFF7E6",
    deal: "#FFB703",
    "on-deal": "#141414",
  },
  dark: {
    bg: "#171513",
    surface: "#201E1B",
    "surface-2": "#2A2724",
    tile: "#EFEBE4",
    ink: "#F3EFE8",
    muted: "#B3ACA1",
    line: "#36322D",
    accent: "#F2707F",
    "accent-hover": "#F58C98",
    "on-accent": "#171513",
    sale: "#F59A9A",
    ok: "#6FCF97",
    warm: "#221D14",
    deal: "#FFC23D",
    "on-deal": "#141414",
  },
};

// Text/background pairs used on the page (both themes).
export const PAIRS: [Token, Token][] = [
  ["ink", "bg"],
  ["ink", "surface"],
  ["ink", "surface-2"],
  ["ink", "warm"],
  ["muted", "bg"],
  ["muted", "surface"],
  ["muted", "warm"],
  ["on-accent", "accent"],
  ["on-accent", "accent-hover"],
  ["accent", "bg"],
  ["accent", "surface"],
  ["accent", "warm"],
  ["sale", "bg"],
  ["sale", "surface"],
  ["ok", "bg"],
  ["on-deal", "deal"],
];

// Photo tiles stay light in both themes, so text on a tile is always dark.
export const PAIRS_ON_TILE = ["#111418", "#5B6170", "#C8102E"];

function luminance(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  const channel = (v: number) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
}

/** WCAG contrast ratio between two #RRGGBB colours (1 to 21). */
export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
