// Case studies built only from résumé statements. Where the résumé gives no
// public link or metric, none is shown.
export const projects = [
  {
    name: "PersonAI",
    kind: "Multi-agent AI planner",
    role: "Full Stack AI Engineer",
    problem:
      "Generic AI output isn't useful for daily planning; it has to reflect each person's own tasks, notes and history.",
    solution:
      "A multi-agent pipeline of 9 CrewAI crews running in parallel, with RAG over each user's tasks, notes and uploaded images and a long-term memory summariser for personalised daily output.",
    architecture:
      "FastAPI agent service (LangChain, GPT-4) traced in LangSmith; NestJS 11 backend with 25+ modules on PostgreSQL and Prisma; BullMQ and Redis per-user schedulers.",
    impact: [
      "Higher output quality through semantic deduplication, LLM-judge topic filtering and capacity-aware task counts",
    ],
    stack: ["CrewAI", "LangChain", "LangSmith", "GPT-4", "FastAPI", "NestJS", "PostgreSQL", "BullMQ"],
    featured: true,
  },
  {
    name: "GovWorx CommsCoach",
    kind: "AI for 911 communication centres",
    role: "Full Stack Engineer",
    problem:
      "911 centres need consistent call QA, training and real-time guidance for operators.",
    solution:
      "Backend work on the AI evaluation flow that scores call recordings and CAD notes into operator feedback reports, and a Spring Boot sign-off engine shared by multiple portals.",
    architecture:
      "Spring Boot sign-off engine; REST APIs, microservices and reporting modules; AWS EventBridge and SQS; React front end.",
    impact: [
      "Optimised AWS EventBridge polling and integrated SQS for event processing",
      "Entire coaching application brought to WCAG 2.1 compliance",
    ],
    stack: ["Java", "Spring Boot", "React", "AWS EventBridge", "SQS"],
    link: "https://www.govworx.ai/",
    featured: true,
  },
  {
    name: "AI Writing Coach",
    kind: "Production migration",
    role: "Technical Lead",
    problem:
      "A live AI writing product with about 5,000 users needed to move off its existing host without interrupting them.",
    solution:
      "Migrated the product from Contabo to AWS EC2 with a zero-downtime cutover.",
    architecture: "AWS EC2.",
    impact: ["About 5,000 users moved with zero downtime"],
    stack: ["AWS EC2"],
  },
  {
    name: "ORYN",
    kind: "Lead-generation platform with AI outreach",
    role: "Senior Software Engineer",
    problem:
      "Manual LinkedIn and Twitter prospecting doesn't scale, and brittle automation drops campaign steps.",
    solution:
      "An automation tool that scrapes 700+ users per search and sends AI-generated personalised outreach, with API integrations and a fallback path.",
    architecture:
      "React TypeScript and Node.js; Puppeteer automation; PostgreSQL; AWS EC2, RDS and S3 with CI/CD.",
    impact: [
      "80% higher automation efficiency",
      "Campaign step failures brought to zero",
      "25% improvement in web scraping and crawling",
    ],
    stack: ["Node.js", "React", "TypeScript", "Puppeteer", "PostgreSQL", "AWS"],
    link: "https://oryn.io/",
  },
  {
    name: "Illuscriber",
    kind: "Clothing measurement extension",
    role: "Team Lead",
    problem:
      "Designs created in Photoshop had to render exactly in the browser.",
    solution:
      "Architecture and boilerplates for pixel-perfect PSD-to-Canvas conversion, plus code review and automated deployment pipelines for the team.",
    architecture: "React TypeScript, Node.js, Canvas API, PostgreSQL on AWS.",
    impact: ["100% design accuracy"],
    stack: ["React", "TypeScript", "Node.js", "Canvas API", "PostgreSQL", "AWS"],
    link: "https://illuscriber.com/",
  },
  {
    name: "PDFEditor",
    kind: "Cloud PDF editing SaaS",
    role: "Senior Software Engineer · sole engineer",
    problem:
      "Users needed to edit, sign and fill PDFs in the browser on desktop and mobile.",
    solution:
      "Built the product from first design to production: a Fabric.js editor, sign-up, subscription and checkout flows, and Google Ads conversion tracking.",
    architecture:
      "Next.js and NestJS with Prisma; AWS Application Load Balancer across app servers with health checks; S3 storage; separate staging and production.",
    impact: [
      "Sign-up, subscription and checkout flows converting free users to paying customers",
      "Restored lost ad attribution for marketing",
    ],
    stack: ["Next.js", "NestJS", "Prisma", "Fabric.js", "AWS ALB", "S3"],
  },
  {
    name: "Score (NeverOffside)",
    kind: "Football platform",
    role: "Software Engineer",
    problem: "The football platform's Android app needed a new UI, payments and messaging.",
    solution:
      "Redesigned the Android app UI and integrated Stripe, SMS and email APIs and AWS SQS.",
    architecture: "React, Node.js, GraphQL, PostgreSQL, Kotlin.",
    impact: [],
    stack: ["React", "Node.js", "GraphQL", "PostgreSQL", "Kotlin", "Stripe"],
    link: "https://neveroffside.com/",
  },
];

export const moreWork = [
  { name: "HIPAA-compliant AI wound detection", note: "Healthcare AI product; led architecture and compliance (SoftAims)" },
  { name: "AI résumé ranking", note: "NestJS, pgvector and BullMQ pipeline scoring candidates against job descriptions with LLM evaluation" },
  { name: "Natural-language recipe search", note: "Audited a 980-recipe meal-plan bank and built search for a live app" },
  { name: "NameGlo", note: "Shopify app with FedEx and DHL shipping SDKs; led 4 developers", link: "https://glostudio.design/" },
  { name: "DFS Army", note: "Excel-to-DynamoDB migration in Python; Angular front end", link: "https://dfsarmy.com/" },
  { name: "Kinfolk", note: "Cross-time-zone Google Calendar scheduling on AWS Lambda" },
  {
    name: "Google Calendar Free Slots Scheduler",
    note: "Open-source npm package for finding shared free slots across calendars",
    link: "https://www.npmjs.com/package/google-calendar-free-slots-schedular",
  },
];
