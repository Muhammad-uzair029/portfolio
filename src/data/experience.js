// Roles, dates and outcomes from the résumé. MGS Apps is kept from the
// previous site (not on the résumé, but not contradicted by it).
export const experience = [
  {
    role: "Technical Team Lead (Architecture & Delivery)",
    org: "SoftAims",
    orgUrl: "https://thesoftaims.com/",
    period: "Mar 2026 – Present",
    location: "Lahore, Pakistan",
    summary:
      "Lead 6 engineers across concurrent client projects and own architecture sign-off, security and delivery.",
    highlights: [
      "Led a HIPAA-compliant AI wound-detection product, owning architecture and compliance.",
      "Built an AI résumé-ranking pipeline (NestJS, pgvector, BullMQ) that scores candidates against job descriptions with LLM evaluation.",
      "Led kickoff, designed the architecture and built the backend and AI story analysis for Luxury Institute's Relationship Mastery Story Capture Platform.",
      "Built a multi-country commission engine with placement rules, a per-country tax layer and an immutable ledger, and owned its security and code audit (ThrivePlanet).",
      "Migrated an AI writing coach (about 5,000 users) from Contabo to AWS EC2 with a zero-downtime cutover.",
      "Set up GitHub Actions CI/CD with AWS OIDC for PDFVault on ECS Fargate.",
      "Led Meridian Profits, a profitability and AI analysis app, live on iOS.",
      "Made Claude Code the team standard (CLAUDE.md, skills, subagents, MCP) and built SkillFacet, a desktop app that runs the team's spec-to-verified-code workflow.",
    ],
    delivered:
      "Also delivered PersonAI, SioxMed, Mediterranean, Aliant Marketing, La La Laugh and TaxDrop.",
  },
  {
    role: "Full Stack AI Engineer",
    org: "PersonAI",
    period: "Dec 2025 – Mar 2026",
    summary:
      "Designed the multi-agent core and backend for personalised daily planning output.",
    highlights: [
      "Designed a multi-agent pipeline of 9 CrewAI crews (LangChain, GPT-4, FastAPI) running in parallel and traced in LangSmith.",
      "Built RAG over each user's tasks, notes and uploaded images, plus a long-term memory summariser.",
      "Improved output quality with semantic deduplication, LLM-judge topic filtering and capacity-aware task counts.",
      "Built a NestJS 11 backend with 25+ modules on PostgreSQL and Prisma, with BullMQ and Redis per-user schedulers.",
    ],
  },
  {
    role: "Full Stack Engineer",
    org: "GovWorx",
    orgUrl: "https://www.govworx.ai/",
    period: "Nov 2024 – Dec 2025",
    summary:
      "Built features for CommsCoach, an AI platform for 911 emergency communication centres.",
    highlights: [
      "Worked on the backend of the AI evaluation flow that turns 911 call recordings and CAD notes into operator feedback reports.",
      "Designed a sign-off engine in Java Spring Boot serving multiple portals for 911 events and officer reports.",
      "Optimised AWS EventBridge polling and integrated SQS for event processing.",
      "Brought the entire coaching React application to WCAG 2.1 compliance.",
    ],
  },
  {
    role: "Team Lead",
    org: "Illuscriber",
    orgUrl: "https://illuscriber.com/",
    period: "Jul 2024 – Dec 2024",
    summary:
      "Designed the architecture for pixel-perfect PSD-to-Canvas conversion, reaching 100% design accuracy; reviewed pull requests and set up automated deployments.",
  },
  {
    role: "Senior Software Engineer",
    org: "PDFEditor",
    period: "Jan 2024 – Oct 2024",
    summary:
      "Sole engineer on a cloud PDF editing SaaS, from first design to production on a load-balanced AWS architecture.",
  },
  {
    role: "Senior Software Engineer",
    org: "ORYN",
    orgUrl: "https://oryn.io/",
    period: "Mar 2023 – Jan 2024",
    summary:
      "Raised automation efficiency by 80% and brought campaign step failures to zero on a LinkedIn and Twitter outreach platform.",
  },
  {
    role: "Software Engineer · Team Lead (NameGlo)",
    org: "PureLogics",
    orgUrl: "https://purelogics.com/",
    period: "Jun 2023 – Oct 2023",
    summary:
      "Led a team of 4 from estimation to delivery; built AWS Lambda back-end processes with Elastic Load Balancing for peak load, and a Shopify app for custom neon signs with FedEx and DHL shipping SDKs.",
  },
  {
    role: "Software Engineer (Full Stack & Mobile)",
    org: "Aurora Solutions",
    orgUrl: "https://www.aurorasolutions.io/",
    period: "Sep 2021 – May 2023",
    summary:
      "Full stack and mobile engineer on four projects, including Score (NeverOffside), DFS Army and Kinfolk; serverless services on AWS Lambda and API Gateway.",
  },
  {
    role: "Flutter Developer",
    org: "MGS Apps Technology",
    period: "Jan 2021 – Jun 2021",
    summary: "Built Flutter mobile apps with Firebase authentication and Firestore.",
  },
];
