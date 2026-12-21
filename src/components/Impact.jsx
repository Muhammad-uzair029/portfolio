import React from "react";
import { ExternalLink } from "./ui";
import { impact } from "../data/profile";
import { studyHref } from "../lib/routes";

// Verified outcomes, each labelled with whose achievement it is.
const Impact = () => (
  <section id="impact" aria-labelledby="impact-title" className="border-y border-line bg-surface py-10 sm:py-12">
    <div className="container-page">
      <h2 id="impact-title" className="text-sm font-semibold uppercase tracking-wider text-subtle">
        Impact at a glance
      </h2>
      <ul className="mt-6 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {impact.map((item) => (
          <li key={item.label} className="border-l-2 border-accent/40 pl-4">
            <p className="text-3xl font-semibold tracking-tight text-ink">{item.value}</p>
            <p className="mt-1 text-base leading-snug">
              {item.href ? (
                <ExternalLink href={item.href} data-track="credential-verify">
                  {item.label}
                </ExternalLink>
              ) : item.study ? (
                <a href={studyHref(item.study)} className="link" data-track={`case-open-${item.study}`}>
                  {item.label}
                </a>
              ) : (
                item.label
              )}
            </p>
            <p className="mt-1.5 text-xs font-medium uppercase tracking-wider text-subtle">{item.scope}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Impact;
