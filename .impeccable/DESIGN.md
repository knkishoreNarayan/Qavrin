# QAVRIN Design System (`DESIGN.md`)

## Core Palette Tokens

- **Ground Base (`--p-bg`):** `#f7f7f5` (Soft White — primary light reading ground and hero canvas)
- **Ground Surface (`--p-surface`):** `#d8d1c5` (Warm Beige — alternating editorial bands & primary dark-ground monogram fill)
- **Ink (`--p-ink`):** `#202020` (Architectural Charcoal — primary copy, headings, strokes, dark band ground `--p-inv-bg`)
- **Muted Ink (`--p-muted` / `--p-inv-muted`):** `#5c5852` (light grounds) / `#b8b3aa` (charcoal grounds)
- **Primary Action / Accent (`--p-action` / `--p-accent`):** `#f15a24` (Vibrant Orange — reserved strictly for primary actions, focus indicators, and live status dots)
- **Dark Ground Monogram Variant:** Warm beige monochrome `#D8D1C5` on Charcoal `#202020`; Light ground two-tone `#1C1B19` + `#F15A24`.

## Typography & Hierarchy

- **Display & UI Sans:** `"Host Grotesk", system-ui, sans-serif` (weights `400` and `500`; display tracking `-0.035em` / `-0.04em`)
- **Technical Monospace:** `"JetBrains Mono", ui-monospace, monospace` (`13px`, tabular-numeral enabled where paired with telemetry tags)
- **Type Scale (`system.css` + `layout.css`):**
  - Hero `<h1>`: `clamp(40px, 3.048vw + 28.11px, 72px)`, line-height `1.02`
  - Section `<h2>`: `clamp(30px, 1.72vw + 23.3px, 48px)`, line-height `1.1`, muted secondary sentence
  - Stat figures: `clamp(28px, .952vw + 24.29px, 38px)`, `font-variant-numeric: tabular-nums`
  - Body / Cards: `16px–20px`, line-height `1.5–1.55`, minimum microcopy `13px`

## Layout & Rhythm

- **Shell:** Fixed 72px opaque top bar (`nav--split`, 56px mobile) -> `<main id="top">` -> `<footer className="footer closing ground-inverse">` + mobile conditional `.actionbar`.
- **Container:** `.wrap` (`min(100% - 2 * var(--gut), 1280px)`), `--gut` `80px` desktop, `48px` tablet, `24px` phone.
- **Screen Pacing:** Full-screen `--h: 1` (`100svh`) sections on desktop; responsive `--h: 2` / `--hm: 2` stacking where card rows expand vertically.

## Interactive React Bits Primitives (`src/components/reactbits/`)

- `SplitText.jsx` — Masked GSAP hero headline entrance once on initial load (bypassed under `prefers-reduced-motion`).
- `FlowingMenu.jsx` — Discipline index rows syncing active preview photography in `#services`.
- `SpotlightCard.jsx` — Radial warm-orange pointer highlight inside Charcoal `.card` containers (`#work`).
- `DecryptedText.jsx` — Hover/focus character reveal on phase spec badges (`#process`).
- `CountUp.jsx` — Smooth eased numeric count-up for verified technical specs (`#process`).

## Media & Provenance

- `/favicon.svg` — Official 3-arm folded Q chevron SVG (`QavRin ICON ONLY.svg`).
- `/media/studio-desk.jpg`, `/media/studio-sunlit.jpg`, `/media/studio-dark.jpg`, `/media/studio-workspace.jpg`, `/media/work-*.jpg` — Real Unsplash studio hardware & workspace photographs.
- `/media/match-cut-reel.mp4`, `/media/system-story-preview.mp4` — QAVRIN produced 60fps portrait reels (`preload="none"`, explicit user Play/Pause controls).
