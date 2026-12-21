import React from "react";
import { Section, ExternalLink } from "./ui";
import { expertise, certifications, education } from "../data/expertise";

const Expertise = () => (
  <Section
    id="expertise"
    eyebrow="Expertise"
    title="Technical depth across the stack"
    intro="Tools I've used to ship production systems, grouped by where they fit."
    className="border-t border-line bg-white"
  >
    <dl className="divide-y divide-line border-y border-line">
      {expertise.map((group) => (
        <div key={group.area} className="reveal grid gap-3 py-6 md:grid-cols-[13rem_1fr] md:gap-10">
          <dt className="font-semibold text-ink">{group.area}</dt>
          <dd>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="tag !text-sm !py-1">
                  {item}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>

    <div id="certifications" className="reveal mt-16 grid gap-10 md:grid-cols-[13rem_1fr]">
      <h3 className="font-semibold">Certifications</h3>
      <div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {certifications.map((cert) => (
            <li key={cert.title} className="card p-5">
              <p className="font-medium text-ink">
                {cert.url ? <ExternalLink href={cert.url}>{cert.title}</ExternalLink> : cert.title}
              </p>
              <p className="mt-1 text-sm text-muted">
                {cert.issuer} · {cert.year}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">{education}</p>
      </div>
    </div>
  </Section>
);

export default Expertise;
