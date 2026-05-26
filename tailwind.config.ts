import type { Config } from "tailwindcss";

/**
 * Design tokens for King & Queen Barber — Rebuild 2.0 (Dark Luxury)
 *
 * Color philosophy:
 *  - obsidian (#050505)  — page anchor, the "depth" black, used full-bleed
 *  - onyx (#0d0c0a)      — primary surface (cards, alt sections) — slightly warmer than obsidian
 *  - graphite (#1a1815)  — borders, hairlines, soft separation between dark sections
 *  - smoke (#26221d)     — elevated surfaces, hover states on dark
 *  - champagne (#d4a857) — the gold accent — buttons, rules, eyebrows, hairlines
 *  - bronze (#9e7a35)    — hover state for champagne; deeper highlight
 *  - ivory (#f5f1ea)     — primary text on dark; soft warm white (not pure white — feels expensive)
 *  - parchment (#a39b8d) — muted body copy on dark; warm cool grey
 *
 * Type pairing:
 *  - display: Playfair Display (high-contrast serif, large sizes only)
 *  - serif:   Cormorant Garamond (lighter serif for editorial body / quotes)
 *  - sans:    Inter (UI, nav, body where serif would be heavy)
 *
 * Motion: gentle, never bouncy. 400-500ms ease-out for hovers and reveals.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#050505",
        onyx: "#0d0c0a",
        graphite: "#1a1815",
        smoke: "#26221d",
        champagne: "#d4a857",
        bronze: "#9e7a35",
        ivory: "#f5f1ea",
        parchment: "#a39b8d",
      },
      fontFamily: {
        display: ["var(--font-display)", "Playfair Display", "serif"],
        serif: ["var(--font-serif)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        eyebrow: "0.22em",
        tighter: "-0.02em",
        tightest: "-0.035em",
      },
      fontSize: {
        // editorial display sizes
        "display-xl": ["clamp(3.5rem, 9vw, 7.5rem)", { lineHeight: "0.95", letterSpacing: "-0.035em" }],
        "display-lg": ["clamp(2.75rem, 6vw, 5rem)", { lineHeight: "1.02", letterSpacing: "-0.03em" }],
        "display-md": ["clamp(2rem, 4vw, 3.25rem)", { lineHeight: "1.08", letterSpacing: "-0.02em" }],
      },
      maxWidth: {
        container: "1280px",
        prose: "62ch",
      },
      transitionTimingFunction: {
        luxe: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
