// Featured case studies. Every statement traces to the résumé, the owner's
// answers, or (SkillFacet) its public README. Nothing here is estimated.
// `wide` cards span two columns on xl screens so seven cards fill a 3×3 grid.
export const caseStudies = [
  {
    slug: "personai",
    wide: true,
    name: "PersonAI",
    category: "Multi-agent AI planner · Client project",
    period: "Dec 2025 – Mar 2026",
    role: "Full Stack AI Engineer",
    problem: "Daily plans had to reflect each user's own tasks, notes and history, not generic AI output.",
    outcome: "Designed a 9-crew multi-agent pipeline running in parallel, with RAG and long-term memory per user.",
    tech: ["CrewAI", "LangChain", "FastAPI", "NestJS", "PostgreSQL"],
    details: {
      context:
        "A personal planning product that generates daily output from each user's tasks, notes and uploaded images.",
      challenges: [
        "Keeping AI output relevant and non-repetitive for every individual user.",
        "Running generation and notifications on a per-user schedule.",
      ],
      responsibilities:
        "Designed the multi-agent pipeline and built the backend, from the agent service to the scheduling layer.",
      architecture: [
        "9 CrewAI crews (LangChain, GPT-4) in a FastAPI service, running in parallel and traced in LangSmith.",
        "RAG over each user's tasks, notes and uploaded images, plus a long-term memory summariser.",
        "NestJS 11 and TypeScript backend with 25+ modules on PostgreSQL and Prisma (auth, tasks, planner, insights, subscriptions).",
        "BullMQ and Redis with per-user schedulers for daily task generation and notifications.",
      ],
      outcomes: [
        "Improved output quality with semantic deduplication, LLM-judge topic filtering and capacity-aware task counts.",
      ],
      stack: ["CrewAI", "LangChain", "LangSmith", "GPT-4", "FastAPI", "NestJS", "TypeScript", "PostgreSQL", "Prisma", "BullMQ", "Redis"],
    },
  },
  {
    slug: "healthcare-ai",
    name: "Healthcare AI: wound detection",
    category: "Healthcare AI · Client project (client name withheld)",
    period: "SoftAims, 2026",
    role: "Technical Lead: architecture and compliance owner",
    problem: "An AI wound-detection product for a healthcare client, subject to HIPAA requirements.",
    outcome: "Led the product, owning its architecture and HIPAA compliance approach.",
    tech: [],
    details: {
      context:
        "An AI wound-detection product for a healthcare client. The client is not named here, and no further project details are published.",
      responsibilities:
        "Led the product as Technical Lead, owning the architecture and the compliance approach.",
      outcomes: ["Owned the architecture and the approach to meeting HIPAA requirements."],
    },
  },
  {
    slug: "govworx-commscoach",
    name: "GovWorx CommsCoach",
    category: "AI for 911 communication centres · Client project",
    period: "Nov 2024 – Dec 2025",
    role: "Full Stack Engineer",
    problem: "911 centres need consistent call QA, training simulations and real-time guidance for operators.",
    outcome: "Brought the entire coaching application to WCAG 2.1 compliance and built a sign-off engine shared by several portals.",
    tech: ["Java", "Spring Boot", "React", "AWS EventBridge", "SQS"],
    links: [{ label: "govworx.ai", href: "https://www.govworx.ai/" }],
    details: {
      context:
        "CommsCoach is an AI-powered platform for 911 emergency communication centres, covering call QA, training simulations and real-time guidance.",
      challenges: [
        "Turning 911 call recordings and CAD notes into structured operator feedback.",
        "Serving several portals from one sign-off workflow for 911 events and officer reports.",
      ],
      responsibilities:
        "Built features, worked on the backend of the AI evaluation flow and designed the sign-off engine.",
      architecture: [
        "Java Spring Boot sign-off engine serving multiple portals.",
        "REST APIs, microservices and reporting modules.",
        "AWS EventBridge (polling optimised) and SQS for event processing.",
      ],
      outcomes: [
        "Entire coaching React application brought to WCAG 2.1 compliance.",
        "Optimised AWS EventBridge polling and integrated SQS for event processing.",
      ],
      stack: ["Java", "Spring Boot", "React", "AWS EventBridge", "SQS", "REST"],
    },
  },
  {
    slug: "skillfacet",
    wide: true,
    name: "SkillFacet",
    category: "AI engineering workflow tool · Built for my team",
    period: "2026",
    role: "Creator",
    problem: "The team needed one repeatable way to take a feature brief to shipped, verified code with Claude Code across client projects.",
    outcome: "A desktop app that runs brief → spec → build → verify with Claude Code, plus 27 reusable skills installable with one command.",
    tech: ["Claude Code", "MCP", "Electron", "React", "TypeScript"],
    links: [
      { label: "GitHub", href: "https://github.com/Muhammad-uzair029/codeGem" },
      { label: "Skills site", href: "https://code-gem-eosin.vercel.app" },
      {
        label: "Article",
        href: "https://medium.com/@muhammaduzairse/my-ai-team-builds-and-fixes-client-apps-using-skills-i-wrote-without-burning-through-tokens-d8fb92ce4bfc",
      },
    ],
    details: {
      context:
        "Built for my team, which builds and maintains several client products at once: one workflow, shared skills and a visible process for every project.",
      challenges: [
        "Getting consistent, reviewable output from AI agents across different stacks and clients.",
        "Keeping long agent runs within token budgets and resumable.",
      ],
      responsibilities: "Designed and built the app, the skill library and the install tooling.",
      architecture: [
        "Electron, React and node-pty desktop app with a built-in Claude Code terminal and live stage tracking.",
        "Feature-loop: brainstorm, spec, build, verify with self-healing retries, then record learnings.",
        "Each stage runs in its own sub-agent; a deterministic compile gate runs before AI review.",
        "Figma handoff through MCP; skills site with one-command install and update scripts.",
      ],
      outcomes: [
        "27 skills installable into any project with one command.",
        "Auto-updating desktop releases for macOS, Windows and Linux.",
      ],
      stack: ["Claude Code", "MCP", "Subagents", "Electron", "React", "TypeScript", "Playwright"],
    },
  },
  {
    slug: "thriveplanet",
    name: "ThrivePlanet Commission Engine",
    category: "Multi-country commission engine · Client project",
    period: "SoftAims, 2026",
    role: "Engineer · security & code audit owner",
    problem: "Commissions had to be calculated across several countries, each with its own placement rules and tax treatment.",
    outcome: "Built a multi-country commission engine with placement rules, a per-country tax layer and an immutable ledger.",
    tech: [],
    details: {
      context: "ThrivePlanet's commission engine, calculating commissions across multiple countries.",
      challenges: [
        "Applying placement rules consistently when calculating commissions.",
        "Handling tax differently for each country.",
        "Keeping a commission record that can't be altered after the fact.",
      ],
      responsibilities: "Built the commission engine and owned its security and code audit.",
      architecture: [
        "Placement-rules layer that determines how commissions are assigned.",
        "Per-country tax layer applied to commission calculations.",
        "Immutable ledger for commission records.",
      ],
      outcomes: [
        "Multi-country commission engine with placement rules, per-country tax and an immutable ledger.",
        "Owned the engine's security and code audit.",
      ],
    },
  },
  {
    slug: "ai-writing-coach",
    name: "AI Writing Coach",
    category: "Production migration · Client project",
    period: "SoftAims, 2026",
    role: "Technical Lead",
    problem: "A live AI product with about 5,000 users had to leave its host without interrupting them.",
    outcome: "Migrated from Contabo to AWS EC2 with a zero-downtime cutover.",
    tech: ["AWS EC2"],
    details: {
      context: "An AI writing coach in production with about 5,000 users.",
      responsibilities: "Migrated the product from Contabo to AWS EC2.",
      outcomes: ["About 5,000 users moved to AWS with zero downtime."],
    },
  },
  {
    slug: "pdfeditor",
    name: "PDFEditor",
    category: "Cloud PDF editing SaaS · Client project",
    period: "Jan 2024 – Oct 2024",
    role: "Senior Software Engineer · sole engineer",
    problem: "Users needed to edit, sign and fill PDFs in the browser on desktop and mobile, and pay for it.",
    outcome: "Built the product alone from first design to production, including subscriptions and checkout.",
    tech: ["Next.js", "NestJS", "Prisma", "Fabric.js", "AWS"],
    details: {
      context: "A cloud PDF editing and conversion SaaS.",
      challenges: [
        "A full editor in the browser: text, annotation, signing, forms and page management on desktop and mobile.",
        "Turning free users into paying customers, and keeping marketing attribution accurate.",
      ],
      responsibilities: "Only engineer on the product, from first design to production.",
      architecture: [
        "Next.js front end and NestJS API with Prisma and Clerk.",
        "AWS Application Load Balancer across app servers with health checks; S3 for files.",
        "Automated deployments with separate staging and production environments.",
      ],
      outcomes: [
        "Sign-up, subscription and checkout flows converting free users to paying customers.",
        "Google Ads conversion tracking and analytics, restoring lost ad attribution.",
      ],
      stack: ["Next.js", "NestJS", "Prisma", "Fabric.js", "Clerk", "AWS ALB", "EC2", "S3", "CI/CD"],
    },
  },
];

