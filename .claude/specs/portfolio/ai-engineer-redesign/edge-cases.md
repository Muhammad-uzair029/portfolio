# edge-cases — portfolio/ai-engineer-redesign
- Base path `/portfolio/`: résumé PDFs and images must use PUBLIC_URL / bundler imports.
- No JS: prerendered markup must be readable; reveal animations must not leave content invisible for crawlers
  (text is in DOM regardless; visual-only).
- `prefers-reduced-motion`: disable reveal/transition motion.
- Keyboard: skip link, visible focus rings, mobile menu toggle with aria-expanded, Escape closes menu.
- Mobile ≤ 375px: no horizontal scroll; tap targets ≥ 44px.
- Projects without public links (PersonAI, AI Writing Coach, PDFEditor): render no link, never a dead `#`.
- Confidential clients: only names already in the résumé; no metrics beyond résumé.
