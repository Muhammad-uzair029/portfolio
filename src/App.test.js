import { render, screen, within } from "@testing-library/react";
import App from "./App";
import { resumes } from "./data/profile";

beforeAll(() => {
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

test("hero leads with name, title and headline", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Muhammad Uzair");
  expect(screen.getAllByText("Senior AI Engineer & Technical Lead").length).toBeGreaterThan(0);
  expect(screen.getByText("Building production AI systems. Leading teams that deliver.")).toBeInTheDocument();
});

test("only distinct résumés are offered, from the base path, with no Google Docs links", () => {
  const { container } = render(<App />);
  const hrefs = [...container.querySelectorAll("a")].map((a) => a.getAttribute("href"));
  resumes.forEach((r) => expect(hrefs).toContain(r.href));
  expect(new Set(resumes.map((r) => r.href)).size).toBe(resumes.length);
  expect(hrefs.some((h) => h.includes("docs.google.com") || h.includes("drive.google.com"))).toBe(false);
});

test("sections follow the agreed order", () => {
  const { container } = render(<App />);
  const ids = [...container.querySelectorAll("main > section[id]")].map((s) => s.id);
  expect(ids).toEqual(["top", "expertise", "work", "experience", "services", "more-work", "credentials", "writing", "contact"]);
});

test("every featured case study has an expandable detail section", () => {
  render(<App />);
  const work = screen.getByRole("region", { name: "Featured case studies" });
  expect(within(work).getAllByRole("article")).toHaveLength(6);
  expect(within(work).getAllByText("Read case study")).toHaveLength(6);
});

test("every in-page link points at an existing element", () => {
  const { container } = render(<App />);
  const anchors = [...container.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute("href").slice(1));
  anchors.forEach((id) => expect(container.querySelector(`#${id}`)).not.toBeNull());
});

test("copy-email control announces its result to assistive tech", () => {
  render(<App />);
  expect(screen.getAllByRole("button", { name: /copy email/i }).length).toBeGreaterThan(0);
  expect(screen.getAllByRole("status").length).toBeGreaterThan(0);
});
