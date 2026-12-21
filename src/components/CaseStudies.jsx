import React from "react";
import { FiArrowRight } from "react-icons/fi";
import { Section } from "./ui";
import { featuredStudies } from "../data/caseStudies";
import { studyHref } from "../lib/routes";

// Compact, fixed-content cards. Details live on each study's own page, so
// nothing expands inside the grid and rows never stretch. The wrapper owns the
// scroll reveal and the article owns the hover lift, so the transforms don't
// override each other.
const CaseStudyCard = ({ study }) => (
  <div className="reveal">
    <article
      id={`case-${study.slug}`}
      aria-labelledby={`case-${study.slug}-title`}
      className="card group relative flex h-full flex-col p-6 transition duration-200 hover:-translate-y-0.5 hover:shadow-lift"
    >
      <p className="text-[13px] font-medium text-subtle">{study.category}</p>
      <h3 id={`case-${study.slug}-title`} className="mt-1 text-xl font-semibold">
        <a
          href={studyHref(study.slug)}
          data-track={`case-open-${study.slug}`}
          className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:ring-0 focus-visible:after:ring-2 focus-visible:after:ring-accent focus-visible:after:ring-offset-2"
        >
          {study.name}
        </a>
      </h3>
      <p className="mt-1 text-sm font-medium text-accent">{study.role}</p>

      <p className="mt-4 text-base leading-relaxed">{study.problem}</p>
      <p className="mt-3 rounded-lg bg-accent-soft px-4 py-3 text-base font-medium leading-relaxed text-ink">
        {study.outcome}
      </p>

      {study.tech.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Key technologies">
          {study.tech.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
      )}

      <p aria-hidden="true" className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-accent group-hover:text-accent-strong">
        Read case study
        <FiArrowRight className="transition-transform group-hover:translate-x-0.5" />
      </p>
    </article>
  </div>
);

const CaseStudies = () => (
  <Section
    id="work"
    title="Featured case studies"
    intro="AI products and platforms I've architected, built or led. Each one has its own page with the problem, my role, the architecture and the outcome."
  >
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {featuredStudies.map((study) => (
        <CaseStudyCard key={study.slug} study={study} />
      ))}
    </div>
  </Section>
);

export default CaseStudies;
