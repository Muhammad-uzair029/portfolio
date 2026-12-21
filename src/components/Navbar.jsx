import React, { useEffect, useState } from "react";
import { FiDownload, FiMenu, FiX } from "react-icons/fi";
import { profile, resumes } from "../data/profile";

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Expertise", href: "#expertise" },
  { label: "Writing", href: "#writing" },
  { label: "Contact", href: "#contact" },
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
        entries.forEach((entry) => entry.isIntersecting && setActive(`#${entry.target.id}`));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    const top = document.getElementById("top");
    const sections = [top, ...navLinks.map((link) => document.getElementById(link.href.slice(1)))];
    sections.forEach((el) => el && observer.observe(el));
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
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled || menuOpen ? "border-line bg-paper/90 backdrop-blur" : "border-transparent bg-paper/0"
      }`}
    >
      <nav aria-label="Primary" className="container-page flex h-16 items-center justify-between">
        <a href="#top" className="text-[15px] font-semibold tracking-tight text-ink" onClick={close}>
          {profile.name}
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={active === link.href ? "location" : undefined}
                className={`relative text-sm transition-colors hover:text-ink after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-left after:bg-accent after:transition-transform after:duration-300 ${
                  active === link.href ? "text-ink after:scale-x-100" : "text-muted after:scale-x-0"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={resumes.ai.href} download className="btn-primary hidden !min-h-[36px] !px-4 sm:inline-flex">
            <FiDownload aria-hidden="true" />
            Résumé
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div id="mobile-menu" hidden={!menuOpen} className="border-t border-line bg-paper md:hidden">
        <ul className="container-page py-3">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={close}
                aria-current={active === link.href ? "location" : undefined}
                className={`block py-3 text-base ${active === link.href ? "font-medium text-accent" : "text-ink"}`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="mt-2 flex flex-col gap-2 border-t border-line pt-4 pb-2">
            <a href={resumes.ai.href} download className="btn-primary" onClick={close}>
              <FiDownload aria-hidden="true" />
              Download {resumes.ai.label}
            </a>
            <a href={resumes.lead.href} download className="btn-secondary" onClick={close}>
              <FiDownload aria-hidden="true" />
              Download {resumes.lead.label}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
