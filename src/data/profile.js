// Single source for identity, links and résumé files. Facts come from the
// Senior AI Engineer résumé (Dec 2026) and the owner's answers.
const base = process.env.PUBLIC_URL;

export const profile = {
  name: "Muhammad Uzair",
  title: "Senior AI Engineer & Technical Lead",
  currentRole: "Technical Team Lead at SoftAims",
  location: "Lahore, Pakistan",
  availability: "Open to remote opportunities worldwide",
  headline: "Building production AI systems. Leading teams that deliver.",
  intro:
    "I specialize in AI agents, RAG systems, scalable SaaS platforms and cloud architecture. I combine hands-on engineering with technical leadership to turn complex business requirements into reliable production software.",
  email: "muhammaduzairse@gmail.com",
  linkedin: "https://www.linkedin.com/in/muhammad-uzair-b20452168",
  github: "https://github.com/Muhammad-uzair029",
  medium: "https://medium.com/@muhammaduzairse",
};

// Only résumés with `available: true` are offered. The Technical Lead PDF
// supplied so far is byte-identical to the AI Engineer one, so it stays off
// until a distinct version is added to public/resume/.
export const resumes = [
  {
    id: "ai",
    title: "AI Engineer résumé",
    fit: "Senior AI Engineer, LLM Engineer, AI Agent and RAG Engineer roles",
    href: `${base}/resume/Muhammad-Uzair-Senior-AI-Engineer-Resume.pdf`,
    filename: "Muhammad-Uzair-Senior-AI-Engineer-Resume.pdf",
    available: true,
  },
  {
    id: "lead",
    title: "Technical Lead résumé",
    fit: "Technical Lead, Engineering Lead and architecture-focused roles",
    href: `${base}/resume/Muhammad-Uzair-Technical-Lead-Resume.pdf`,
    filename: "Muhammad-Uzair-Technical-Lead-Resume.pdf",
    available: false,
  },
].filter((resume) => resume.available);

export const highlights = [
  { value: "6+", label: "years building production software" },
  { value: "6", label: "engineers led" },
  { value: "4", label: "concurrent client projects" },
  { value: "AWS", label: "Certified AI Practitioner", href: "https://www.credly.com/badges/6e18420f-a7be-40c8-adee-7a90ff497a54" },
];

const mailto = (subject, body = "") =>
  `mailto:${profile.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

export const emails = {
  role: mailto("Senior AI Engineer / Technical Lead opportunity"),
  project: mailto(
    "AI project discussion",
    "Hi Muhammad,\n\nWhat we're building:\n\nWhere it's stuck or what we need:\n\nTimeline:\n\nCurrent stack:\n\n"
  ),
};
