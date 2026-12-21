import React from "react";
import { FiArrowRight, FiBriefcase, FiDownload, FiGlobe, FiMail, FiMapPin } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile, resumes, highlights } from "../data/profile";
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
  <>
    <section id="top" aria-labelledby="hero-title" className="pt-10 pb-12 sm:pt-16 sm:pb-16">
      <div className="container-page grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
        <div>
          <div className="flex items-center gap-4">
            <div className="shrink-0 lg:hidden">
              <Portrait media="(max-width: 1023px)" sizes="88px" priority className="h-[88px] w-[88px] rounded-full object-cover ring-1 ring-line" />
            </div>
            <div>
              <h1 id="hero-title" className="text-4xl font-semibold tracking-tightest sm:text-5xl">
                {profile.name}
              </h1>
              <p className="mt-1.5 text-lg font-medium text-accent sm:text-xl">{profile.title}</p>
            </div>
          </div>

          <p className="mt-6 max-w-3xl text-2xl font-semibold leading-snug tracking-tight text-ink [text-wrap:balance] sm:text-[2rem]">
            {profile.headline}
          </p>
          <p className="mt-4 max-w-prose text-base leading-relaxed sm:text-lg">{profile.intro}</p>

          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <li className="inline-flex items-center gap-2">
              <FiBriefcase aria-hidden="true" className="text-subtle" /> {profile.currentRole}
            </li>
            <li className="inline-flex items-center gap-2">
              <FiMapPin aria-hidden="true" className="text-subtle" /> {profile.location}
            </li>
            <li className="inline-flex items-center gap-2">
              <FiGlobe aria-hidden="true" className="text-subtle" /> {profile.availability}
            </li>
          </ul>

          <div className="mt-7 flex flex-wrap gap-3">
            <a href={primaryResume.href} download={primaryResume.filename} className="btn-primary">
              <FiDownload aria-hidden="true" />
              Download {primaryResume.title}
            </a>
            <a href="#work" className="btn-secondary">
              View selected work
              <FiArrowRight aria-hidden="true" />
            </a>
          </div>

          <ul className="mt-5 flex flex-wrap items-center gap-x-5 text-sm">
            <li>
              <ExternalLink href={profile.linkedin} className="inline-flex min-h-[44px] items-center gap-2 hover:text-ink">
                <FaLinkedin aria-hidden="true" className="h-4 w-4" /> LinkedIn
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={profile.github} className="inline-flex min-h-[44px] items-center gap-2 hover:text-ink">
                <FaGithub aria-hidden="true" className="h-4 w-4" /> GitHub
              </ExternalLink>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className="inline-flex min-h-[44px] items-center gap-2 hover:text-ink">
                <FiMail aria-hidden="true" className="h-4 w-4" /> {profile.email}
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

    <section aria-label="Career highlights" className="border-y border-line bg-surface">
      <dl className="container-page grid grid-cols-2 lg:grid-cols-4">
        {highlights.map((item, i) => (
          <div
            key={item.label}
            className={`flex flex-col-reverse py-6 lg:py-7 ${i % 2 === 1 ? "pl-5 sm:pl-8" : ""} ${
              i > 0 ? "lg:border-l lg:border-line lg:pl-8" : ""
            } ${i < 2 ? "border-b border-line lg:border-b-0" : ""}`}
          >
            <dt className="mt-1 text-sm leading-snug">
              {item.href ? (
                <ExternalLink href={item.href} className="link">
                  {item.label}
                </ExternalLink>
              ) : (
                item.label
              )}
            </dt>
            <dd className="text-3xl font-semibold tracking-tight text-ink">{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  </>
);

export default Hero;
