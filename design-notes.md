# Design notes — King & Queen Barber, Rebuild 2.0

Companion to v1 (`../kingandqueenbarber-ca/`). Both are deployed live so the owner can compare and pick.

## Direction

**Dark luxury.** Where v1 read warm/regal/cream, v2 leans into a deep nighttime palette — the kind you'd find on the homepage of a high-end NYC barbershop. Almost-black anchors with champagne-gold accents, restrained motion, magazine typography.

## Palette

| Token       | Hex       | Role                                              |
|-------------|-----------|---------------------------------------------------|
| `obsidian`  | `#050505` | Page anchor. Hero backgrounds, alt body sections. |
| `onyx`      | `#0d0c0a` | Primary surface — slightly warmer than obsidian.  |
| `graphite`  | `#1a1815` | Hairline borders between dark sections.           |
| `smoke`     | `#26221d` | Elevated surfaces, hover states on dark.          |
| `champagne` | `#d4a857` | The gold — buttons, rules, eyebrows, accents.     |
| `bronze`    | `#9e7a35` | Hover state for champagne.                        |
| `ivory`     | `#f5f1ea` | Primary text. Soft warm white (not pure).         |
| `parchment` | `#a39b8d` | Muted body copy.                                  |

## Typography

- **Display:** Playfair Display — high-contrast serif for headlines.
- **Editorial accent:** Cormorant Garamond italic — used for accent words inside headlines (`<span class="serif-italic">Soft</span> ceremony.`).
- **UI / body:** Inter — clean sans for nav, eyebrows, buttons, body where serif would feel heavy.
- All loaded via `next/font/google` — zero CLS, self-hosted, GDPR friendly.
- Display sizes are fluid via `clamp()` so the hero feels right from 320px to 4K.

## Motion

- Easing: `cubic-bezier(0.22, 1, 0.36, 1)` (called `ease-luxe` in Tailwind).
- Durations: 300–700ms. Nothing snappy, nothing bouncy.
- Header darkens on scroll past 20px (magazine masthead feel).
- Hover states extend gold rules underneath service cards (`w-12 → w-20`).
- Initial hero reveal is staggered: eyebrow → headline → body → CTAs.

## Layout principles

- One column at narrow widths; 12-col asymmetric grids at `lg+` with sticky title columns and offset content blocks.
- Generous vertical rhythm: sections are `py-24 sm:py-32` minimum.
- Borders are full-width hairlines in `graphite`, not card-style — keeps the editorial feel.
- Photography is full-bleed with multi-layered dark gradients, never floated as a card.

## Pages

- **Home** — Banner hero, philosophy split, three signature services, four-image gallery teaser, hours + visit invitation.
- **Services** — Categorized price list (Men / Women) with sticky category headers. Marks "call to book" services explicitly.
- **About** — Story split with portrait, three numbered pillars (welcome / clean station / honest answer).
- **Gallery** — All 14 portfolio shots in varied-aspect editorial grid with hover captions.
- **Contact** — Three-column NAP/hours, full-width grayscale-tinted map.
- **404** — Branded "that page is closed" page.

## Mobile

- Hamburger morphs into X. Full-screen drawer takeover with numbered nav items.
- Hero, philosophy split, services, gallery, hours — all collapse to single column at `< lg`.
- Body scroll locked while drawer open.
- Tap-to-call phone link in drawer footer.

## SEO

- Per-page `<title>` and meta description via Next.js metadata API.
- One `<h1>` per page.
- `HairSalon` JSON-LD in root layout with NAP, geo, hours, Facebook.
- `app/sitemap.ts` + `app/robots.ts` auto-generated.

## How to compare

- **v1 (warm regal):** https://8-devs.github.io/kingandqueenbarber-ca/
- **v2 (dark luxury):** https://8-devs.github.io/kingandqueenbarber-ca-v2/

Both pull the same canonical NAP, prices, hours, photos. Only the design changes.
