import React from "react";
import { FiAward, FiBookOpen, FiCheckCircle } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import { Section, ExternalLink } from "./ui";
import { certification, courses, education } from "../data/expertise";
import { profile } from "../data/profile";

const Credentials = () => (
  <Section id="credentials" title="Certifications & education">
    <div className="grid gap-4 lg:grid-cols-3">
      <article className="reveal card p-6">
        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
          <FiAward aria-hidden="true" /> AWS certification
        </p>
        <h3 className="mt-3 text-lg font-semibold">{certification.title}</h3>
        <p className="mt-1 text-sm">
          {certification.issuer} · {certification.level} · {certification.year}
        </p>
        <p className="mt-4 text-sm">
          <ExternalLink href={certification.verifyUrl} data-track="credential-verify" className="link inline-flex items-center gap-1.5">
            <FiCheckCircle aria-hidden="true" /> Verify on Credly
          </ExternalLink>
        </p>
      </article>

      <article className="reveal card p-6">
        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-subtle">
          <FiBookOpen aria-hidden="true" /> Course completions
        </p>
        <ul className="mt-3 space-y-3">
          {courses.map((course) => (
            <li key={course.title}>
              <h3 className="text-[15px] font-medium text-ink">{course.title}</h3>
              <p className="text-sm">
                {course.issuer} · {course.year}
              </p>
            </li>
          ))}
        </ul>
      </article>

      <article className="reveal card p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-subtle">Education</p>
        <h3 className="mt-3 text-lg font-semibold">{education.degree}</h3>
        <p className="mt-1 text-sm">{education.school}</p>
        <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-subtle">Public work</p>
        <p className="mt-2 text-sm">
          <ExternalLink href={profile.github} data-track="social-github" className="link inline-flex items-center gap-1.5">
            <FaGithub aria-hidden="true" /> GitHub repositories
          </ExternalLink>
        </p>
      </article>
    </div>
  </Section>
);

export default Credentials;
