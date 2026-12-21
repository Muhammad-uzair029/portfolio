# code-audit — portfolio/ai-engineer-redesign
- External links: `target="_blank" rel="noopener noreferrer"`.
- PII: phone number not rendered on site; résumé PDFs contain phone + email (user-supplied for publication).
- No secrets, no third-party scripts added; Font Awesome CDN removed (smaller supply-chain surface).
- Delete dead components only after grep confirms zero imports.
