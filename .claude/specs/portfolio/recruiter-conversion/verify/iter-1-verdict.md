# iter-1 verdict — portfolio/recruiter-conversion
**Verdict: ship (local commit; push/deploy awaits owner approval)**

## Compile gate
- Tests 13/13 (incl. one per case-study route). eslint react-app: 0 problems. `CI=true npm run build`: 0 warnings.
- Prerender: 8 static pages (/ + 7 × /work/<slug>/), each with own title/description/canonical/OG/JSON-LD; sitemap 8 URLs.

## Browser QA (production build under /portfolio/, real Chrome via CDP)
- Home 360/390/768/1024/1440/1920: no overflow, 0 console errors. 7 case pages at 390/1440: same.
- axe-core (WCAG 2.0–2.2 A/AA + best practice): 0 violations on home and on case pages (engagemo, skillfacet) at 390 and 1440.
- Flow: card → case page → next → back → back → home; breadcrumb → /#work lands on section (bug found + fixed:
  hash scroll lost when React replaced prerendered markup). Résumé menu: Enter opens, Esc closes + returns focus.
- Direct URLs: all 8 pages, résumé PDF, sitemap, og-image → 200.
- Analytics: default build makes 0 requests to GoatCounter and shows no notice; opt-in build loads it and shows the
  footer disclosure; 43 tracked elements.

## Lighthouse 12.6.1 (local server without gzip)
| page | perf | a11y | BP | SEO |
|---|---|---|---|---|
| home mobile | 94 | 100 | 100 | 100 |
| home desktop | 100 | 100 | 100 | 100 |
| /work/engagemo/ mobile | 98 | 100 | 100 | 100 |
| /work/engagemo/ desktop | 100 | 100 | 100 | 100 |

## Independent fact-check (new content only)
0×H. 1×M fixed (GovWorx approach overstated AI design ownership). 3×L fixed (WCAG not a pipeline output; "AI search" not
"answers"; SkillFacet caption = preview image). "client projects" kept (résumé bullet says it).
