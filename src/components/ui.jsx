import React, { useEffect, useId, useRef, useState } from "react";
import { FiArrowUpRight, FiCheck, FiChevronDown, FiCopy, FiDownload, FiEye } from "react-icons/fi";
import useReveal from "../hooks/useReveal";
import { profile, resumes } from "../data/profile";

export const Section = ({ id, title, intro, children, className = "", tone = "canvas" }) => {
  const ref = useReveal();
  return (
    <section
      id={id}
      ref={ref}
      aria-labelledby={`${id}-title`}
      className={`py-14 sm:py-16 ${tone === "surface" ? "border-y border-line bg-surface" : ""} ${className}`}
    >
      <div className="container-page">
        <header className="reveal mb-8 max-w-prose">
          <h2 id={`${id}-title`} className="text-3xl font-semibold sm:text-4xl">
            {title}
          </h2>
          {intro && <p className="mt-3 text-lg leading-relaxed">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
};

export const ExternalLink = ({ href, children, className = "link", ...rest }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...rest}>
    {children}
    <FiArrowUpRight aria-hidden="true" className="ml-0.5 inline h-3.5 w-3.5 align-[-2px]" />
    <span className="sr-only"> (opens in a new tab)</span>
  </a>
);

// Native <details>, so it's keyboard and screen-reader accessible for free.
export const Disclosure = ({ label, openLabel, children, id, defaultOpen = false }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <details id={id} className="disclosure" open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>
        {open ? openLabel ?? label : label}
        <FiChevronDown aria-hidden="true" className="chevron h-4 w-4" />
      </summary>
      <div className="mt-3">{children}</div>
    </details>
  );
};

// One row per available résumé: what it's for, plus View and Download.
// `stacked` keeps text above the buttons for narrow containers like sidebars.
export const ResumeOptions = ({ tone = "light", stacked = false }) => {
  const dark = tone === "dark";
  return (
    <ul className="space-y-3">
      {resumes.map((resume) => (
        <li
          key={resume.id}
          className={`flex flex-col gap-3 rounded-lg p-4 ${stacked ? "" : "sm:flex-row sm:items-center sm:justify-between"} ${
            dark ? "bg-white/5 ring-1 ring-white/10" : "bg-canvas ring-1 ring-line"
          }`}
        >
          <div>
            <p className={`font-medium ${dark ? "text-white" : "text-ink"}`}>{resume.title}</p>
            <p className={`text-sm ${dark ? "text-slate-300" : "text-body"}`}>For {resume.fit}</p>
          </div>
          <div className={`${stacked ? "grid grid-cols-2" : "flex shrink-0"} gap-2`}>
            <a
              href={resume.href}
              download={resume.filename}
              data-track={`resume-download-${resume.id}`}
              className={dark ? "btn bg-white text-ink hover:bg-accent-soft" : "btn-primary"}
            >
              <FiDownload aria-hidden="true" />
              Download<span className="sr-only"> {resume.title} (PDF)</span>
            </a>
            <a
              href={resume.href}
              target="_blank"
              rel="noopener noreferrer"
              data-track={`resume-view-${resume.id}`}
              className={dark ? "btn border border-white/20 text-white hover:border-white" : "btn-secondary"}
            >
              <FiEye aria-hidden="true" />
              View<span className="sr-only"> {resume.title} (opens in a new tab)</span>
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
};

// Résumé disclosure menu for the navbar: Escape and outside clicks close it,
// focus returns to the trigger.
export const ResumeMenu = ({ className = "" }) => {
  const [open, setOpen] = useState(false);
  const wrapper = useRef(null);
  const trigger = useRef(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    const onPointer = (e) => !wrapper.current?.contains(e.target) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div ref={wrapper} className={`relative ${className}`}>
      <button
        ref={trigger}
        type="button"
        className="btn-primary !min-h-[40px] !px-4"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <FiDownload aria-hidden="true" />
        Résumé
        <FiChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="absolute right-0 top-full z-50 mt-2 w-[min(26rem,calc(100vw-2.5rem))] rounded-xl border border-line bg-surface p-3 shadow-lift"
      >
        <ResumeOptions />
      </div>
    </div>
  );
};

export const CopyEmail = ({ tone = "light" }) => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        data-track="contact-copy-email"
        className={`inline-flex min-h-[44px] items-center gap-2 text-sm font-medium ${
          tone === "dark" ? "text-slate-300 hover:text-white" : "text-body hover:text-ink"
        }`}
      >
        {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
        {copied ? "Copied" : "Copy email"}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? `Email address ${profile.email} copied to clipboard` : ""}
      </span>
    </>
  );
};
