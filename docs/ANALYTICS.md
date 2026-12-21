# Analytics (optional, off by default)

The site supports [GoatCounter](https://www.goatcounter.com): free for personal sites, open source, no cookies, no
fingerprinting and no personal data. **It is disabled until you opt in.** While disabled, no analytics script is loaded
and no requests are made.

## Turn it on

1. Create a free account at <https://www.goatcounter.com/signup> and choose a site code, e.g. `muzair`
   (your dashboard becomes `https://muzair.goatcounter.com`).
2. Build with the code set:

   ```bash
   REACT_APP_GOATCOUNTER_CODE=muzair npm run build
   ```

3. Deploy as usual. A one-line disclosure appears in the footer automatically whenever analytics is on.

## What is counted

| What | How it appears in GoatCounter |
|---|---|
| Visits to the homepage and each case study | Page views, e.g. `/portfolio/work/personai/` |
| Where visitors came from | Referrer, plus any `utm_source` / `ref` tag in the link |
| Case-study opens | Event `case-open-<slug>` |
| Résumé downloads and views | Events `resume-download-ai`, `resume-view-ai` |
| Contact clicks | `contact-role`, `contact-project`, `contact-email`, `contact-copy-email` |
| LinkedIn / GitHub clicks | `social-linkedin`, `social-github` |
| Articles, credential, project links | `article-open`, `article-all`, `credential-verify`, `project-link`, `case-link-<slug>` |

Events come from `data-track` attributes on links and buttons (`src/lib/analytics.js` listens for clicks on them).

## Tag your outreach links (UTM)

Add `utm_source` to links you send so you can see which channel brought each visit. GoatCounter shows the value as
the referrer.

| Where you share it | Link |
|---|---|
| LinkedIn profile | `https://muhammad-uzair029.github.io/portfolio/?utm_source=linkedin-profile` |
| LinkedIn message to a recruiter | `https://muhammad-uzair029.github.io/portfolio/?utm_source=linkedin-outreach` |
| Email signature | `https://muhammad-uzair029.github.io/portfolio/?utm_source=email-signature` |
| Job application | `https://muhammad-uzair029.github.io/portfolio/?utm_source=application-<company>` |
| A specific case study | `https://muhammad-uzair029.github.io/portfolio/work/engagemo/?utm_source=linkedin-outreach` |

The `?utm_source=…` part doesn't affect the page; it's only read by analytics.
