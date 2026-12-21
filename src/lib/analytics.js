// Optional, privacy-friendly analytics via GoatCounter (free for personal
// sites, no cookies, no fingerprinting). Disabled unless the site is built
// with REACT_APP_GOATCOUNTER_CODE set; while disabled nothing is loaded and
// no requests are made. See docs/ANALYTICS.md.
const code = process.env.REACT_APP_GOATCOUNTER_CODE;

export const analyticsEnabled = Boolean(code);

let initialised = false;

// Loads GoatCounter (which records the page view, referrer and any
// utm_source/ref campaign tag) and starts tracking clicks on elements marked
// with data-track="<event-name>".
export const initAnalytics = () => {
  if (!analyticsEnabled || initialised || typeof document === "undefined") return;
  initialised = true;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://gc.zgo.at/count.js";
  script.dataset.goatcounter = `https://${code}.goatcounter.com/count`;
  document.head.appendChild(script);

  document.addEventListener("click", (e) => {
    const el = e.target.closest?.("[data-track]");
    if (!el) return;
    window.goatcounter?.count?.({
      path: el.dataset.track,
      title: el.dataset.trackLabel || el.textContent.trim().slice(0, 80),
      event: true,
    });
  });
};
