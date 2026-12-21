import React from "react";
import { Section, ExternalLink, ResumeButtons } from "./ui";
import { experience } from "../data/experience";

const Experience = () => (
  <Section
    id="experience"
    eyebrow="Experience"
    title="From engineer to technical lead"
    intro="Six years across AI products, SaaS platforms and client delivery, now leading architecture and a team of six."
    className="border-t border-line bg-white"
  >
    <ol className="divide-y divide-line border-y border-line">
      {experience.map((job) => (
        <li key={`${job.org}-${job.period}`} className="reveal grid gap-3 py-8 md:grid-cols-[13rem_1fr] md:gap-10">
          <div className="text-sm text-subtle">
            <p className="font-mono">{job.period}</p>
            {job.location && <p className="mt-1">{job.location}</p>}
          </div>
          <div>
            <h3 className="text-lg font-semibold">
              {job.role}
              <span className="font-normal text-muted"> · </span>
              {job.orgUrl ? (
                <ExternalLink href={job.orgUrl} className="link font-semibold" showIcon={false}>
                  {job.org}
                </ExternalLink>
              ) : (
                job.org
              )}
            </h3>
            <p className="mt-2 max-w-prose text-[15px] leading-relaxed text-muted">{job.summary}</p>
            {job.highlights && (
              <ul className="mt-4 max-w-prose space-y-2">
                {job.highlights.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-ink">
                    <span aria-hidden="true" className="mt-[0.6rem] h-1 w-3 shrink-0 bg-line" />
                    {item}
                  </li>
                ))}
              </ul>
            )}
            {job.delivered && <p className="mt-4 max-w-prose text-sm text-subtle">{job.delivered}</p>}
          </div>
        </li>
      ))}
    </ol>

    <div className="reveal mt-10">
      <ResumeButtons />
    </div>
  </Section>
);

export default Experience;
