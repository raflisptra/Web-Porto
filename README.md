# Rafli Saputra — Single-page portfolio

Static HTML/CSS/JavaScript, no build step. Use VS Code Live Server on index.html or run `python -m http.server 5500` in this directory, then visit http://localhost:5500. Internet access is required for CDN libraries and Google Fonts. A static SVG background, normal scroll, native horizontal scrolling, CSS highlight, feature tabs and project dialogs work without the CDN. The page can be opened directly as well, but Live Server is recommended.

## Files
- index.html: semantic sections, content, project cards, CDN scripts.
- style.css: brand variables, grain background, glass panels, bento and responsive design.
- script.js: Vanta NET, Rough Notation, original embedded Lottie animation, GSAP/ScrollTrigger, Lenis, Motion and native fallbacks.

## Customize
- Set `--brand`, `--bg`, `--ink` in style.css. Vanta and Rough Notation take their accent from `--brand`; illustration colors and Lottie palette are manually coordinated and can be edited separately.
- Edit portfolio copy, links and project cards in index.html and `projects`/`features` in script.js. The project visualizations are illustrative mockups, not actual screenshots. No live project links or contact emails have been invented.
- For desktop pinning, use a viewport at least 901px wide and 720px tall, where the pinned content fits. On small screens use feature buttons and native horizontal swipe. On phones the bento is one column. Reduced-motion preferences disable scroll-driven and continuous animations.
- Replace the LinkedIn URL if necessary. Project details use a native dialog.

## Libraries
- Three.js r134 + Vanta 0.5.24
- Rough Notation 0.5.1
- Lottie-web 5.12.2 (original inline vector animation, speed 0.55)
- GSAP + ScrollTrigger 3.13.0
- Lenis 1.3.11 (synced with GSAP ticker)
- Motion 12.23.24

References: https://github.com/tengbao/vanta, https://github.com/rough-stuff/rough-notation, https://github.com/airbnb/lottie-web, https://gsap.com/docs/v3/Plugins/ScrollTrigger/, https://github.com/darkroomengineering/lenis, https://motion.dev/docs/quick-start.

## Credentials update
The `assets/`, `experience/`, and `thumbnails/` folders are siblings of index.html. Original PDFs are kept intact; thumbnails are WebP previews of the first page. Cards support category filters, six-item initial display, original-document links and native dialog previews. On mobile, PDF previews use thumbnails and the original link. The two Cisco files are grouped into a single course-completion card. Review the original documents for personal identifiers before public deployment.
