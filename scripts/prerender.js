// Post-build step: renders the React app once in jsdom and writes the
// resulting markup into build/index.html, so crawlers that don't run
// JavaScript (ChatGPT, Perplexity, Claude, etc.) still see the page text.
// The client keeps using createRoot, which replaces this markup on load.
const fs = require("fs");
const path = require("path");
const { JSDOM, VirtualConsole } = require("jsdom");

const BUILD_DIR = path.join(__dirname, "..", "build");
const INDEX = path.join(BUILD_DIR, "index.html");
const PUBLIC_PATH = "/portfolio/";

const html = fs.readFileSync(INDEX, "utf8");
const scriptMatch = html.match(/<script defer="defer" src="([^"]+\.js)"><\/script>/);
if (!scriptMatch) throw new Error("prerender: main bundle <script> not found in build/index.html");
const bundlePath = path.join(BUILD_DIR, scriptMatch[1].replace(PUBLIC_PATH, ""));

const virtualConsole = new VirtualConsole();
virtualConsole.on("jsdomError", (e) => console.warn("prerender:", e.message));

const dom = new JSDOM(html, {
  url: `https://muhammad-uzair029.github.io${PUBLIC_PATH}`,
  runScripts: "outside-only",
  pretendToBeVisual: true,
  virtualConsole,
});
const { window } = dom;

// Browser APIs jsdom lacks; observers never fire, so reveal animations stay
// in their initial state until the real app takes over.
class NoopObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
window.IntersectionObserver = NoopObserver;
window.ResizeObserver = NoopObserver;
window.scrollTo = () => {};
window.matchMedia = () => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} });

window.eval(fs.readFileSync(bundlePath, "utf8"));

setTimeout(() => {
  const rendered = window.document.getElementById("root").innerHTML;
  window.close();

  if (rendered.length < 1000) {
    throw new Error(`prerender: rendered markup is suspiciously small (${rendered.length} chars)`);
  }

  const out = html.replace('<div id="root"></div>', `<div id="root">${rendered}</div>`);
  fs.writeFileSync(INDEX, out);
  console.log(`prerender: wrote ${rendered.length} chars of markup into build/index.html`);
}, 1500);
