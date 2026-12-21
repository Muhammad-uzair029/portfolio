import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import { profile } from "../data/profile";
import { homeHref } from "../lib/routes";
import { analyticsEnabled } from "../lib/analytics";

const iconLink = "inline-flex h-11 w-11 items-center justify-center hover:text-white";

const Footer = () => (
  <footer className="border-t border-white/10 bg-ink py-8 text-sm text-slate-400">
    <div className="container-page flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <p>
        © {new Date().getFullYear()} {profile.name} · {profile.title}
      </p>
      <ul className="flex items-center gap-2">
        <li>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)" data-track="social-linkedin" className={iconLink}>
            <FaLinkedin aria-hidden="true" className="h-4 w-4" />
          </a>
        </li>
        <li>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)" data-track="social-github" className={iconLink}>
            <FaGithub aria-hidden="true" className="h-4 w-4" />
          </a>
        </li>
        <li>
          <a href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`} data-track="contact-email" className={iconLink}>
            <FiMail aria-hidden="true" className="h-4 w-4" />
          </a>
        </li>
        <li>
          <a href={homeHref("top")} className="ml-2 inline-flex min-h-[44px] items-center hover:text-white">
            Back to top
          </a>
        </li>
      </ul>
    </div>
    {analyticsEnabled && (
      <p className="container-page mt-4 text-xs text-slate-400">
        This site counts visits and clicks with GoatCounter, a privacy-friendly analytics tool that uses no cookies and
        stores no personal data.
      </p>
    )}
  </footer>
);

export default Footer;
