import React, { useEffect } from "react";
import { FiArrowRight } from "react-icons/fi";
import { ResumeOptions } from "./ui";
import { profile } from "../data/profile";
import { homeHref } from "../lib/routes";

// Served as 404.html on GitHub Pages for any unknown URL under /portfolio/.
const NotFound = () => {
  useEffect(() => {
    document.title = `Page not found | ${profile.name}`;
  }, []);

  return (
    <section aria-labelledby="not-found-title" className="container-page max-w-prose py-20 sm:py-28">
      <p className="text-sm font-semibold uppercase tracking-wider text-accent">404</p>
      <h1 id="not-found-title" className="mt-2 text-3xl font-semibold sm:text-4xl">
        This page doesn't exist
      </h1>
      <p className="mt-3 text-lg">The link may be out of date. Here's where to go instead.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={homeHref("work")} className="btn-primary">
          See case studies
          <FiArrowRight aria-hidden="true" />
        </a>
        <a href={homeHref()} className="btn-secondary">
          Go to homepage
        </a>
      </div>
      <div className="mt-8">
        <ResumeOptions />
      </div>
    </section>
  );
};

export default NotFound;
