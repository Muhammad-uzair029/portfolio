import React from "react";
import { Section, ExternalLink } from "./ui";
import { moreProjects } from "../data/caseStudies";

const MoreProjects = () => (
  <Section id="more-work" title="Additional projects" intro="Other client, product and open-source work." tone="surface">
    <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
      {moreProjects.map((project) => (
        <li key={project.name} className="reveal border-t border-line pt-4">
          <h3 className="text-base font-semibold">
            {project.href ? <ExternalLink href={project.href}>{project.name}</ExternalLink> : project.name}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed">{project.note}</p>
          <p className="mt-2 text-xs text-subtle">{project.tech}</p>
        </li>
      ))}
    </ul>
  </Section>
);

export default MoreProjects;
