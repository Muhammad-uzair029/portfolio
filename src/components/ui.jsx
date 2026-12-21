import React from "react";
import { FiArrowUpRight, FiDownload } from "react-icons/fi";
import useReveal from "../hooks/useReveal";
import { resumes } from "../data/profile";

// Delay for grid items so a row fades in left to right rather than all at
// once. Wraps every 4 items so late rows don't wait.
export const stagger = (index) => ({ transitionDelay: `${(index % 4) * 70}ms` });

export const Section = ({ id, eyebrow, title, intro, children, className = "" }) => {
  const ref = useReveal();
  return (
    <section id={id} ref={ref} aria-labelledby={`${id}-title`} className={`py-20 sm:py-28 ${className}`}>
      <div className="container-page">
        <header className="reveal mb-12 max-w-prose sm:mb-16">
          <p className="eyebrow mb-3">{eyebrow}</p>
          <h2 id={`${id}-title`} className="text-3xl font-semibold sm:text-4xl">
            {title}
          </h2>
          {intro && <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
};

export const ExternalLink = ({ href, children, className = "link", showIcon = true, ...rest }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...rest}>
    {children}
    {showIcon && <FiArrowUpRight aria-hidden="true" className="ml-0.5 inline h-3.5 w-3.5 align-[-2px]" />}
    <span className="sr-only"> (opens in a new tab)</span>
  </a>
);

// AI Engineer résumé is the primary action; Technical Lead is secondary.
export const ResumeButtons = ({ tone = "light" }) => {
  const dark = tone === "dark";
  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={resumes.ai.href}
        download
        className={dark ? "btn bg-white text-ink hover:bg-accent-soft" : "btn-primary"}
      >
        <FiDownload aria-hidden="true" />
        Download {resumes.ai.label}
      </a>
      <a
        href={resumes.lead.href}
        download
        className={`btn-ghost underline underline-offset-4 ${
          dark ? "!text-stone-300 decoration-white/30 hover:!text-white" : "decoration-line"
        }`}
      >
        <FiDownload aria-hidden="true" />
        {resumes.lead.label}
      </a>
    </div>
  );
};
