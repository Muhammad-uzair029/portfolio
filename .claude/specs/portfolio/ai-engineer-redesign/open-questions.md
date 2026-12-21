# open-questions — portfolio/ai-engineer-redesign

## BLOCKING
_None remaining._ Resolved with the user before stage 1 (AskUserQuestion, 2026-12-21):
- Two résumés → user supplied Drive link for the Technical Lead résumé. It is byte-identical to the AI résumé.
  Resolution: ship both buttons wired to separate files; flag in result.md that content is identical.
- Public contact details → user pointed to the résumé. Resolution: email + LinkedIn on site; phone not shown on
  the site (PDFs, which the user supplied for download, still contain it — flagged).
- Review → dedicated branch + local preview; no deploy.

## Non-blocking
- **MGS Apps Technology (Flutter, Jan–Jun 2021)** is on the current site but not the résumé — resolution:
  auto-default (omission ≠ conflict; keep as a one-line earlier role).
- **Profile photo is a casual selfie** — resolution: auto-default (use tight crop; recommend a headshot).
- **Unused npm deps (bootstrap, react-bootstrap, axios, typist, skeleton, router)** — resolution: auto-default
  (leave package.json untouched; package installs are blocked in this environment; list in result.md).
