import React from "react";
import { Section } from "./ui";
import { expertise, languages } from "../data/expertise";

const PRIMARY = ["AI Engineering", "Technical Leadership"];

const Group = ({ group, primary }) => (
  <li
    className={`reveal flex flex-col rounded-xl border p-6 ${
      primary ? "border-accent/30 bg-surface shadow-card ring-1 ring-accent/10" : "border-line bg-surface shadow-card"
    }`}
  >
    <h3 className={`font-semibold ${primary ? "text-xl" : "text-lg"}`}>{group.area}</h3>
    <p className={`mt-2 leading-relaxed ${primary ? "text-base sm:text-[17px]" : "text-base"}`}>{group.summary}</p>
    <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${group.area} core skills`}>
      {group.core.map((item) => (
        <li key={item} className={primary ? "chip !bg-accent-soft !text-accent-strong !ring-accent/20" : "chip"}>
          {item}
        </li>
      ))}
    </ul>
    <p className="mt-auto pt-4 text-sm leading-relaxed text-subtle">
      <span className="font-medium text-body">Also: </span>
      {group.also}
    </p>
  </li>
);

// AI engineering and technical leadership get the full-width top row; the
// supporting disciplines sit beneath in three columns.
const Expertise = () => {
  const primary = expertise.filter((g) => PRIMARY.includes(g.area));
  const supporting = expertise.filter((g) => !PRIMARY.includes(g.area));

  return (
    <Section
      id="expertise"
      title="Core expertise"
      intro="Hands-on across the stack, with the most depth in AI engineering and technical leadership."
    >
      <p className="reveal mb-6 text-base">
        <span className="font-medium text-ink">Primary languages: </span>
        {languages.join(" · ")}
      </p>
      <ul className="grid gap-4 md:grid-cols-2">
        {primary.map((group) => (
          <Group key={group.area} group={group} primary />
        ))}
      </ul>
      <ul className="mt-4 grid gap-4 md:grid-cols-3">
        {supporting.map((group) => (
          <Group key={group.area} group={group} />
        ))}
      </ul>
    </Section>
  );
};

export default Expertise;
