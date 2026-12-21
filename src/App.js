import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Expertise from "./components/Expertise";
import CaseStudies from "./components/CaseStudies";
import Experience from "./components/Experience";
import Services from "./components/Services";
import MoreProjects from "./components/MoreProjects";
import Credentials from "./components/Credentials";
import Writing from "./components/Writing";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const App = () => (
  <>
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
    >
      Skip to content
    </a>
    <Navbar />
    <main id="main">
      <Hero />
      <Expertise />
      <CaseStudies />
      <Experience />
      <Services />
      <MoreProjects />
      <Credentials />
      <Writing />
      <Contact />
    </main>
    <Footer />
  </>
);

export default App;
