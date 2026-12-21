# result — portfolio/ai-engineer-redesign
**Status:** ship (iter 1, 0 heal iterations) · branch `redesign/ai-engineer-portfolio` · not deployed

See verify/iter-1-verdict.md for evidence.

## Open items for the owner
1. Technical Lead résumé PDF is byte-identical to the AI résumé (md5 9f4c1c66…). Replace
   `public/resume/Muhammad-Uzair-Technical-Lead-Resume.pdf` when a distinct version exists.
2. Résumé PDFs contain the phone number; the site itself does not show it.
3. Portrait is a cropped casual selfie; a professional headshot is recommended (`src/assets/portrait.jpg`, square ≥480px).
4. Unused deps remain in package.json (bootstrap, react-bootstrap, axios, react-typist-component,
   react-loading-skeleton, react-router, react-router-dom, sass, gh-pages) — package changes were blocked here.
5. `build/` is tracked in git on gh-pages; deploy = merge, build, copy `build/.` to root.
