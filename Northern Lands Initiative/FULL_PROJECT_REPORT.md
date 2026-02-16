Northern Lands Initiative — Full Project Report

Last updated: February 16, 2026

Purpose
-------
This document is a complete, technical reference for the Northern Lands Initiative website. It contains an exact file map, descriptions of styling and design systems, JavaScript architecture and behavior, accessibility and responsiveness notes, testing instructions, known issues, and recommended next steps. Provide this file to another AI or developer to give them full context for maintenance, enhancements, or deployment.

Project root
------------
p:\Northern Lands Initiative\

Files and folders (detailed)
---------------------------
- index.html
- about.html
- what-we-do.html
- mission-vision.html
- contact.html
- COMPREHENSIVE_PROJECT_GUIDE.md
- PROJECT_REFERENCE.md
- FULL_PROJECT_REPORT.md  <-- this file

Directories:
- css/
  - global.css            # Shared styles, variables, buttons, header/footer rules
  - index.css             # Home page specific styles (hero, activities grid, cards)
  - about.css             # About page specific styles (leadership, values, hero)
  - what-we-do.css        # Programs page specific styles (hero fixes added)
  - mission-vision.css    # Mission & Vision page styles
  - contact.css           # Contact page + form styles

- js/
  - global.js             # Loads header/footer partials, initMobileMenu, setActiveNavLink, loads particles
  - index.js              # Home page interactivity: fade-in, parallax, hero video autoplay logic
  - about.js              # About page interactivity (scroll animations, parallax, video playback)
  - what-we-do.js         # Programs page interactivity (scroll animations, parallax, video playback)
  - mission-vision.js     # Page script for mission-vision (if present)
  - contact.js            # Contact page; form validation and submission (client-side)
  - particles.js          # Canvas-based particle system

- partials/
  - header.html           # Sticky header markup injected by global.js
  - footer.html           # Footer markup injected by global.js

- assets/
  - images/
    - logo.jpeg           # Organization logo (used in header)
    - (team photos to be added by user)
  - icons/
    - land.svg
    - legal.svg
    - environment.svg
    - research.svg

Design system and styling
-------------------------
1. Global variables (in `css/global.css` :root):
   - --burnt-orange: #CC5500  (primary)
   - --forest-green: #228B22 (secondary)
   - --white: #FFFFFF
   - --light-gray: #F5F5F5
   - --dark-gray: #333333
   - --heading-font: Montserrat
   - --body-font: Open Sans
   - --transition: 0.3s ease

2. Typography
   - Headings: Montserrat (bold), used site-wide for H1-H6 and buttons
   - Body: Open Sans for paragraph text and small UI text

3. Buttons
   - `.btn` base in `global.css` and site-wide
   - `.btn-primary`: burnt orange background, white text, hover scale + shadow
   - `.btn-secondary`: forest green background, white text

4. Cards
   - 4-card gradient pattern reused across pages (home activities, about values, programs)
   - nth-child selectors apply subtle gradient per card:
     - 1: Orange gradient (burnt theme)
     - 2: Green gradient
     - 3: Blue gradient
     - 4: Purple gradient
   - Icons: white circular background, centered SVG

5. Hero sections
   - Background video (MDN flower.mp4) or poster image (Unsplash desert photo)
   - Dark overlay (rgba(0,0,0,0.35)) to ensure readability
   - `hero-media` configured with `object-fit: cover` and min-width/min-height to cover area
   - Play button fallback `.hero-play` for blocked autoplay

Responsiveness and layout
-------------------------
Breakpoints used:
- Mobile: <768px
- Tablet: 768px–1023px
- Desktop: >=1024px

Patterns:
- Mobile-first base styles; media queries expand at tablet and desktop
- Grids use CSS Grid with `auto-fit` or `repeat(...) minmax(...)` so cards wrap naturally
- Hero adjustments:
  - Parallax disabled on small screens (background-attachment set to scroll in mobile-specific CSS)
  - Hero height 90vh on mobile for improved visible content
- Leadership and values sections collapse 4 → 2 → 1 columns using media queries

JavaScript architecture
-----------------------
- `js/global.js`: central loader that fetches `partials/header.html` and `partials/footer.html`, initializes the mobile menu and active nav link, and dynamically loads `particles.js`.
- Page scripts (`index.js`, `about.js`, `what-we-do.js`) share the same structure:
  - Intersection Observer setup for `.fade-in-up` elements with threshold 0.2 and rootMargin '-50px'
  - `initParallax()` — requestAnimationFrame based parallax at ~0.25x
  - `attemptHeroVideoPlayback()` — ensures `muted`, `playsinline`, `preload` and runs `video.load(); video.play();` with Promise handling. If autoplay is blocked, shows `.hero-play` button which triggers `video.play()` on user click.
