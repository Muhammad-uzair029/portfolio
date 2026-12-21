import React from "react";
import { Section } from "./ui";
import { expertise, languages } from "../data/expertise";

const Expertise = () => (
  <Section
    id="expertise"
    title="Core expertise"
    intro="Hands-on across the stack, with the most depth in AI engineering and technical leadership."
  >
    <p className="reveal mb-6 text-sm">
      <span className="font-medium text-ink">Primary languages: </span>
      {languages.join(" · ")}
    </p>
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {expertise.map((group) => (
        <li key={group.area} className="reveal card flex flex-col p-5">
          <h3 className="text-base font-semibold">{group.area}</h3>
          <p className="mt-2 text-sm leading-relaxed">{group.summary}</p>
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${group.area} core skills`}>
            {group.core.map((item) => (
              <li key={item} className="chip">
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-auto pt-4 text-xs leading-relaxed text-subtle">
            <span className="font-medium text-body">Also: </span>
            {group.also}
          </p>
        </li>
      ))}
    </ul>
  </Section>
);

export default Expertise;
