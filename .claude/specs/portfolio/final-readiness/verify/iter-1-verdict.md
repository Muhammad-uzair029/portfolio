# iter-1 verdict — portfolio/final-readiness
**Verdict: ship (local commit; awaiting owner approval to push/deploy). Blocked item: distinct Lead résumé (not provided).**
- Tests 14/14; eslint 0; `CI=true npm run build` clean; prerender 8 pages + 404.html + sitemap (8 URLs).
- Six widths (home): no overflow, 0 console errors; 7 case pages at 360/1440: same; 404 at 390/1440: same (one expected
  "404" resource log for the document itself). axe 0 violations (home, skillfacet, 404).
- GitHub-Pages-like server: all /work/<slug>/ → 200 with own title; no trailing slash → 301; unknown → 404 noindex page;
  refresh on case page keeps route.
- Card: Tab → "Read the <name> case study" with ring around card; click on empty card area opens study.
- Résumé: Download filename Muhammad-Uzair-Senior-AI-Engineer-Resume.pdf; View opens PDF in new tab; 200 application/pdf.
- Links: all 200 (Medium/npm 403 to bots → verified via RSS feed and npm registry).
- SEO: per-page canonical/og:url/description/twitter/1×h1; JSON-LD home WebSite+ProfilePage+Person, case pages
  WebSite+Person+CreativeWork; sitemap == pages; robots has Sitemap line; og-image 1200×630.
- Lighthouse: home m94/d100, skillfacet m98/d100; a11y/BP/SEO 100.
