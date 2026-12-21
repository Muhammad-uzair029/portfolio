# frontend-ui — portfolio/ai-engineer-redesign

## Design direction
- Light, editorial, neutral: background stone-50 `#FAFAF9`, surfaces white, ink `#1C1917`, muted `#57534E`,
  hairlines `#E7E5E4`. One accent: deep teal `#0F766E` (AA on white: 5.4:1). Dark footer band `#1C1917`.
- Type: Inter (400/500/600/700 only) with tight tracking on headings; JetBrains-style labels via `font-mono`
  system stack (no extra font download). Max line length ~68ch.
- Motion: 400ms fade/translate reveal once; disabled under prefers-reduced-motion. No particles, typewriter, glows.
- Icons: react-icons (tree-shaken, already a dependency); Font Awesome CDN removed.
- Figma parity: WARN — no Figma source; text-only spec.

## Sections (in order)
Navbar (sticky, blur) · Hero · Proof strip · Selected work · Experience · Services · Expertise · Certifications ·
Writing · Contact · Footer.

## Components
`Section` (eyebrow + h2 + intro), `Button` variants (primary/secondary/ghost), `ResumeLinks`, `Tag`, `ProjectCard`
(case-study layout: problem / solution / role / architecture / stack / impact / link), `Icon` wrappers.
Content lives in `src/data/*.js`, not inline in components.
