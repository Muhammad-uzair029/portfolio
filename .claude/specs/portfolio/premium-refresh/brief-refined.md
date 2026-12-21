# brief-refined — portfolio/premium-refresh
Mode: `-y` (brief: "Do not stop after providing recommendations"). Constraint: commit locally, **no push/deploy**.

## Audit of previous implementation (redesign/ai-engineer-portfolio @ 4df4df8)
- Layout capped at 72rem (1152px) → wide empty margins at 1440/1920; ~20,800px page height at 360px.
- Hero leads with headline; name/title small. CTAs fine; résumé download duplicated in 5 places.
- Two résumé buttons point to byte-identical PDFs (md5 9f4c1c66…) → misrepresents two résumés.
- Section eyebrow labels + services numbering (decorative); expertise = 50+ badges.
- Experience lists client projects (PersonAI, GovWorx, Illuscriber, PDFEditor, ORYN) as if employers.
- "HIPAA-compliant" wording implies formal certification.
- Animated hero backdrop + count-up conflict with new brief; axe: 1 serious (aria-label on span in CountUp).
- No copy-email; no case-study depth; writing list of 13 with no descriptions.
- Lighthouse never measured.

## Decisions (user, 2026-12-21)
- Employers: SoftAims since Oct 2023 (Technical Team Lead from Mar 2026); PersonAI, GovWorx, Illuscriber, PDFEditor,
  ORYN = client projects under SoftAims (ORYN began before joining).
- HIPAA → "built to HIPAA requirements".
- Wound detection: featured, résumé line only, anonymized.
- Remove animated hero backdrop.
