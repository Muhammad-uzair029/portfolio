import React from "react";
import { FiArrowRight, FiMail } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import useReveal from "../hooks/useReveal";
import { ResumeButtons } from "./ui";
import { profile, projectEmail, hiringEmail } from "../data/profile";

const Contact = () => {
  const ref = useReveal();

  return (
    <section id="contact" ref={ref} aria-labelledby="contact-title" className="bg-ink py-20 text-white sm:py-28">
      <div className="container-page">
        <div className="reveal max-w-prose">
          <p className="eyebrow mb-3 !text-teal-300">Contact</p>
          <h2 id="contact-title" className="text-3xl font-semibold text-white sm:text-4xl">
            Let's talk about what you're building.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-stone-300">
            Recruiters and founders: pick the path that fits. Based in {profile.location}.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="reveal rounded-lg border border-white/10 p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-white">Hiring for an AI or lead role?</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-stone-300">
              Download the résumé that fits the role, or email me with the details.
            </p>
            <div className="mt-6">
              <ResumeButtons tone="dark" />
            </div>
            <a href={hiringEmail} className="mt-4 inline-flex items-center gap-2 text-sm text-stone-300 underline underline-offset-4 hover:text-white">
              Email about a role
            </a>
          </div>

          <div className="reveal rounded-lg border border-white/10 p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-white">Building an AI product?</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-stone-300">
              Share what you want to build, your timeline, and what's already in place.
            </p>
            <a href={projectEmail} className="btn mt-6 bg-white text-ink hover:bg-accent-soft">
              Discuss a project
              <FiArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>

        <ul className="reveal mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-stone-300">
          <li>
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 hover:text-white">
              <FiMail aria-hidden="true" className="h-4 w-4" /> {profile.email}
            </a>
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">
              <FaLinkedin aria-hidden="true" className="h-4 w-4" /> LinkedIn
            </a>
          </li>
          <li>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">
              <FaGithub aria-hidden="true" className="h-4 w-4" /> GitHub
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Contact;
