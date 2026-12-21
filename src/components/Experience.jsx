import React from "react";
import { Section, ExternalLink, Disclosure } from "./ui";
import { experience } from "../data/experience";

const ProjectList = ({ projects }) => (
  <ul className="mt-4 divide-y divide-line rounded-lg ring-1 ring-line">
    {projects.map((p) => (
      <li key={p.name} className="grid gap-1 px-4 py-3 sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-4">
        <div>
          <p className="text-sm font-medium text-ink">{p.name}</p>
          {p.role && <p className="text-xs text-body">{p.role}</p>}
          <p className="font-mono text-xs text-subtle">{p.period}</p>
        </div>
        <p className="text-sm leading-relaxed">{p.note}</p>
      </li>
    ))}
  </ul>
);

const Role = ({ role, prominent }) => (
  <div className={prominent ? "" : "mt-6 border-t border-line pt-6"}>
    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
      <h4 className={`font-semibold text-ink ${prominent ? "text-lg" : "text-base"}`}>{role.title}</h4>
      {role.period && <p className="font-mono text-xs text-subtle">{role.period}</p>}
    </div>
    <p className="mt-2 max-w-prose leading-relaxed">{role.summary}</p>
    {role.achievements && (
      <ul className="mt-3 max-w-prose space-y-2">
        {role.achievements.map((item) => (
          <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-ink">
            <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            {item}
          </li>
        ))}
      </ul>
    )}
    {role.projects && <ProjectList projects={role.projects} />}
    {role.more && (
      <div className="mt-2">
        <Disclosure label="Show more achievements" openLabel="Show fewer">
          <ul className="max-w-prose list-disc space-y-1.5 pl-5 text-sm leading-relaxed marker:text-line">
            {role.more.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Disclosure>
      </div>
    )}
  </div>
);

const Experience = () => (
  <Section
    id="experience"
    title="Experience"
    intro="Six years from full stack and mobile engineering to leading architecture and delivery for a team of six."
    tone="surface"
  >
    <ol className="space-y-5">
      {experience.map((job) => (
        <li
          key={job.employer}
          className={`reveal grid gap-4 rounded-xl p-5 sm:p-7 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-10 ${
            job.current ? "bg-canvas ring-2 ring-accent/30" : "ring-1 ring-line"
          }`}
        >
          <div>
            <h3 className="text-lg font-semibold">
              {job.url ? (
                <ExternalLink href={job.url} className="link">
                  {job.employer}
                </ExternalLink>
              ) : (
                job.employer
              )}
            </h3>
            <p className="mt-1 font-mono text-xs text-subtle">{job.period}</p>
            {job.location && <p className="mt-1 text-xs text-subtle">{job.location}</p>}
            {job.current && (
              <p className="mt-3 inline-flex rounded-md bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent-strong">
                Current employer
              </p>
            )}
          </div>
          <div>
            {job.roles.map((role, i) => (
              <Role key={role.title} role={role} prominent={i === 0} />
            ))}
          </div>
        </li>
      ))}
    </ol>
  </Section>
);

export default Experience;
