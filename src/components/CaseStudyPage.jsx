import React, { useEffect } from "react";
import { FiArrowLeft, FiArrowRight, FiMail } from "react-icons/fi";
import { ExternalLink, ResumeOptions } from "./ui";
import ArchitectureFigure from "./ArchitectureFigure";
import { caseStudies, findStudy } from "../data/caseStudies";
import { emails, profile } from "../data/profile";
import { homeHref, studyHref } from "../lib/routes";
import skillfacet600webp from "../assets/skillfacet-w600.webp";
import skillfacet1200webp from "../assets/skillfacet-w1200.webp";
import skillfacet600jpg from "../assets/skillfacet-w600.jpg";
import skillfacet1200jpg from "../assets/skillfacet-w1200.jpg";

const images = {
  skillfacet: { webp: [skillfacet600webp, skillfacet1200webp], jpg: [skillfacet600jpg, skillfacet1200jpg] },
};

export const studyTitle = (study) => `${study.name} case study | ${profile.name}`;

const Block = ({ title, children }) => (
  <section className="border-t border-line pt-6">
    <h2 className="text-xl font-semibold">{title}</h2>
    <div className="mt-3 text-base leading-relaxed sm:text-[17px]">{children}</div>
  </section>
);

const Bullets = ({ items }) => (
  <ul className="list-disc space-y-2 pl-5 marker:text-accent/50">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const Evidence = ({ study }) => {
  if (study.image) {
    const src = images[study.image.key];
    return (
      <figure className="overflow-hidden rounded-xl border border-line bg-surface">
        <picture>
          <source type="image/webp" srcSet={`${src.webp[0]} 600w, ${src.webp[1]} 1200w`} sizes="(min-width: 1024px) 800px, 100vw" />
          <img
            src={src.jpg[1]}
            srcSet={`${src.jpg[0]} 600w, ${src.jpg[1]} 1200w`}
            sizes="(min-width: 1024px) 800px, 100vw"
            alt={study.image.alt}
            width="1200"
            height="630"
            loading="lazy"
            decoding="async"
            className="h-auto w-full"
          />
        </picture>
        <figcaption className="border-t border-line px-5 py-3 text-sm text-subtle">{study.image.caption}</figcaption>
      </figure>
    );
  }
  if (study.diagram) {
    return <ArchitectureFigure stages={study.diagram} note={study.diagramNote} name={study.name} />;
  }
  return null;
};

const CaseStudyPage = ({ slug }) => {
  const study = findStudy(slug);
  const index = caseStudies.findIndex((s) => s.slug === slug);
  const prev = caseStudies[(index - 1 + caseStudies.length) % caseStudies.length];
  const next = caseStudies[(index + 1) % caseStudies.length];

  useEffect(() => {
    if (study) document.title = studyTitle(study);
  }, [study]);

  if (!study) {
    return (
      <section className="container-page py-24">
        <h1 className="text-3xl font-semibold">Case study not found</h1>
        <p className="mt-3">
          <a href={homeHref("work")} className="link">
            See all case studies
          </a>
        </p>
      </section>
    );
  }

  const { details } = study;

  return (
    <article aria-labelledby="study-title">
      <header className="border-b border-line pt-8 pb-10 sm:pt-10">
        <div className="container-page">
          <nav aria-label="Breadcrumb" className="text-sm">
            <ol className="flex flex-wrap items-center gap-1.5 text-subtle">
              <li>
                <a href={homeHref()} className="hover:text-ink">
                  Home
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <a href={homeHref("work")} className="hover:text-ink">
                  Case studies
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">
                {study.name}
              </li>
            </ol>
          </nav>

          <p className="mt-6 text-sm font-medium text-subtle">{study.category}</p>
          <h1 id="study-title" className="mt-1 text-4xl font-semibold tracking-tight sm:text-5xl">
            {study.name}
          </h1>
          <p className="mt-2 text-lg font-medium text-accent">
            {study.role} <span className="font-normal text-subtle">· {study.period}</span>
          </p>
          {study.links && (
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-base">
              {study.links.map((link) => (
                <li key={link.href}>
                  <ExternalLink href={link.href} data-track={`case-link-${study.slug}`}>
                    {link.label}
                  </ExternalLink>
                </li>
              ))}
            </ul>
          )}

          <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Problem", study.problem],
              ["My role", details.responsibilities],
              ["Approach", study.approach],
              ["Outcome", study.outcome],
            ].map(([term, text]) => (
              <div key={term} className={`rounded-xl p-5 ${term === "Outcome" ? "bg-accent-soft ring-1 ring-accent/20" : "bg-surface ring-1 ring-line"}`}>
                <dt className="text-xs font-semibold uppercase tracking-wider text-accent">{term}</dt>
                <dd className={`mt-2 text-base leading-relaxed ${term === "Outcome" ? "font-medium text-ink" : ""}`}>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="container-page grid gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-14">
        <div className="min-w-0 space-y-8">
          <Evidence study={study} />
          <Block title="Business context">{details.context}</Block>
          {details.challenges && (
            <Block title="Engineering challenges">
              <Bullets items={details.challenges} />
            </Block>
          )}
          {details.architecture && (
            <Block title="Architecture and implementation">
              <Bullets items={details.architecture} />
            </Block>
          )}
          <Block title="Outcomes">
            <Bullets items={details.outcomes} />
          </Block>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          {(details.stack || study.tech).length > 0 && (
            <section aria-labelledby="study-tech" className="rounded-xl bg-surface p-5 ring-1 ring-line">
              <h2 id="study-tech" className="text-sm font-semibold uppercase tracking-wider text-subtle">
                Technologies
              </h2>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {(details.stack || study.tech).map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section aria-labelledby="study-cta" className="rounded-xl bg-ink p-5 text-slate-300">
            <h2 id="study-cta" className="text-base font-semibold text-white">
              Work with me
            </h2>
            <p className="mt-2 text-sm leading-relaxed">Hiring, or building something similar?</p>
            <div className="mt-4">
              <ResumeOptions tone="dark" stacked />
            </div>
            <a href={emails.project} data-track="contact-project" className="btn mt-3 w-full bg-white text-ink hover:bg-accent-soft">
              <FiMail aria-hidden="true" />
              Discuss a project
            </a>
          </section>
        </aside>
      </div>

      <nav aria-label="More case studies" className="border-t border-line bg-surface">
        <div className="container-page grid gap-4 py-8 sm:grid-cols-2">
          <a href={studyHref(prev.slug)} className="group rounded-xl p-4 ring-1 ring-line hover:ring-ink">
            <span className="inline-flex items-center gap-1.5 text-sm text-subtle">
              <FiArrowLeft aria-hidden="true" /> Previous case study
            </span>
            <span className="mt-1 block font-semibold text-ink group-hover:text-accent-strong">{prev.name}</span>
          </a>
          <a href={studyHref(next.slug)} className="group rounded-xl p-4 text-right ring-1 ring-line hover:ring-ink">
            <span className="inline-flex items-center gap-1.5 text-sm text-subtle">
              Next case study <FiArrowRight aria-hidden="true" />
            </span>
            <span className="mt-1 block font-semibold text-ink group-hover:text-accent-strong">{next.name}</span>
          </a>
        </div>
      </nav>
    </article>
  );
};

export default CaseStudyPage;
