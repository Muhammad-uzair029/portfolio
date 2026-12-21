# brief-refined — portfolio/final-readiness
Mode `-y`; no push/deploy. No redesign.
## Scope
1 compact mobile hero · 2 six-width layout check · 3 SkillFacet featured · 4 Lead résumé (blocked: none provided)
5 claim verification · 6 contact + link verification · 7 "Read case study" as real focusable link · 8 headshot (none)
9 case URLs: direct, refresh, no-trailing-slash, unknown → 404 page · 10 SEO/OG/robots/JSON-LD audit
11 résumé View/Download · 12 build/lint/tests/axe/Lighthouse · 13 diff review + artifacts
## Pre-findings
- Résumés: latest AI/Lead still identical (md5 9f4c1c66…). SkillFacet skills: 27 dirs (verified via gh API).
- Email: résumé + site = muhammaduzairse@gmail.com.
- Artifacts: build/ tracked (33 files, duplicate of deploy output); pages.js unused, targets wrong branch.
- Risk: `npm run deploy` (gh-pages -d build) would replace the gh-pages branch (which holds source) with build only.
