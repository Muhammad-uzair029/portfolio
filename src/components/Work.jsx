import React from "react";
import { Section, ExternalLink, stagger } from "./ui";
import { projects, moreWork } from "../data/projects";

const Detail = ({ label, children }) => (
  <div>
    <dt className="text-xs font-medium uppercase tracking-wider text-subtle">{label}</dt>
    <dd className="mt-1.5 text-[15px] leading-relaxed text-muted">{children}</dd>
  </div>
);

// The outer div owns the scroll reveal; the article owns the hover lift, so
// the two transforms don't override each other.
const ProjectCard = ({ project, index }) => (
  <div className="reveal h-full" style={stagger(index)}>
    <article className="card flex h-full flex-col p-6 transition duration-200 hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-[0_8px_24px_-12px_rgba(28,25,23,0.18)] sm:p-8">
      <header className="mb-6">
        <p className="text-sm text-subtle">{project.kind}</p>
        <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-xl font-semibold sm:text-2xl">{project.name}</h3>
          {(project.link || project.links) && (
            <span className="flex gap-4">
              {(project.links ?? [{ label: "Visit site", href: project.link }]).map((l) => (
                <ExternalLink key={l.href} href={l.href} className="link text-sm">
                  {l.label}
                </ExternalLink>
              ))}
            </span>
          )}
        </div>
        <p className="mt-1 text-sm font-medium text-accent">{project.role}</p>
      </header>

      <dl className="space-y-4">
        <Detail label="Problem">{project.problem}</Detail>
        <Detail label="What I built">{project.solution}</Detail>
        <Detail label="Architecture">{project.architecture}</Detail>
      </dl>

      {project.impact.length > 0 && (
        <ul className="mt-6 space-y-2 border-t border-line pt-5">
          {project.impact.map((item) => (
            <li key={item} className="flex gap-3 text-[15px] font-medium text-ink">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {item}
            </li>
          ))}
        </ul>
      )}

      <ul className="mt-auto flex flex-wrap gap-1.5 pt-6" aria-label="Technologies">
        {project.stack.map((tech) => (
          <li key={tech} className="tag">
            {tech}
          </li>
        ))}
      </ul>
    </article>
  </div>
);

const Work = () => {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <Section
      id="work"
      eyebrow="Selected work"
      title="AI products and platforms in production"
      intro="Client and product work, from the problem to what shipped and how it's built."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {featured.map((project, i) => (
          <ProjectCard key={project.name} project={project} index={i} />
        ))}
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {rest.map((project, i) => (
          <ProjectCard key={project.name} project={project} index={i} />
        ))}
      </div>

      <div className="reveal mt-14">
        <h3 className="text-sm font-medium uppercase tracking-wider text-subtle">More work</h3>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {moreWork.map((item) => (
            <li key={item.name} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6">
              <span className="font-medium text-ink sm:w-72 sm:shrink-0">
                {item.link ? <ExternalLink href={item.link}>{item.name}</ExternalLink> : item.name}
              </span>
              <span className="text-[15px] text-muted">{item.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
};

export default Work;
