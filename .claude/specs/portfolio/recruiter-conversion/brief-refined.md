# brief-refined — portfolio/recruiter-conversion
Mode `-y`. No push/deploy without approval. Preserve navy/white/teal identity; no redesign.

## Audit (8c5f818)
- Card expansion defect confirmed in owner's own capture (Downloads/screencapture…00_26_20.pdf): opening a
  <details> case study stretches sibling cards in the same grid row.
- Container 80rem; body 15–16px, chips 12px, nav 14px → small at wide viewports.
- Expertise: 5 equal columns at xl; AI + leadership not emphasised.
- Highlights strip omits product-level metrics (15k/day, 5k migration, 27 skills).
- No per-project URLs; everything on one page; no project-level metadata.
- Résumés: Lead PDF still identical (md5 9f4c1c66…) → keep single résumé, report.
- No analytics; no Search Console guidance.

## Plan
1. Static, shareable case-study pages at /portfolio/work/<slug>/ (prerendered per route, own title/meta/canonical/JSON-LD,
   in sitemap). Cards become compact links; no in-grid expansion.
2. Evidence: SkillFacet real image (repo site/public/og.png); architecture figures built from verified facts for
   Engagemo, PersonAI, GovWorx, Healthcare (anonymized), PDFEditor. ThrivePlanet text-only.
3. Impact section with attribution (personal / leadership / product metric / credential).
4. Width 82.5rem, larger type, expertise 2 prominent + 3 standard, tighter spacing.
5. Hero role-fit line. 6. Optional GoatCounter analytics (off unless REACT_APP_GOATCOUNTER_CODE set), disclosed.
7. docs/SEO.md (Search Console + sitemap), docs/ANALYTICS.md (UTM links).
