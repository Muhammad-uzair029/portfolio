import React from "react";
import { FiArrowRight, FiMail } from "react-icons/fi";
import { FaLinkedin } from "react-icons/fa";
import useReveal from "../hooks/useReveal";
import { CopyEmail, ExternalLink, ResumeOptions } from "./ui";
import { profile, emails } from "../data/profile";

const Contact = () => {
  const ref = useReveal();

  return (
    <section id="contact" ref={ref} aria-labelledby="contact-title" className="bg-ink py-16 text-slate-300 sm:py-20">
      <div className="container-page">
        <div className="reveal max-w-prose">
          <h2 id="contact-title" className="text-2xl font-semibold text-white sm:text-3xl">
            Let's talk
          </h2>
          <p className="mt-3 text-base leading-relaxed sm:text-lg">
            Hiring for a senior AI or technical lead role, or building an AI product? Pick the path that fits.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <article className="reveal rounded-xl p-6 ring-1 ring-white/10 sm:p-8">
            <h3 className="text-lg font-semibold text-white">For recruiters and hiring managers</h3>
            <div className="mt-5">
              <ResumeOptions tone="dark" />
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={emails.role} data-track="contact-role" className="btn bg-white text-ink hover:bg-accent-soft">
                <FiMail aria-hidden="true" />
                Email me about a role
              </a>
              <ExternalLink
                href={profile.linkedin}
                data-track="social-linkedin"
                className="btn border border-white/20 text-white hover:border-white"
              >
                <FaLinkedin aria-hidden="true" />
                Connect on LinkedIn
              </ExternalLink>
            </div>
          </article>

          <article className="reveal flex flex-col rounded-xl p-6 ring-1 ring-white/10 sm:p-8">
            <h3 className="text-lg font-semibold text-white">For startup founders</h3>
            <p className="mt-3 text-base leading-relaxed">
              Tell me what you're building, where it's stuck, your timeline and current stack. The email opens with
              those prompts so nothing gets missed.
            </p>
            <div className="mt-auto pt-6">
              <a href={emails.project} data-track="contact-project" className="btn bg-white text-ink hover:bg-accent-soft">
                Discuss an AI project
                <FiArrowRight aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>

        <div className="reveal mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-sm">
          <a href={`mailto:${profile.email}`} data-track="contact-email" className="inline-flex min-h-[44px] items-center gap-2 text-white hover:underline">
            <FiMail aria-hidden="true" /> {profile.email}
          </a>
          <CopyEmail tone="dark" />
        </div>
      </div>
    </section>
  );
};

export default Contact;
