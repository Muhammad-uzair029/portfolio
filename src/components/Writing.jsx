import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { Section, ExternalLink } from "./ui";
import { articles } from "../data/writing";
import { profile } from "../data/profile";

const Writing = () => (
  <Section
    id="writing"
    eyebrow="Writing"
    title="Writing on AI and engineering"
    intro="Articles on AI architecture, AI-assisted engineering, security and production debugging."
  >
    <ul className="divide-y divide-line border-y border-line">
      {articles.map((article) => (
        <li key={article.url} className="reveal">
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-baseline justify-between gap-6 py-5"
          >
            <span className="text-[17px] font-medium text-ink group-hover:text-accent">{article.title}</span>
            <span className="flex shrink-0 items-center gap-2 font-mono text-xs text-subtle">
              {article.date}
              <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
    <p className="reveal mt-8">
      <ExternalLink href={profile.medium}>All articles on Medium</ExternalLink>
    </p>
  </Section>
);

export default Writing;
