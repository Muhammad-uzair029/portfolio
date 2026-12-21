import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import { profile } from "../data/profile";

const Footer = () => (
  <footer className="border-t border-white/10 bg-ink py-8 text-sm text-slate-400">
    <div className="container-page flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <p>
        © {new Date().getFullYear()} {profile.name} · {profile.title}
      </p>
      <ul className="flex items-center gap-2">
        <li>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)" className="inline-flex h-11 w-11 items-center justify-center hover:text-white">
            <FaLinkedin aria-hidden="true" className="h-4 w-4" />
          </a>
        </li>
        <li>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)" className="inline-flex h-11 w-11 items-center justify-center hover:text-white">
            <FaGithub aria-hidden="true" className="h-4 w-4" />
          </a>
        </li>
        <li>
          <a href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`} className="inline-flex h-11 w-11 items-center justify-center hover:text-white">
            <FiMail aria-hidden="true" className="h-4 w-4" />
          </a>
        </li>
        <li>
          <a href="#top" className="ml-2 inline-flex min-h-[44px] items-center hover:text-white">
            Back to top
          </a>
        </li>
      </ul>
    </div>
  </footer>
);

export default Footer;
