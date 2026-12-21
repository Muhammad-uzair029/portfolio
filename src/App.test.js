import { render, screen, within } from "@testing-library/react";
import App from "./App";
import { resumes } from "./data/profile";
import { caseStudies, featuredStudies } from "./data/caseStudies";

beforeAll(() => {
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

afterEach(() => window.history.pushState({}, "", "/"));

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
  expect(ids).toEqual(["top", "impact", "expertise", "work", "experience", "services", "more-work", "credentials", "writing", "contact"]);
});

test("featured cards are compact links to their own pages, with nothing expandable", () => {
  render(<App />);
  const work = screen.getByRole("region", { name: "Featured case studies" });
  expect(within(work).getAllByRole("article")).toHaveLength(featuredStudies.length);
  expect(work.querySelector("details")).toBeNull();
  featuredStudies.forEach((s) =>
    expect(within(work).getByRole("link", { name: `Read the ${s.name} case study` })).toHaveAttribute(
      "href",
      `/work/${s.slug}/`
    )
  );
});

test("every homepage anchor points at an existing section", () => {
  const { container } = render(<App />);
  const ids = [...container.querySelectorAll('a[href^="/#"]')].map((a) => a.getAttribute("href").slice(2));
  expect(ids.length).toBeGreaterThan(5);
  ids.forEach((id) => expect(container.querySelector(`#${id}`)).not.toBeNull());
});

test.each(caseStudies.map((s) => [s.slug, s.name]))("case-study page /work/%s/ renders %s", (slug, name) => {
  window.history.pushState({}, "", `/work/${slug}/`);
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(name);
  ["Problem", "My role", "Approach", "Outcome"].forEach((term) => expect(screen.getByText(term)).toBeInTheDocument());
  expect(screen.getByRole("navigation", { name: "Breadcrumb" })).toBeInTheDocument();
});

test("unknown URLs render the not-found page", () => {
  window.history.pushState({}, "", "/no-such-page/");
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("This page doesn't exist");
});

test("copy-email control announces its result to assistive tech", () => {
  render(<App />);
  expect(screen.getAllByRole("button", { name: /copy email/i }).length).toBeGreaterThan(0);
  expect(screen.getAllByRole("status").length).toBeGreaterThan(0);
});
