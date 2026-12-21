import React from "react";
import { FiArrowRight } from "react-icons/fi";
import { Section, stagger } from "./ui";
import { services } from "../data/services";
import { projectEmail } from "../data/profile";

const Services = () => (
  <Section
    id="services"
    eyebrow="Services"
    title="What I can build for your team"
    intro="For founders and engineering leaders who need AI features that hold up in production, not just in a demo."
  >
    <ul className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
      {services.map((service, i) => (
        <li key={service.title} className="reveal flex flex-col bg-white p-6 sm:p-7" style={stagger(i)}>
          <span className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-3 text-lg font-semibold">{service.title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">{service.value}</p>
          <p className="mt-auto pt-5 text-sm text-accent">{service.evidence}</p>
        </li>
      ))}
      <li className="reveal flex flex-col justify-between gap-6 bg-ink p-6 text-white sm:p-7" style={stagger(services.length)}>
        <div>
          <h3 className="text-lg font-semibold text-white">Have a project in mind?</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-stone-300">
            Tell me what you're building and where it's stuck. I'll reply with how I'd approach it.
          </p>
        </div>
        <a href={projectEmail} className="btn self-start bg-white text-ink hover:bg-accent-soft">
          Discuss a project
          <FiArrowRight aria-hidden="true" />
        </a>
      </li>
    </ul>
  </Section>
);

export default Services;
