import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { Section, ExternalLink } from "./ui";
import { articles } from "../data/writing";
import { profile } from "../data/profile";

const Writing = () => (
  <Section
    id="writing"
    title="Selected articles"
    intro="Writing on production AI engineering, LLM architecture, security and infrastructure."
    tone="surface"
  >
    <ul className="grid gap-4 md:grid-cols-2">
      {articles.map((article) => (
        <li key={article.url} className="reveal">
          <a
            href={article.url}
            data-track="article-open"
            target="_blank"
            rel="noopener noreferrer"
            className="group card flex h-full flex-col p-6 transition hover:border-slate-300 hover:shadow-lift"
          >
            <p className="text-[13px] font-medium text-accent">
              {article.topic} <span className="text-subtle">· {article.date}</span>
            </p>
            <h3 className="mt-2 text-lg font-semibold leading-snug group-hover:text-accent-strong">
              {article.title}
              <FiArrowUpRight aria-hidden="true" className="ml-1 inline h-4 w-4 align-[-2px] text-subtle" />
            </h3>
            <p className="mt-2 text-base leading-relaxed">{article.description}</p>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
    <p className="reveal mt-6">
      <ExternalLink href={profile.medium} data-track="article-all">View all articles on Medium</ExternalLink>
    </p>
  </Section>
);

export default Writing;
