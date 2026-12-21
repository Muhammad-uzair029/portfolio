# SEO and Google Search Console

The site is built so search engines and AI crawlers can read it without running JavaScript:

- `npm run build` prerenders every page to static HTML (`scripts/prerender.js`): the homepage and one page per case
  study at `/portfolio/work/<slug>/`.
- Each page has its own `<title>`, meta description, canonical URL, Open Graph and Twitter tags, and JSON-LD
  (`Person` + `WebSite` + `ProfilePage` on the homepage, `CreativeWork` on case studies).
- `sitemap.xml` is regenerated on every build with every page URL.
- The social preview image is `public/og-image.jpg` (1200×630).

## Verify the site in Google Search Console (free)

GitHub Pages serves this site under `https://muhammad-uzair029.github.io/portfolio/`, so use a **URL-prefix** property
(a Domain property needs DNS access you don't have for github.io).

1. Go to <https://search.google.com/search-console> and sign in.
2. **Add property** → **URL prefix** → enter `https://muhammad-uzair029.github.io/portfolio/`.
3. Choose **HTML tag** verification and copy the `content` value from the tag Google shows, e.g.
   `<meta name="google-site-verification" content="abc123…" />`.
4. Add that exact tag to `public/index.html` inside `<head>`, next to the other `<meta>` tags.
5. Build and deploy (`npm run build`, copy `build/.` to the repo root on `gh-pages`, push).
6. Back in Search Console, click **Verify**.

## Submit the sitemap

1. In Search Console, open the property → **Sitemaps**.
2. Enter `sitemap.xml` (the full URL is `https://muhammad-uzair029.github.io/portfolio/sitemap.xml`) → **Submit**.
3. Use **URL inspection** on the homepage and one case study → **Request indexing** to speed things up.

`robots.txt` at `/portfolio/robots.txt` is informational only: crawlers read robots files from the host root
(`muhammad-uzair029.github.io/robots.txt`), which this repository doesn't control. Submitting the sitemap in Search
Console is what matters.

## Check social previews

- LinkedIn: <https://www.linkedin.com/post-inspector/> → paste the homepage or a case-study URL.
- Rich results / structured data: <https://search.google.com/test/rich-results>.
