# portfolio/ai-engineer-redesign

**Status:** shipped on branch (awaiting review)
**Started:** 2026-12-21
**Shipped:** —
**Author(s):** Muhammad Uzair (brief), Claude (feature-loop)

## Summary
Single-page portfolio rebuild: new content model from the résumé, neutral light design with one accent, services
section, dual résumé downloads, contact section, structured data, removal of dead code and the Font Awesome CDN.

## Non-goals
- Framework migration (CRA stays).  - Blog/CMS.  - Contact form backend (mailto only; no paid services).

## Acceptance criteria
1. Hero states name, "Senior AI Engineer & Technical Lead", 6+ years, CTAs: View projects, Download résumé, Contact.
2. Two résumé downloads (AI primary) served from `/portfolio/resume/…pdf`, HTTP 200, `application/pdf`.
3. No `docs.google.com` links remain in `src/` or build.
4. Every experience/project claim traceable to the résumé.
5. Sections: Work, Experience, Services, Expertise (no percentage bars), Certifications, Writing, Contact.
6. Build passes with zero warnings; prerender writes full markup; JSON-LD validates as JSON.
7. 1440px and 375px screenshots: no overflow, no overlap; zero console errors.
8. Keyboard: skip link, focus visible, menu operable.

## Files touched (allowlist — implementer must not exceed)
- `src/App.js`, `src/index.css`, `src/index.js`, `tailwind.config.js`
- `src/data/*.js` (new), `src/components/**` (rewrite; delete unused), `src/hooks/*` (delete), `src/scss/*` (delete)
- `src/editable-stuff/*` (delete unused; keep cropped portrait), `src/assets/*`
- `public/index.html`, `public/resume/*.pdf` (new), `public/sitemap.xml`, `public/manifest.json`
- `scripts/prerender.js`
- `.claude/specs/**`
