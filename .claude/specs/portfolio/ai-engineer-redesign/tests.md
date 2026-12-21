# tests — portfolio/ai-engineer-redesign
| # | Check | Method |
|---|-------|--------|
| 1 | Build clean, prerender ok | `npm run build` (CI=true to fail on warnings) |
| 2 | Résumé PDFs 200 + application/pdf under /portfolio/ | local http server + curl |
| 3 | No docs.google.com | grep src + build |
| 4 | Key text in raw HTML | grep build/index.html |
| 5 | JSON-LD parses | python json.loads |
| 6 | Desktop 1440 / tablet 820 / mobile 375 screenshots | headless Chrome, visual review |
| 7 | Console errors = 0 | headless Chrome --enable-logging |
| 8 | Internal anchors resolve | every href="#x" has an element id="x" |
| 9 | External links 2xx/3xx | curl |
| 10 | Independent review | fresh reviewer agent on diff + résumé text |
