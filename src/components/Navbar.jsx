import React, { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { profile } from "../data/profile";
import { ResumeMenu, ResumeOptions } from "./ui";
import { homeHref } from "../lib/routes";

const navLinks = [
  { label: "Impact", id: "impact" },
  { label: "Expertise", id: "expertise" },
  { label: "Work", id: "work" },
  { label: "Experience", id: "experience" },
  { label: "Services", id: "services" },
  { label: "Contact", id: "contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section crossing the middle of the viewport.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["top", ...navLinks.map((link) => link.id)]
      .map((id) => document.getElementById(id))
      .forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
        scrolled || menuOpen ? "border-line bg-surface/90 backdrop-blur" : "border-transparent bg-canvas"
      }`}
    >
      <nav aria-label="Primary" className="container-page flex h-16 items-center justify-between gap-6">
        <a href={homeHref("top")} onClick={close} className="flex flex-col leading-tight">
          <span className="text-[15px] font-semibold text-ink">{profile.name}</span>
          <span className="hidden text-xs text-subtle sm:block">{profile.title}</span>
        </a>

        <ul className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={homeHref(link.id)}
                aria-current={active === link.id ? "location" : undefined}
                className={`relative py-2 text-[15px] transition-colors hover:text-ink after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:bg-accent after:transition-transform after:duration-300 ${
                  active === link.id ? "text-ink after:scale-x-100" : "text-body after:scale-x-0"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ResumeMenu className="hidden sm:block" />
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div id="mobile-menu" hidden={!menuOpen} className="border-t border-line bg-surface lg:hidden">
        <div className="container-page max-h-[calc(100vh-4rem)] overflow-y-auto py-3">
          <ul>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={homeHref(link.id)}
                  onClick={close}
                  aria-current={active === link.id ? "location" : undefined}
                  className={`block py-3 text-base ${active === link.id ? "font-medium text-accent" : "text-ink"}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-2 border-t border-line pt-4 pb-2 sm:hidden">
            <ResumeOptions />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
