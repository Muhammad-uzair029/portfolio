import React from "react";
import { profile } from "../data/profile";

const Footer = () => (
  <footer className="border-t border-white/10 bg-ink py-8 text-sm text-stone-400">
    <div className="container-page flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p>
        © {new Date().getFullYear()} {profile.name} · {profile.title}
      </p>
      <a href="#top" className="hover:text-white">
        Back to top
      </a>
    </div>
  </footer>
);

export default Footer;
