// Every internal link is built from PUBLIC_URL so it works under the GitHub
// Pages base path (/portfolio) and on case-study pages, not just the homepage.
const base = process.env.PUBLIC_URL;

export const homeHref = (hash = "") => `${base}/${hash ? `#${hash}` : ""}`;

export const studyHref = (slug) => `${base}/work/${slug}/`;

// Returns { page: "home" }, { page: "study", slug } or { page: "notFound" }
// for the current URL.
// Case-study pages are real static files (written by scripts/prerender.js),
// so this only has to read the path; no client-side router is needed.
export const currentRoute = () => {
  const path = window.location.pathname.slice(base.length);
  const match = /^\/work\/([a-z0-9-]+)\/?$/.exec(path);
  if (match) return { page: "study", slug: match[1] };
  return ["", "/", "/index.html"].includes(path) ? { page: "home" } : { page: "notFound" };
};
