# portfolio/recruiter-conversion
**Status:** in-progress · **Started:** 2026-12-22
## Acceptance criteria
1. No card stretching; each case study has a direct URL that works as a static file under /portfolio/.
2. Case-study pages: problem, role, approach, outcome, technologies, links; evidence figure where verified.
3. Impact section labels whose achievement each metric is.
4. Container ≤ 1320px; body ≥ 16px; chips ≥ 13px; expertise emphasises AI + leadership.
5. Analytics: zero network requests unless configured; disclosure when on; résumé/contact/social/case clicks tracked.
6. Per-page title/description/canonical/OG/JSON-LD; sitemap lists all pages.
7. 0 overflow at 6 widths, 0 axe violations (home + a case page), Lighthouse measured, tests + build green.
## Files touched (allowlist)
src/**, public/**, scripts/prerender.js, tailwind.config.js, docs/**, .claude/specs/**
