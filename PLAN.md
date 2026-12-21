# TECHNICAL IMPLEMENTATION PLAN — React + GSAP

**Target Stack:** Vite + React + Tailwind CSS v4 + GSAP (`SplitText`, `Draggable`, `InertiaPlugin`, `Observer`) + Lucide React

---

## 1. Directory Structure
```text
fawwaz-workbench/
├── design.md
├── plan.md
├── index.html                    # Google Fonts & page metadata
└── src/
    ├── main.jsx
    ├── index.css                 # Tailwind import, CSS variables, 3D utilities
    ├── App.jsx                   # Viewport switcher, Preloader & Modal state manager
    ├── data/
    │   └── portfolioData.js      # Profile, 5 Projects, 5 Gallery plates, initial (X,Y) coords
    ├── components/
    │   ├── IntroPreloader.jsx    # GSAP SplitText sequential intro + curtain wipe
    │   ├── MagneticInkBg.jsx     # 60fps HTML5 Canvas magnetic dot-grid background
    │   ├── DesktopWorkbench.jsx  # GSAP Draggable cards + 360° pan/zoom + live SVG threads
    │   ├── MobileRolodex.jsx     # Pinned masthead + GSAP Observer 3D Rolodex + Vernier dial
    │   └── Modals.jsx            # Project Case Study modal, EXIF Lightbox, About drawer
```

---

## 2. Step-by-Step Build Phases

### Phase 1: Project Initialization & Assets
- [ ] Scaffold Vite React project and install dependencies:
  `npm install gsap @gsap/react lucide-react`
  `npm install -D tailwindcss @tailwindcss/vite`
- [ ] Configure `vite.config.js` with `@tailwindcss/vite` plugin.
- [ ] Import `Playfair Display`, `Inter`, and `JetBrains Mono` in `index.html`.
- [ ] Set up design tokens and font utility classes in `src/index.css`.

### Phase 2: Data Layer & Global Modals
- [ ] Populate `src/data/portfolioData.js` with real personal bio, email, GitHub/LinkedIn URLs, 5 projects, and 5 photographic plates.
- [ ] Build `src/components/Modals.jsx` supporting:
  - Case Study detail modal (architecture breakdown, stack badges, live/repo links)
  - High-contrast EXIF Photo Lightbox
  - Mobile `About & Contact` editorial sheet

### Phase 3: Intro Preloader & Magnetic Background
- [ ] Implement `src/components/IntroPreloader.jsx` using GSAP `SplitText` and timeline curtain exit (`onComplete` unmounts preloader).
- [ ] Implement `src/components/MagneticInkBg.jsx` with `requestAnimationFrame` pointer attraction and clean resize handling.

### Phase 4: Desktop Spatial Workbench (`DesktopWorkbench.jsx`)
- [ ] Build pan/zoom viewport container with cursor-centered wheel zoom and HUD controls (`Reset Layout`, `-`/`+` zoom, live `(X, Y)` readout).
- [ ] Attach GSAP `Draggable.create()` with `inertia: true` to all 12 cards (`onDrag` and `onThrowUpdate` trigger SVG path recalculation).
- [ ] Render live SVG cubic Bezier connector threads between Identity, Projects, Gallery, and Contact nodes.

### Phase 5: Mobile 3D Mechanical Rolodex (`MobileRolodex.jsx`)
- [ ] Build fixed top **Pinned Identity Masthead** with live `Asia/Jakarta` clock and clipboard email copy feedback.
- [ ] Implement 3D cylindrical stage (`perspective: 1400px`) using GSAP `Observer` for vertical touch drag + inertia momentum + `48deg` detent snapping.
- [ ] Sync right-edge **Vernier Scale Dial** (`01–10`) and bottom category dock (`Works (5)`, `Gallery (5)`, `About & Contact`).

### Phase 6: QA & Deployment
- [ ] Verify zero pointer-event conflicts between card dragging and canvas panning.
- [ ] Test responsive breakpoint transition (`768px`) and touch momentum on mobile viewport.
- [ ] Run `npm run build` and deploy to Vercel / Netlify.