# DESIGN SPECIFICATION — Spatial Editorial Workbench

**Owner:** Muhammad Fawwaz Arrayyan (Junior Web Developer — Bekasi, West Java)  
**Aesthetic Direction:** Tactile Editorial Broadsheet & Spatial Archival Desk

---

## 1. Color Tokens
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--bg-paper` | `#F6F4EF` | Main workbench paper surface & mobile background |
| `--surface-card` | `#FFFFFF` | Project plates, photography frames, modal surfaces |
| `--surface-cream` | `#EFECE4` | Identity card, studio dossier, pinned masthead |
| `--ink-primary` | `#18181B` | Primary headlines, borders, preloader curtain |
| `--ink-muted` | `#52525B` | Metadata, EXIF specs, body descriptions |
| `--border-hairline` | `#D6D3CB` | 1px technical grid dividers & card borders |
| `--accent-crimson` | `#DC2626` | Photographic connector arc, active vernier needle |
| `--tape-washi` | `rgba(232, 226, 208, 0.72)` | Translucent archival tape on photo plates |

---

## 2. Typography System
- **Display & Editorial Headlines (`Playfair Display`):** Used for name masthead, intro manifesto lines, project titles, and italic *marginalia*.
- **UI & Body (`Inter`):** Clean, legible descriptions, case study breakdowns, and action buttons.
- **Technical Metadata (`JetBrains Mono`):** Coordinates `(X, Y)`, timestamps (`WIB`), EXIF camera settings, tech stack tags, and vernier scale markings (`01–10`).

---

## 3. Spatial & Viewport Architecture

### A. Intro Preloader (`IntroPreloader.jsx`)
- **Theme:** High-contrast dark ink curtain (`#18181B`) with warm paper typography (`#F6F4EF`).
- **Motion:** GSAP `SplitText` word-masked reveal (`yPercent: 115 -> 0 -> -115`) across sequential editorial statements, followed by an `expo.inOut` upward curtain wipe (`yPercent: -100`) revealing the workbench. Includes `Skip Intro` trigger.

### B. Desktop Spatial Workbench (`> 768px`)
- **Canvas:** 360° pannable and cursor-centered zoomable plane (`45%` to `165%`).
- **Background:** 60fps HTML5 Canvas **Magnetic Ink Field** (`28px` dot matrix reacting subtly to cursor proximity).
- **Artifacts (12 Plates):**
  - 1 Central Identity Card (`#EFECE4`)
  - 5 Engineering Project Plates (`01`–`05`)
  - 5 Tilted Photographic Plates with translucent washi tape (`PLATE 01`–`05`)
  - 1 Studio Contact & Availability Card
- **Connectors:** Real-time SVG cubic Bezier threads anchored to small top-center card pins, with a distance-based gravity sag, subtle offset ink shadow, and live updates during card drag/reset (`#D6D3CB` solid for engineering flow, `#DC2626` dashed for photographic arc).

### C. Mobile Pinned Masthead + 3D Mechanical Rolodex (`<= 768px`)
- **Top Pinned Masthead:** Permanent broadsheet identity header with name, role, compact stack pills, live Bekasi clock, and 1-tap `Copy Email`.
- **Center 3D Rolodex Drum:** 10 artifacts (`01–05 Selected Works` & `06–10 Field Archive`) arranged on a `540px` radius cylindrical arc (`48deg` angular step, `1400px` perspective) with inertia thumb spin, magnetic detent snap, and synchronized right-edge **Vernier Scale Dial**.
- **Bottom Quick Action Dock:** Category jump pills (`Works (5)`, `Gallery (5)`) + `About & Contact` bottom-sheet drawer.