// Post-build step: renders every route of the React app in jsdom and writes
// static HTML for each, so crawlers that don't run JavaScript (ChatGPT,
// Perplexity, Claude, etc.) see the full text, and case-study URLs like
// /portfolio/work/personai/ exist as real files on GitHub Pages. Each page
// gets its own title, description, canonical URL, social tags and JSON-LD.
// Also writes sitemap.xml and a noindex 404.html for unknown URLs. The client keeps using createRoot, which replaces
// this markup on load.
const fs = require("fs");
const path = require("path");
const { JSDOM, VirtualConsole } = require("jsdom");

const BUILD_DIR = path.join(__dirname, "..", "build");
const INDEX = path.join(BUILD_DIR, "index.html");
const PUBLIC_PATH = "/portfolio/";
const ORIGIN = "https://muhammad-uzair029.github.io";
const SITE = `${ORIGIN}${PUBLIC_PATH}`;
const PERSON_ID = `${SITE}#person`;

const template = fs.readFileSync(INDEX, "utf8");
const scriptMatch = template.match(/<script defer="defer" src="([^"]+\.js)"><\/script>/);
if (!scriptMatch) throw new Error("prerender: main bundle <script> not found in build/index.html");
const bundle = fs.readFileSync(path.join(BUILD_DIR, scriptMatch[1].replace(PUBLIC_PATH, "")), "utf8");

const studySource = fs.readFileSync(path.join(__dirname, "..", "src", "data", "caseStudies.js"), "utf8");
const studySlugs = [...studySource.matchAll(/^ {4}slug: "([a-z0-9-]+)",$/gm)].map((m) => m[1]);
if (studySlugs.length === 0) throw new Error("prerender: no case-study slugs found");

const routes = [{ path: "", slug: null }, ...studySlugs.map((slug) => ({ path: `work/${slug}/`, slug }))];

class NoopObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

// Browser APIs jsdom lacks; observers never fire, so reveal animations stay
// in their initial state until the real app takes over.
const render = (url) =>
  new Promise((resolve) => {
    const virtualConsole = new VirtualConsole();
    virtualConsole.on("jsdomError", (e) => console.warn("prerender:", e.message));
    const { window } = new JSDOM(template, { url, runScripts: "outside-only", pretendToBeVisual: true, virtualConsole });
    window.IntersectionObserver = NoopObserver;
    window.ResizeObserver = NoopObserver;
    window.scrollTo = () => {};
    window.matchMedia = () => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} });
    window.eval(bundle);
    setTimeout(() => {
      const doc = window.document;
      const result = {
        markup: doc.getElementById("root").innerHTML,
        title: doc.title,
        name: doc.querySelector("#study-title")?.textContent.trim(),
        outcome: [...doc.querySelectorAll("dt")].find((dt) => dt.textContent === "Outcome")?.nextElementSibling?.textContent.trim(),
      };
      window.close();
      resolve(result);
    }, 1500);
  });

const escapeAttr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Swap the homepage head values for a case study's own.
const studyHead = (html, { url, title, description, name }) => {
  const set = (pattern, value) => {
    if (!pattern.test(html)) throw new Error(`prerender: head tag not found: ${pattern}`);
    html = html.replace(pattern, value);
  };
  const t = escapeAttr(title);
  const d = escapeAttr(description);
  set(/<title>[^<]*<\/title>/, `<title>${t}</title>`);
  set(/(<meta name="description" content=")[^"]*"/, `$1${d}"`);
  set(/(<link rel="canonical" href=")[^"]*"/, `$1${url}"`);
  set(/(<meta property="og:type" content=")[^"]*"/, `$1article"`);
  set(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`);
  set(/(<meta property="og:title" content=")[^"]*"/, `$1${t}"`);
  set(/(<meta property="og:description" content=")[^"]*"/, `$1${d}"`);
  set(/(<meta name="twitter:title" content=")[^"]*"/, `$1${t}"`);
  set(/(<meta name="twitter:description" content=")[^"]*"/, `$1${d}"`);
  const ld = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#case-study`,
    name: `${name} case study`,
    headline: name,
    description,
    url,
    author: { "@id": PERSON_ID },
    isPartOf: { "@id": `${SITE}#website` },
  };
  // The homepage graph's ProfilePage node describes the homepage only.
  html = html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/, (match, json) => {
    const data = JSON.parse(json);
    data["@graph"] = data["@graph"].filter((node) => node["@type"] !== "ProfilePage");
    return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
  });
  return html.replace("</head>", `<script type="application/ld+json">${JSON.stringify(ld)}</script></head>`);
};

(async () => {
  const urls = [];
  for (const route of routes) {
    const url = `${SITE}${route.path}`;
    const page = await render(url);
    if (page.markup.length < 1000) throw new Error(`prerender: markup for ${url} is suspiciously small`);

    let html = template.replace('<div id="root"></div>', `<div id="root">${page.markup}</div>`);
    if (route.slug) {
      if (!page.name || !page.outcome) throw new Error(`prerender: case study "${route.slug}" did not render`);
      html = studyHead(html, { url, title: page.title, description: page.outcome, name: page.name });
    }

    const dir = path.join(BUILD_DIR, route.path);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), html);
    urls.push(url);
    console.log(`prerender: /${route.path} (${page.markup.length} chars)`);
  }

  const notFound = await render(`${SITE}this-page-does-not-exist/`);
  if (!notFound.markup.includes("not-found-title")) throw new Error("prerender: 404 page did not render");
  let notFoundHtml = template.replace('<div id="root"></div>', `<div id="root">${notFound.markup}</div>`);
  notFoundHtml = notFoundHtml
    .replace(/<title>[^<]*<\/title>/, `<title>${notFound.title}</title>`)
    .replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex" />');
  fs.writeFileSync(path.join(BUILD_DIR, "404.html"), notFoundHtml);
  console.log("prerender: 404.html");

  const today = new Date().toISOString().slice(0, 10);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>\n    <loc>${u}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`).join("\n")}
</urlset>
`;
  fs.writeFileSync(path.join(BUILD_DIR, "sitemap.xml"), sitemap);
  console.log(`prerender: sitemap.xml with ${urls.length} URLs`);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
