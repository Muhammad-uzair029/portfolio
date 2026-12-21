import React from "react";
import { FiArrowRight, FiBriefcase, FiDownload, FiGlobe, FiMail, FiMapPin } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile, resumes, roleFit } from "../data/profile";
import { homeHref } from "../lib/routes";
import { CopyEmail, ExternalLink } from "./ui";
import webp176 from "../assets/portrait-w176.webp";
import webp352 from "../assets/portrait-w352.webp";
import webp640 from "../assets/portrait-w640.webp";
import jpg176 from "../assets/portrait-w176.jpg";
import jpg352 from "../assets/portrait-w352.jpg";
import jpg640 from "../assets/portrait-w640.jpg";

// Two portraits are rendered (small beside the name on mobile, large on
// desktop). `media` scopes each to its breakpoint, and the fallback src is a
// blank pixel, so the hidden one never downloads a real image.
const BLANK = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";

const Portrait = ({ className, sizes, media, priority = false }) => (
  <picture>
    <source media={media} type="image/webp" srcSet={`${webp176} 176w, ${webp352} 352w, ${webp640} 640w`} sizes={sizes} />
    <source media={media} srcSet={`${jpg176} 176w, ${jpg352} 352w, ${jpg640} 640w`} sizes={sizes} />
    <img
      src={BLANK}
      alt={`Headshot of ${profile.name}`}
      width="320"
      height="320"
      fetchpriority={priority ? "high" : undefined}
      decoding="async"
      className={className}
    />
  </picture>
);

const primaryResume = resumes[0];

const Hero = () => (
  <section id="top" aria-labelledby="hero-title" className="pt-6 pb-8 sm:pt-14 sm:pb-14">
    <div className="container-page grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
      <div>
        <div className="flex items-center gap-4">
          <div className="shrink-0 lg:hidden">
            <Portrait media="(max-width: 1023px)" sizes="(max-width: 639px) 72px, 88px" priority className="h-[72px] w-[72px] rounded-full object-cover ring-1 ring-line sm:h-[88px] sm:w-[88px]" />
          </div>
          <div>
            <h1 id="hero-title" className="text-[2rem] font-semibold leading-tight tracking-tightest sm:text-5xl">
              {profile.name}
            </h1>
            <p className="mt-1 text-base font-medium text-accent sm:mt-1.5 sm:text-xl">{profile.title}</p>
          </div>
        </div>

        <p className="mt-5 max-w-3xl text-xl font-semibold leading-snug tracking-tight text-ink [text-wrap:balance] sm:mt-6 sm:text-[2rem]">
          {profile.headline}
        </p>
        <p className="mt-3 text-base leading-relaxed sm:hidden">{profile.introShort}</p>
        <p className="mt-4 hidden max-w-prose text-lg leading-relaxed sm:block">{profile.intro}</p>

        <p className="mt-4 hidden max-w-prose text-[15px] leading-relaxed sm:block">
          <span className="font-medium text-ink">Roles I fit: </span>
          {roleFit.join(" · ")}
        </p>

        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm sm:mt-4 sm:gap-x-5 sm:gap-y-2 sm:text-[15px]">
          <li className="inline-flex items-center gap-2">
            <FiBriefcase aria-hidden="true" className="text-subtle" /> {profile.currentRole}
          </li>
          <li className="inline-flex items-center gap-2">
            <FiMapPin aria-hidden="true" className="text-subtle" /> {profile.location}
          </li>
          <li className="inline-flex items-center gap-2">
            <FiGlobe aria-hidden="true" className="text-subtle" />
            <span className="sm:hidden">{profile.availabilityShort}</span>
            <span className="hidden sm:inline">{profile.availability}</span>
          </li>
        </ul>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-7 sm:flex sm:flex-wrap">
          <a
            href={primaryResume.href}
            download={primaryResume.filename}
            data-track={`resume-download-${primaryResume.id}`}
            aria-label={`Download ${primaryResume.title} (PDF)`}
            className="btn-primary"
          >
            <FiDownload aria-hidden="true" />
            <span className="sm:hidden">Résumé</span>
            <span className="hidden sm:inline">Download {primaryResume.title}</span>
          </a>
          <a href={homeHref("work")} className="btn-secondary">
            <span className="sm:hidden">View work</span>
            <span className="hidden sm:inline">View selected work</span>
            <FiArrowRight aria-hidden="true" />
          </a>
        </div>

        <ul className="mt-3 flex flex-wrap items-center gap-x-5 text-sm sm:mt-5">
          <li>
            <ExternalLink href={profile.linkedin} data-track="social-linkedin" className="inline-flex min-h-[44px] items-center gap-2 hover:text-ink">
              <FaLinkedin aria-hidden="true" className="h-4 w-4" /> LinkedIn
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={profile.github} data-track="social-github" className="inline-flex min-h-[44px] items-center gap-2 hover:text-ink">
              <FaGithub aria-hidden="true" className="h-4 w-4" /> GitHub
            </ExternalLink>
          </li>
          <li>
            <a href={`mailto:${profile.email}`} data-track="contact-email" className="inline-flex min-h-[44px] items-center gap-2 hover:text-ink">
              <FiMail aria-hidden="true" className="h-4 w-4" />
              <span className="sm:hidden">Email</span>
              <span className="hidden sm:inline">{profile.email}</span>
            </a>
          </li>
          <li>
            <CopyEmail />
          </li>
        </ul>
      </div>

      <div className="hidden lg:block">
        <Portrait
          media="(min-width: 1024px)"
          sizes="320px"
          priority
          className="aspect-square w-full rounded-2xl object-cover shadow-lift ring-1 ring-line"
        />
      </div>
    </div>
  </section>
);

export default Hero;
