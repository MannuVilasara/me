# Locked Design System — Option A: Riso Editorial Matte

## 1. Strict 5-Token Palette (No Random Colors)

| Token | CSS Variable | Hex | Role |
| :--- | :--- | :--- | :--- |
| **Paper Cream** | `--bg-base` | `#F7F5F0` | Main base canvas & hero background |
| **Matte Marigold** | `--bg-warm` | `#F3C969` | Side-pulled / highlight section block |
| **Matte Matcha** | `--bg-cool` | `#CEE57B` | Projects / interactive section block |
| **Deep Olive Moss** | `--frame-tint` | `#566A18` | Frame / border tint for Matcha blocks |
| **Soft Paper Card** | `--bg-card` | `#FCFBF8` | Cards, pills, speech bubbles, radial dial |
| **Deep Charcoal Ink** | `--ink` | `#1B1C20` | Primary typography, borders, shadows, 404 abyss |
| **Muted Ink** | `--ink-muted` | `#4A4D57` | Secondary body copy (same ink hue) |
| **Vermilion Dot** | `--accent-dot` | `#E04E39` | Single accent: dot separators, status dot, hover/CTA |

## 2. Surface & Geometry Rules
- **Matte Paper Texture:** `2–3%` SVG fractalNoise grain overlay + subtle manga halftone dot accents.
- **Bubble UI:** Rounded pill buttons/badges (`rounded-full`) and squircle cards (`rounded-3xl`) with `1.5px` `--ink` borders and crisp matte offset shadows.
- **Slanting Dividers:** GPU-friendly `clip-path: polygon(...)` section transitions.
- **Motion:** GPU-composited (`transform` / `translate3d`, `opacity`, `clip-path`) via GSAP.

## 3. Typography
- **Display / Bubble Headings / JP Stamps:** `M PLUS Rounded 1c`
- **Body Copy:** `Plus Jakarta Sans`
- **Monospace / Dot Lists / Telemetry / Badges:** `JetBrains Mono`

## 4. Platform & Performance Architecture
- **Framework:** Astro (`output: 'static'` + `@astrojs/vercel` API routes for corner radio / presence)
- **Mobile-first (`< 768px / < 1024px`):** Fast, lightweight HTML/CSS with tap-friendly Corner Radio and subtle "Best experienced on PC" badge. **No heavy WebGL character loaded on mobile.**
- **Desktop (`PC`):** Stripped `langcore-live2d-studio` WebGL2 character guide (no face tracking), GSAP scroll/side-pull/dot-expand choreography, circular radial nav dial, and `/404` bottomless abyss.