export const moreProjects = [
  {
    name: "ORYN",
    note: "LinkedIn and Twitter outreach automation: 80% higher automation efficiency, zero campaign step failures, 25% scraping improvement.",
    tech: "Node.js · React · Puppeteer · AWS",
    href: "https://oryn.io/",
  },
  {
    name: "Illuscriber",
    note: "Led architecture for pixel-perfect PSD-to-Canvas conversion with 100% design accuracy.",
    tech: "React · TypeScript · Canvas API",
    href: "https://illuscriber.com/",
  },
  {
    name: "Score (NeverOffside)",
    note: "Redesigned the Android app UI and integrated Stripe, SMS, email and AWS SQS.",
    tech: "React · Node.js · GraphQL · Kotlin",
    href: "https://neveroffside.com/",
  },
  {
    name: "AI résumé ranking",
    note: "Pipeline that scores candidates against job descriptions with LLM evaluation.",
    tech: "NestJS · pgvector · BullMQ",
  },
  {
    name: "Story Capture Platform (Luxury Institute)",
    note: "Led kickoff, designed the architecture and built the backend and AI story analysis.",
    tech: "Architecture · Backend · AI analysis",
  },
  {
    name: "Meridian Profits",
    note: "Led a profitability and AI analysis app, live on iOS.",
    tech: "Mobile · AI analysis",
  },
  {
    name: "NameGlo",
    note: "Led 4 developers on a Shopify app for custom neon signs with FedEx and DHL shipping SDKs.",
    tech: "Node.js · React · Shopify",
    href: "https://glostudio.design/",
  },
  {
    name: "Google Calendar Free Slots Scheduler",
    note: "Open-source npm package that finds shared free slots across calendars, with time-zone handling.",
    tech: "npm · Google Calendar API",
    href: "https://www.npmjs.com/package/google-calendar-free-slots-schedular",
  },
];
