import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Impact from "./components/Impact";
import Expertise from "./components/Expertise";
import CaseStudies from "./components/CaseStudies";
import CaseStudyPage from "./components/CaseStudyPage";
import NotFound from "./components/NotFound";
import Experience from "./components/Experience";
import Services from "./components/Services";
import MoreProjects from "./components/MoreProjects";
import Credentials from "./components/Credentials";
import Writing from "./components/Writing";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { currentRoute } from "./lib/routes";
import { initAnalytics } from "./lib/analytics";

const Home = () => (
  <>
    <Hero />
    <Impact />
    <Expertise />
    <CaseStudies />
    <Experience />
    <Services />
    <MoreProjects />
    <Credentials />
    <Writing />
    <Contact />
  </>
);

const App = () => {
  const route = currentRoute();

  useEffect(() => {
    initAnalytics();
    // Arriving from a case-study page at e.g. /portfolio/#work: the browser's
    // own jump to the anchor is lost when React replaces the prerendered
    // markup, so re-apply it once the real DOM is in place.
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        {route.page === "study" && <CaseStudyPage slug={route.slug} />}
        {route.page === "notFound" && <NotFound />}
        {route.page === "home" && <Home />}
      </main>
      <Footer />
    </>
  );
};

export default App;
