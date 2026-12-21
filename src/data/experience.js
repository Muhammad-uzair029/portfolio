// Employers vs client projects, confirmed by the owner (2026-12-21): SoftAims
// since Oct 2023; PersonAI, GovWorx, Illuscriber, PDFEditor and ORYN were
// client projects there. Dates and roles from the résumé. MGS Apps comes from
// the previous site (not on the résumé, not contradicted by it).
export const experience = [
  {
    employer: "SoftAims",
    url: "https://thesoftaims.com/",
    period: "Oct 2023 – Present",
    location: "Lahore, Pakistan",
    current: true,
    roles: [
      {
        title: "Technical Team Lead (Architecture & Delivery)",
        period: "Mar 2026 – Present",
        summary:
          "Lead 6 engineers across 4 concurrent client projects and own architecture sign-off, security and delivery.",
        achievements: [
          "Led a healthcare AI wound-detection product (AI image analysis and per-patient reports) built to HIPAA requirements, owning architecture and compliance.",
          "Built an AI résumé-ranking pipeline (NestJS, pgvector, BullMQ) that scores candidates with LLM evaluation.",
          "Made Claude Code the team standard (CLAUDE.md, skills, subagents, MCP).",
        ],
        more: [
          "Led kickoff, designed the architecture and built the backend and AI story analysis for Luxury Institute's Story Capture Platform.",
          "Built a multi-country commission engine with an immutable ledger and AI analysis for financial oversight, and owned its security and code audit (ThrivePlanet).",
          "Technical Lead on Engagemo AI, a multi-model AI assessment platform (OpenAI, Gemini, Amazon Bedrock, speech AI) serving about 15,000 users a day, and migrated it from Contabo to AWS EC2 with zero downtime.",
          "Set up GitHub Actions CI/CD with AWS OIDC for PDFVault on ECS Fargate.",
          "Led Meridian Profits, a profitability and AI analysis app, live on iOS.",
          "Audited a 980-recipe meal-plan bank and built natural-language recipe search for a live app.",
          "Delivered PersonAI, SioxMed, Mediterranean, Aliant Marketing, La La Laugh and TaxDrop.",
        ],
      },
      {
        title: "Engineer on client projects",
        period: "Oct 2023 – Mar 2026",
        summary: "Built and led client products, from AI agents to SaaS platforms.",
        projects: [
          { name: "PersonAI", role: "Full Stack AI Engineer", period: "Dec 2025 – Mar 2026", note: "9-crew multi-agent pipeline, RAG and a NestJS backend." },
          { name: "GovWorx CommsCoach", role: "Full Stack Engineer", period: "Nov 2024 – Dec 2025", note: "AI evaluation backend, Spring Boot sign-off engine, WCAG 2.1." },
          { name: "Illuscriber", role: "Team Lead", period: "Jul 2024 – Dec 2024", note: "PSD-to-Canvas architecture, code review, deployment pipelines." },
          { name: "PDFEditor", role: "Senior Software Engineer", period: "Jan 2024 – Oct 2024", note: "Sole engineer, design to production on AWS, including RAG search on Amazon Bedrock." },
          { name: "ORYN", role: "Senior Software Engineer", period: "Mar 2023 – Jan 2024", note: "Outreach automation; began before joining SoftAims." },
        ],
      },
    ],
  },
  {
    employer: "PureLogics",
    url: "https://purelogics.com/",
    period: "Jun 2023 – Oct 2023",
    location: "Lahore, Pakistan",
    roles: [
      {
        title: "Software Engineer · Team Lead on NameGlo",
        summary: "Led a team of 4 from estimation and client communication to delivery.",
        more: [
          "Built a Shopify app (Node.js, React) for custom neon signs with FedEx, DHL and other shipping SDKs.",
          "Implemented AWS Lambda back-end processes and used Elastic Load Balancing for peak load.",
          "Optimised database queries to speed up load times; reviewed pull requests.",
        ],
      },
    ],
  },
  {
    employer: "Aurora Solutions",
    url: "https://www.aurorasolutions.io/",
    period: "Sep 2021 – May 2023",
    location: "Islamabad, Pakistan",
    roles: [
      {
        title: "Software Engineer (Full Stack & Mobile)",
        summary: "Full stack and mobile engineer on four projects; serverless services on AWS Lambda and API Gateway.",
        projects: [
          { name: "Score (NeverOffside)", period: "Sep 2021 – Dec 2022", note: "Android UI redesign; Stripe, SMS, email and AWS SQS." },
          { name: "DFS Army", period: "Jan 2022 – Oct 2022", note: "Python Excel automation, DynamoDB migration, Angular front end." },
          { name: "Kinfolk", period: "Jan 2022 – Apr 2022", note: "Cross-time-zone Google Calendar scheduling on AWS Lambda." },
        ],
      },
    ],
  },
  {
    employer: "MGS Apps Technology",
    period: "Jan 2021 – Jun 2021",
    roles: [{ title: "Flutter Developer", summary: "Built Flutter mobile apps with Firebase authentication and Firestore." }],
  },
];
