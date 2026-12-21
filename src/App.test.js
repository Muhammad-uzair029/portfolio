import { render, screen } from "@testing-library/react";
import App from "./App";

beforeAll(() => {
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

test("hero states role and headline", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "I build production-ready AI systems and lead engineering teams that deliver."
  );
  expect(screen.getAllByText("Senior AI Engineer & Technical Lead").length).toBeGreaterThan(0);
});

test("both résumés are downloadable from the base path, AI first", () => {
  render(<App />);
  const hrefs = screen
    .getAllByRole("link", { name: /résumé/i })
    .map((a) => a.getAttribute("href"));
  expect(hrefs).toContain("/resume/Muhammad-Uzair-Senior-AI-Engineer-Resume.pdf");
  expect(hrefs).toContain("/resume/Muhammad-Uzair-Technical-Lead-Resume.pdf");
  expect(hrefs.some((h) => h.includes("docs.google.com"))).toBe(false);
});

test("every in-page link points at an existing section", () => {
  const { container } = render(<App />);
  const anchors = [...container.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute("href").slice(1));
  anchors.forEach((id) => expect(container.querySelector(`#${id}`)).not.toBeNull());
});
