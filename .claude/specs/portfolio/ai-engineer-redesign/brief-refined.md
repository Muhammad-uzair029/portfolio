# brief-refined — portfolio/ai-engineer-redesign

Mode: `-y` (user asked for end-to-end implementation without stopping at recommendations).

## Goal
Reposition the portfolio for "Senior AI Engineer & Technical Lead" (6+ yrs), rebuilt in a minimal, premium visual
language, for two audiences: recruiters (experience → projects → résumé → contact) and founders (what I build →
case studies → discuss project).

## Source of truth
- `~/Downloads/Muhammad Uzair - Senior AI Engineer Resume.pdf` (== `resume_AI.pdf`, md5 9f4c1c66…)
- Technical Lead résumé supplied via Google Drive — byte-identical to the AI résumé (same md5).
- Embedded résumé links (LinkedIn, project sites, Credly, npm) extracted with qpdf.
Every claim on the site must trace to the résumé or to existing verified site content (Medium articles, project URLs).

## Audit findings
- SoftAims dates (site: Oct 2023–Present; résumé: Technical Team Lead Mar 2026–Present).
- "60%" / "40%" process-improvement and "5+ years" claims not in résumé → removed.
- 3× outdated Google Docs résumé links (Navbar desktop, Navbar mobile, Hero, About).
- Certifications: Claude Code in Action dated 2025 (résumé 2026); MCP: Advanced Topics missing.
- npm link points to non-existent `google-calendar-free-slots` (registry 404); correct: `-schedular`.
- Dead code: AboutMe, ExperienceCard, Leadership, MainBody, ProjectCard, SkillsBar, SkillsTab, migration, blog/*,
  hooks/*, scss/*, editable-stuff/{config.js,blog.jsx,resume.pdf,pp-profile_old.jpeg}.
- Performance: full Font Awesome CSS from CDN + 7 Inter weights; 40 animated particles; typewriter loop.
- SEO/AEO: prerender in place (scripts/prerender.js); keep and extend structured data.
