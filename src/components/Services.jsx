import React from "react";
import { FiArrowRight } from "react-icons/fi";
import { Section } from "./ui";
import { services } from "../data/services";
import { emails } from "../data/profile";
import { homeHref, studyHref } from "../lib/routes";

const Services = () => (
  <Section
    id="services"
    title="How I help startups"
    intro="Alongside my role, I'm open to relevant project collaborations with founders who need AI features that hold up in production."
  >
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => (
        <li key={service.title} className="reveal card flex flex-col p-6">
          <h3 className="text-base font-semibold">{service.title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed">{service.outcome}</p>
          <p className="mt-auto pt-4 text-sm">
            <span className="text-subtle">{service.examples.length > 1 ? "Examples: " : "Example: "}</span>
            {service.examples.map((example, i) => (
              <React.Fragment key={example.label}>
                {i > 0 && ", "}
                <a href={example.study ? studyHref(example.study) : homeHref(example.section)} className="link">
                  {example.label}
                </a>
              </React.Fragment>
            ))}
          </p>
        </li>
      ))}
    </ul>

    <div className="reveal mt-8 flex flex-col items-start justify-between gap-4 rounded-xl bg-ink p-6 sm:flex-row sm:items-center sm:p-8">
      <div>
        <h3 className="text-lg font-semibold text-white">Have an AI project in mind?</h3>
        <p className="mt-1 text-[15px] text-slate-300">
          Share what you're building and where it's stuck. The email opens with a short template.
        </p>
      </div>
      <a href={emails.project} data-track="contact-project" className="btn shrink-0 bg-white text-ink hover:bg-accent-soft">
        Discuss an AI project
        <FiArrowRight aria-hidden="true" />
      </a>
    </div>
  </Section>
);

export default Services;
