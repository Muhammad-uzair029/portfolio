import React from "react";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile, proof, resumes } from "../data/profile";
import portrait from "../assets/portrait.jpg";
import CountUp from "./CountUp";

const Hero = () => (
  <section id="top" aria-labelledby="hero-title" className="relative isolate pt-28 pb-16 sm:pt-36 sm:pb-24">
    <div aria-hidden="true" className="hero-backdrop">
      <div className="hero-glow hero-glow--teal" />
      <div className="hero-glow hero-glow--stone" />
    </div>
    <div className="container-page">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
        <div className="max-w-3xl">
          <div className="mb-6 flex items-center gap-4">
            <img
              src={portrait}
              alt=""
              width="56"
              height="56"
              className="h-14 w-14 rounded-full object-cover lg:hidden"
            />
            <div>
              <p className="text-base font-semibold text-ink">{profile.name}</p>
              <p className="eyebrow mt-1">{profile.title}</p>
            </div>
          </div>

          <h1 id="hero-title" className="text-4xl font-semibold leading-[1.08] tracking-tightest sm:text-5xl lg:text-6xl">
            {profile.headline}
          </h1>

          <p className="mt-6 max-w-prose text-lg leading-relaxed text-muted">{profile.intro}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn-primary">
              View projects
              <FiArrowRight aria-hidden="true" />
            </a>
            <a href={resumes.ai.href} download className="btn-secondary">
              <FiDownload aria-hidden="true" />
              Download résumé
            </a>
            <a href="#contact" className="btn-secondary">
              Contact me
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-ink">
              <FaLinkedin aria-hidden="true" className="h-4 w-4" /> LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-ink">
              <FaGithub aria-hidden="true" className="h-4 w-4" /> GitHub
            </a>
            <a href={resumes.lead.href} download className="inline-flex items-center gap-2 hover:text-ink">
              <FiDownload aria-hidden="true" className="h-4 w-4" /> {resumes.lead.label}
            </a>
          </div>
        </div>

        <img
          src={portrait}
          alt={`Portrait of ${profile.name}`}
          width="280"
          height="280"
          className="hidden h-[280px] w-[280px] rounded-2xl object-cover lg:block"
        />
      </div>

      <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-4">
        {proof.map((item) => (
          <div key={item.label} className="bg-paper p-5 sm:p-6">
            <dt className="sr-only">{item.label}</dt>
            <dd>
              <span className="block text-2xl font-semibold tabular-nums tracking-tight text-ink sm:text-3xl">
                <CountUp value={item.value} />
              </span>
              <span className="mt-1 block text-sm leading-snug text-muted">{item.label}</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Hero;