- `js/particles.js`: creates a full-window canvas, initialises a particle pool (counts adjusted by viewport size), updates positions in `requestAnimationFrame`, respawns off-screen particles.

Functional overview (per feature)
--------------------------------
- Header & footer injection: DRY approach for shared layout
- Responsive mobile menu: toggled by hamburger button with `aria-expanded`
- Hero video autoplay with user-play fallback: handles modern browser autoplay restrictions
- Parallax: subtle depth effect on hero media
- Fade-in animations: progressive content reveal via Intersection Observer
- Gradient cards: reused style system for visual cohesion
- Particles: decorative, non-interactive canvas overlay for ambiance
- Contact form: client-side validation; requires backend for submissions

Accessibility
-------------
- Semantic HTML structure (header, main, section, footer)
- ARIA attributes used for hamburger toggling and labels where relevant
- Alt text present on images, and placeholders used for missing headshots
- Color palette chosen for good contrast against white backgrounds; hero text uses shadows for readability over video
- Keyboard accessibility: links and buttons are native elements and focusable

Testing instructions (local)
---------------------------
1. Start a local static server from the project root. Examples:

Python 3:
```bash
python -m http.server 8000
```

Node (http-server):
```bash
npx http-server -p 8000
```

2. Open http://localhost:8000/ in your browser.

3. Test checklist:
   - Open `what-we-do.html` and `index.html` in desktop and mobile devtools:
     - Hero video must cover the full hero area and have no horizontal gaps.
     - Headline and CTA should be centered and legible over the video.
     - If autoplay is blocked, the play button should appear and start playback when clicked.
   - Resize viewport to tablet and mobile widths:
     - Card grids should collapse to 2 or 1 columns as expected.
     - Leadership portraits (placeholders) should stack vertically on mobile.
   - Inspect console for any errors (fetch failures for partials, CORS on remote video, JS exceptions).
   - Confirm particle animation plays and does not block interaction (pointer-events: none).

Known issues & recommendations
------------------------------
- External video hosting (pexels/coverr/CDN) can be unreliable or blocked; MDN flower.mp4 currently used as a reliable placeholder. For production, host videos locally under `assets/videos/` with multiple resolutions.
- Large videos can slow load; add a low-res fallback and progressive enhancement via `<source>` with media queries or JS selection.
- Contact form lacks a backend—recommend Formspree, Netlify Forms, or a simple backend endpoint.
- Consider adding `loading="lazy"` to below-the-fold images for better performance.
- For further performance: minify CSS/JS and enable Gzip/Brotli on server.

Deployment & environment notes
------------------------------
- The site is static and can be hosted on GitHub Pages, Netlify, Vercel, or any static host.
- Recommended headers:
  - `Cache-Control` for assets
  - `Content-Security-Policy` if using external resources
- Use HTTPS for production to avoid mixed-content blocking of remote assets.

Next steps & suggested enhancements
----------------------------------
1. Host hero video(s) locally with multiple resolutions and wire a small JS switcher to pick the best quality by connection speed.
2. Integrate a backend or service for contact form handling.
3. Optimize images and produce WebP versions.
4. Add sitemap.xml and robots.txt for SEO
5. Add GA/analytics and privacy notice
6. Add unit or integration tests for JS where feasible (e.g., modularize autoplay logic and test expected behavior in headless browser)

Appendix: quick file pointers
----------------------------
- Header injection: `js/global.js` and `partials/header.html`
- Hero behavior & autoplay logic: `js/index.js`, `js/what-we-do.js`, `js/about.js`
- Particle system: `js/particles.js`
- Global styling: `css/global.css`
- Home hero + cards: `css/index.css`
- About page: `about.html` + `css/about.css` + `js/about.js`
- Programs page: `what-we-do.html` + `css/what-we-do.css` + `js/what-we-do.js`

Contact
-------
If you want, I can also:
- Add local video files and wire a fallback chain (`assets/videos/*` + `<source>` tags)
- Generate a JSON machine-readable summary of this report for ingestion by another AI
- Create a minimal `README.md` with developer steps and deployment commands

End of report.
