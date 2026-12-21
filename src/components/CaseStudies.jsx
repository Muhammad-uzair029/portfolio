import React, { useEffect } from "react";
import { Section, ExternalLink, Disclosure } from "./ui";
import { caseStudies } from "../data/caseStudies";

const DetailBlock = ({ title, children }) => (
  <div>
    <h4 className="text-xs font-semibold uppercase tracking-wider text-subtle">{title}</h4>
    <div className="mt-1.5 text-sm leading-relaxed">{children}</div>
  </div>
);

const Bullets = ({ items }) => (
  <ul className="list-disc space-y-1 pl-5 marker:text-line">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const CaseStudyCard = ({ study, className = "" }) => {
  const { details } = study;
  // The wrapper owns the scroll reveal; the article owns the hover lift, so
  // the two transforms don't override each other.
  return (
    <div className={`reveal h-full ${className}`}>
      <article
        id={`case-${study.slug}`}
        aria-labelledby={`case-${study.slug}-title`}
        className="card flex h-full flex-col p-6 transition duration-200 hover:-translate-y-0.5 hover:shadow-lift sm:p-7"
      >
        <p className="text-xs font-medium text-subtle">{study.category}</p>
        <h3 id={`case-${study.slug}-title`} className="mt-1 text-xl font-semibold">
          {study.name}
        </h3>
        <p className="mt-1 text-sm font-medium text-accent">
          {study.role} <span className="font-normal text-subtle">· {study.period}</span>
        </p>

        <p className="mt-4 text-[15px] leading-relaxed">{study.problem}</p>
        <p className="mt-3 rounded-lg bg-accent-soft px-4 py-3 text-[15px] font-medium leading-relaxed text-ink">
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

        <div className="mt-auto pt-5">
          {study.links && (
            <ul className="flex flex-wrap gap-x-4 gap-y-1 pb-3 text-sm">
              {study.links.map((link) => (
                <li key={link.href}>
                  <ExternalLink href={link.href} aria-label={`${study.name}: ${link.label} (opens in a new tab)`}>
                    {link.label}
                  </ExternalLink>
                </li>
              ))}
            </ul>
          )}
          <div className="border-t border-line pt-1">
            <Disclosure label="Read case study" openLabel="Hide case study" id={`case-${study.slug}-details`}>
              <div className="space-y-4 pb-2">
                <DetailBlock title="Business context">{details.context}</DetailBlock>
                {details.challenges && (
                  <DetailBlock title="Engineering challenges">
                    <Bullets items={details.challenges} />
                  </DetailBlock>
                )}
                <DetailBlock title="My responsibilities">{details.responsibilities}</DetailBlock>
                {details.architecture && (
                  <DetailBlock title="Architecture & implementation">
                    <Bullets items={details.architecture} />
                  </DetailBlock>
                )}
                <DetailBlock title="Outcomes">
                  <Bullets items={details.outcomes} />
                </DetailBlock>
                {details.stack && <DetailBlock title="Technologies">{details.stack.join(", ")}</DetailBlock>}
              </div>
            </Disclosure>
          </div>
        </div>
      </article>
    </div>
  );
};

const CaseStudies = () => {
  // Deep links like #case-personai open that case study.
  useEffect(() => {
    const openFromHash = () => {
      const target = document.getElementById(`${window.location.hash.slice(1)}-details`);
      if (target) target.open = true;
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  return (
    <Section
      id="work"
      title="Featured case studies"
      intro="AI products and platforms I've architected, built or led, from the business problem to what shipped."
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {caseStudies.map((study, i) => (
          <CaseStudyCard
            key={study.slug}
            study={study}
            className={`${study.wide ? "xl:col-span-2" : ""} ${
              i === caseStudies.length - 1 && caseStudies.length % 2 === 1 ? "md:col-span-2 xl:col-span-1" : ""
            }`}
          />
        ))}
      </div>
    </Section>
  );
};

export default CaseStudies;
