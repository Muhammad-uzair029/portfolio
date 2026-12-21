// Single source for identity, links and résumé files. Everything here is taken
// from the Senior AI Engineer résumé (Dec 2026).
const base = process.env.PUBLIC_URL;

export const profile = {
  name: "Muhammad Uzair",
  title: "Senior AI Engineer & Technical Lead",
  location: "Lahore, Pakistan",
  headline: "I build production-ready AI systems and lead engineering teams that deliver.",
  intro:
    "AI Engineer and Technical Team Lead with 6+ years of experience shipping production software. I work directly with clients to turn real business workflows into LLM features, taking them from scoping and prototype to production on AWS.",
  email: "muhammaduzairse@gmail.com",
  linkedin: "https://www.linkedin.com/in/muhammad-uzair-b20452168",
  github: "https://github.com/Muhammad-uzair029",
  medium: "https://medium.com/@muhammaduzairse",
};

export const resumes = {
  ai: {
    label: "AI Engineer résumé",
    href: `${base}/resume/Muhammad-Uzair-Senior-AI-Engineer-Resume.pdf`,
  },
  lead: {
    label: "Technical Lead résumé",
    href: `${base}/resume/Muhammad-Uzair-Technical-Lead-Resume.pdf`,
  },
};

export const proof = [
  { value: "6+", label: "years shipping production software" },
  { value: "6", label: "engineers led across 4 concurrent projects" },
  { value: "HIPAA", label: "compliant healthcare AI, architecture owned" },
  { value: "AWS", label: "Certified AI Practitioner" },
];

export const projectEmail = `mailto:${profile.email}?subject=${encodeURIComponent(
  "Project enquiry"
)}`;
export const hiringEmail = `mailto:${profile.email}?subject=${encodeURIComponent(
  "Engineering opportunity"
)}`;
