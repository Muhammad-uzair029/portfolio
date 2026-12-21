# learnings — portfolio/recruiter-conversion (2026-12-22)
- Prerendered static route files give GitHub Pages real deep links without a router or 404 hack.
- After replacing prerendered markup, re-apply location.hash scroll; the browser's initial anchor jump is lost.
- Reveal (transform) and hover-lift (transform) on one element conflict; keep them on separate elements (hit twice).
- Headless QA: scroll with behavior:'instant' and ≥120ms steps, or IntersectionObserver reveals never fire.
No skill patch applied.
