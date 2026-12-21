# iter-1 verdict — portfolio/premium-refresh
**Verdict: ship (local commit only; push/deploy awaits owner review)**

## Compile gate
- `CI=true react-scripts test`: 6/6 pass. `CI=true npm run build`: compiled, 0 warnings; prerender ~110 KB markup.
- eslint (react-app config): 0 problems.

## Browser QA (real Chrome via CDP, production build at /portfolio/)
| width | overflow | console | page height |
|---|---|---|---|
| 360 | none | 0 | 16,142 (was 20,800) |
| 390 | none | 0 | 15,297 (was 19,815) |
| 768 | none | 0 | 11,037 (was 14,618) |
| 1024 | none | 0 | 9,260 (was 12,304) |
| 1440 | none | 0 | 8,275 (was 11,867) |
| 1920 | none | 0 | 8,275 (was 11,867) |
- axe-core 4.7 (WCAG 2.0/2.1/2.2 A+AA + best-practice): 0 violations at 1440 and 390 (before: 1 serious).
- Keyboard: skip link first; nav → résumé menu (Enter opens, Tab enters, Esc closes + returns focus); focus ring present.
- Deep link #case-skillfacet opens its case study; anchors clear the sticky header (heading at 160px, header 65px).
- mailto subjects: "Senior AI Engineer / Technical Lead opportunity", "AI project discussion" (+ body template).

## Lighthouse 12.6.1 (local python server: no gzip/cache headers, so cache/compression audits understate GitHub Pages)
| preset | perf | a11y | best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| mobile (3 runs) | 95 / 95 / 95 | 100 | 100 | 100 | 2.9 s | 0 | 0–70 ms |
| desktop (2 runs) | 98 / 100 | 100 | 100 | 100 | 0.6–0.9 s | 0 | 0 ms |
First mobile run was 88; fixed by non-blocking Google Fonts and breakpoint-scoped portraits (hidden 640px image was downloading on mobile).

## Independent fact-check (fresh agent, sources only)
0×H. 10×M framing fixed (healthcare wording, service→example mapping, SkillFacet/SoftAims inference, "end to end",
"27 skills run the loop"). L items fixed except MGS Apps Firebase detail (owner's earlier site) and "client projects" (résumé).

## Links
All external links 200 except medium.com and npmjs.com (403 to bots; articles verified via RSS, package via registry).
