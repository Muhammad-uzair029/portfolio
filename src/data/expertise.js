// Five competency groups. `summary` is written for non-technical readers;
// `core` and `also` hold the depth for CTOs. Items are on the résumé or
// confirmed by the owner (Amazon Bedrock, the Engagemo AI stack and React Native, 2026-12-22).
export const languages = ["TypeScript / JavaScript", "Python", "Java"];

export const expertise = [
  {
    area: "AI Engineering",
    summary: "Designing LLM features grounded in real data, then tracing and evaluating them in production.",
    core: ["LLM applications", "AI agents & multi-agent systems", "RAG", "LangChain", "LangGraph", "LangSmith", "LLM evaluation"],
    also: "CrewAI, Amazon Bedrock, OpenAI, Google Gemini, Claude API, pgvector and embeddings, vector databases, speech AI (ElevenLabs, Azure Speech), OCR (Google Cloud Vision), AI image analysis, prompt engineering, tool calling",
  },
  {
    area: "Backend Engineering",
    summary: "APIs and services that stay reliable as usage and data grow.",
    core: ["Node.js", "NestJS", "Python", "FastAPI", "Java", "Spring Boot"],
    also: "Express.js, Prisma, BullMQ, REST, GraphQL, WebSockets",
  },
  {
    area: "Frontend Engineering",
    summary: "Fast, accessible interfaces for complex products.",
    core: ["React", "Next.js", "TypeScript"],
    also: "React Native, Tailwind CSS, Fabric.js, WCAG 2.1 accessibility",
  },
  {
    area: "Cloud & Infrastructure",
    summary: "Deploying and running systems on AWS with automated delivery.",
    core: ["AWS", "CI/CD", "PostgreSQL", "Redis", "Docker"],
    also: "ECS, EC2, Lambda, S3, RDS, EventBridge, SQS, Load Balancers, GitHub Actions with OIDC, MongoDB, MySQL, Cloudflare",
  },
  {
    area: "Technical Leadership",
    summary: "Turning business goals into architecture, plans and a team that ships.",
    core: ["System design", "Architecture ownership", "Code reviews", "Security reviews", "Engineering delivery"],
    also: "Team of 6 across 4 concurrent projects, client scoping, AI-assisted workflows with Claude Code, MCP, skills and subagents",
  },
];

export const certification = {
  title: "AWS Certified AI Practitioner",
  issuer: "Amazon Web Services",
  level: "Foundational level",
  year: "2025",
  verifyUrl: "https://www.credly.com/badges/6e18420f-a7be-40c8-adee-7a90ff497a54",
};

export const courses = [
  { title: "Claude Code in Action", issuer: "Anthropic", year: "2026" },
  { title: "Model Context Protocol: Advanced Topics", issuer: "Anthropic", year: "2026" },
  { title: "Introduction to Subagents", issuer: "Anthropic", year: "2026" },
];

export const education = {
  degree: "B.S. Software Engineering",
  school: "COMSATS University Islamabad",
};
