// Case studies, each with its own page at /work/<slug>/. Every statement
// traces to the résumé, the owner's answers (healthcare image analysis,
// PDFEditor's Bedrock RAG search, the Engagemo AI stack, ThrivePlanet's AI
// financial oversight, 15k users/day), or SkillFacet's public repo. Nothing is
// estimated. `diagram` is a simplified architecture built from those same
// facts; `featured: false` keeps a study off the homepage grid.
export const caseStudies = [
  {
    slug: "engagemo",
    name: "Engagemo AI",
    category: "AI learning & assessment · Client project",
    period: "SoftAims, 2026",
    role: "Technical Lead",
    problem:
      "Universities wanted writing, speaking and oral-defense work assessed with AI feedback, grading and analysis in one platform.",
    outcome:
      "A multi-model AI platform (OpenAI, Gemini, Amazon Bedrock and speech AI) for feedback, grading, oral defense and document search, serving about 15,000 users a day.",
    tech: ["LangChain", "OpenAI", "Google Gemini", "Amazon Bedrock", "ElevenLabs"],
    links: [{ label: "engagemo.ai", href: "https://engagemo.ai/" }],
    approach:
      "Matched each AI task to the right provider: OpenAI for writing feedback and grading, Gemini for oral defense, speech AI for transcription and pronunciation, and Amazon Bedrock for document search.",
    diagram: [
      { title: "Student work in", items: ["Written assignments", "Images and PDFs of student work", "Speaking recordings", "Oral-defense answers", "Institute library documents"] },
      { title: "AI services", items: ["OpenAI via LangChain", "Google Cloud Vision OCR", "ElevenLabs Scribe and Gemini transcription", "Azure Speech pronunciation", "Gemini via LangChain", "Amazon Bedrock"] },
      { title: "Results out", items: ["Writing feedback and AI grading", "Performance reports and model answers", "Transcripts and pronunciation scores", "Oral-defense questions and analysis", "Document analysis and search"] },
    ],
    details: {
      context:
        "Engagemo AI provides AI-powered teaching, learning and assessment for higher education through writing, speaking and oral defense workflows, used by about 15,000 users a day.",
      challenges: [
        "Different AI tasks need different depth, from quick feedback to full grading and performance reports.",
        "Turning spoken answers and scanned or photographed student work into text the AI can assess.",
        "Handling student audio without the speech provider keeping it.",
      ],
      responsibilities: "Technical Lead on the platform, its multi-model AI stack and the migration to AWS.",
      architecture: [
        "OpenAI through LangChain writes Grammar, Vocabulary, Content and Organization feedback, bulk feedback, AI grading, performance reports and model answers, with a separate effort setting per task (Fast, Deep, Report, Grade).",
        "Google Gemini through LangChain writes oral-defense questions, analyses students' answers and transcribes speaking-activity recordings.",
        "ElevenLabs Scribe for speaking-session speech-to-text, with a zero-retention mode so audio isn't stored; Azure Speech scores pronunciation.",
        "Google Cloud Vision OCR reads text from uploaded images and PDFs of student work.",
        "Amazon Bedrock for document analysis and search, and AI analysis of the institute library.",
        "Hosting moved from Contabo to AWS EC2.",
      ],
      outcomes: [
        "One platform covering AI writing feedback and grading, oral defense, speaking assessment and document search.",
        "About 15,000 users a day on the platform.",
        "Moved from Contabo to AWS EC2 with zero downtime (about 5,000 users at the time of the migration).",
      ],
      stack: [
        "LangChain",
        "OpenAI",
        "Google Gemini",
        "Amazon Bedrock",
        "Google Cloud Vision",
        "ElevenLabs Scribe",
        "Azure Speech",
        "AWS EC2",
      ],
    },
  },
  {
    slug: "govworx-commscoach",
    name: "GovWorx CommsCoach",
    category: "AI for 911 communication centres · Client project",
    period: "Nov 2024 – Dec 2025",
    role: "Full Stack Engineer",
    problem: "911 centres need consistent call QA, training simulations and real-time guidance for operators.",
    outcome: "Worked on the AI evaluation and AI report-analysis backend that turns 911 call recordings and CAD notes into operator feedback reports, and built a shared sign-off engine.",
    tech: ["Java", "Spring Boot", "React", "AWS EventBridge", "SQS"],
    links: [{ label: "govworx.ai", href: "https://www.govworx.ai/" }],
    approach:
      "Designed a Spring Boot sign-off engine shared across portals, and worked on the backend of the AI evaluation and report-analysis flow, with event processing on AWS EventBridge and SQS.",
    diagram: [
      { title: "Inputs", items: ["911 call recordings", "CAD notes", "911 events and officer reports"] },
      { title: "Processing", items: ["AI evaluation and report analysis", "Spring Boot sign-off engine", "EventBridge and SQS event processing"] },
      { title: "Outputs", items: ["Operator feedback reports", "Sign-offs across portals"] },
    ],
    details: {
      context:
        "CommsCoach is an AI-powered platform for 911 emergency communication centres, covering call QA, training simulations and real-time guidance.",
      challenges: [
        "Turning 911 call recordings and CAD notes into structured operator feedback.",
        "Serving several portals from one sign-off workflow for 911 events and officer reports.",
      ],
      responsibilities:
        "Built features, worked on the backend of the AI evaluation and report-analysis flow, and designed the sign-off engine.",
      architecture: [
        "AI evaluation flow that scores 911 call recordings and CAD notes, with AI report analysis producing operator feedback reports.",
        "Java Spring Boot sign-off engine serving multiple portals.",
        "REST APIs, microservices and reporting modules.",
        "AWS EventBridge (polling optimised) and SQS for event processing.",
      ],
      outcomes: [
        "AI report analysis turning 911 calls and CAD notes into operator feedback reports.",
        "Entire coaching React application brought to WCAG 2.1 compliance.",
        "Optimised AWS EventBridge polling and integrated SQS for event processing.",
      ],
      stack: ["Java", "Spring Boot", "React", "AWS EventBridge", "SQS", "REST"],
    },
  },
  {
    slug: "personai",
    name: "PersonAI",
    category: "Multi-agent AI planner · Client project",
    period: "Dec 2025 – Mar 2026",
    role: "Full Stack AI Engineer",
    problem: "Daily plans had to reflect each user's own tasks, notes and history, not generic AI output.",
    outcome: "Designed a 9-crew multi-agent pipeline running in parallel, with RAG and long-term memory per user.",
    tech: ["CrewAI", "LangChain", "FastAPI", "NestJS", "PostgreSQL"],
    approach:
      "Nine CrewAI crews running in parallel over RAG on each user's own data, with LLM-judge filtering and per-user schedulers.",
    diagram: [
      { title: "User data", items: ["Tasks", "Notes", "Uploaded images"] },
      { title: "AI layer", items: ["RAG and long-term memory", "9 CrewAI crews in parallel (FastAPI)", "Semantic dedup and LLM-judge filtering", "Traced in LangSmith"] },
      { title: "Platform", items: ["NestJS 11 API, PostgreSQL, Prisma", "BullMQ and Redis per-user schedulers"] },
      { title: "Output", items: ["Personalised daily plans", "Notifications"] },
    ],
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
    problem: "Wound images had to be analysed by AI and turned into a report for each patient, under HIPAA requirements.",
    outcome: "Led a product that uses AI to analyse wound images and generate per-patient reports, owning its architecture and HIPAA compliance approach.",
    tech: ["NestJS", "Next.js", "React Native"],
    approach:
      "AI analysis of each patient's wound images feeding an individual report, across a NestJS backend, Next.js web app and React Native mobile app designed around HIPAA requirements.",
    diagram: [
      { title: "Capture", items: ["Wound images", "React Native mobile app", "Next.js web app"] },
      { title: "Processing", items: ["NestJS backend", "AI image analysis"] },
      { title: "Output", items: ["Report for each patient"] },
    ],
    diagramNote: "Anonymized. Designed around HIPAA requirements for patient data.",
    details: {
      context:
        "An AI wound-detection product for a healthcare client. The client is not named here.",
      responsibilities:
        "Led the product as Technical Lead, owning the architecture and the compliance approach.",
      architecture: [
        "AI image analysis of each patient's wound images.",
        "A report generated for each patient from the analysis.",
        "NestJS backend, Next.js web app and React Native mobile app.",
        "Architecture designed around HIPAA requirements for patient data.",
      ],
      outcomes: [
        "AI wound-image analysis with an individual report for every patient.",
        "Owned the architecture and the approach to meeting HIPAA requirements.",
      ],
      stack: ["NestJS", "Next.js", "React Native", "AI image analysis"],
    },
  },
  {
    slug: "thriveplanet",
    name: "ThrivePlanet Commission Engine",
    category: "AI financial oversight · Client project",
    period: "SoftAims, 2026",
    role: "Engineer · security & code audit owner",
    problem: "Commissions had to be calculated across several countries, each with its own placement rules and tax treatment, with financial oversight across multiple domains.",
    outcome: "Built a multi-country commission engine with placement rules, per-country tax, an immutable ledger and AI analysis for financial oversight across multiple domains.",
    tech: ["Python", "NestJS", "Next.js", "AI analysis"],
    approach:
      "A placement-rules layer, a per-country tax layer and an immutable ledger, with AI analysis for financial oversight across domains.",
    details: {
      context: "ThrivePlanet's commission engine, calculating commissions across multiple countries and supporting financial oversight across multiple domains.",
      challenges: [
        "Applying placement rules consistently when calculating commissions.",
        "Handling tax differently for each country.",
        "Keeping a commission record that can't be altered after the fact.",
        "Giving oversight of the money flowing through several domains, not only individual payouts.",
      ],
      responsibilities: "Built the commission engine and owned its security and code audit.",
      architecture: [
        "Placement-rules layer that determines how commissions are assigned.",
        "Per-country tax layer applied to commission calculations.",
        "Immutable ledger for commission records.",
        "AI analysis for financial oversight across multiple domains.",
        "Python, NestJS backend and Next.js front end.",
      ],
      outcomes: [
        "Multi-country commission engine with placement rules, per-country tax and an immutable ledger.",
        "AI-assisted financial oversight across multiple domains.",
        "Owned the engine's security and code audit.",
      ],
      stack: ["Python", "NestJS", "Next.js", "AI analysis"],
    },
  },
  {
    slug: "pdfeditor",
    name: "PDFEditor",
    category: "PDF editing SaaS with AI search · Client project",
    period: "Jan 2024 – Oct 2024",
    role: "Senior Software Engineer · sole engineer",
    problem: "Users needed to edit, sign and fill PDFs in the browser, find what they need in their documents, and pay for it.",
    outcome: "Built the product alone from design to production, including AI search with RAG on Amazon Bedrock, subscriptions and checkout.",
    tech: ["Amazon Bedrock", "RAG", "Next.js", "NestJS", "Fabric.js"],
    approach:
      "RAG search on Amazon Bedrock and its vector database, a Fabric.js editor in the browser, and a load-balanced AWS setup with separate staging and production.",
    diagram: [
      { title: "Users", items: ["Upload and edit PDFs", "Search their documents"] },
      { title: "Application", items: ["Next.js and Fabric.js editor", "NestJS API with Prisma and Clerk", "AWS ALB across app servers, S3 storage"] },
      { title: "AI search", items: ["Amazon Bedrock", "RAG over a vector database"] },
      { title: "Outcomes", items: ["Edited, signed and filled PDFs", "AI search over document content", "Subscriptions and checkout"] },
    ],
    details: {
      context: "A cloud PDF editing and conversion SaaS with AI-powered search.",
      challenges: [
        "A full editor in the browser: text, annotation, signing, forms and page management on desktop and mobile.",
        "Letting users search their documents with AI, grounded in the documents' own content.",
        "Turning free users into paying customers, and keeping marketing attribution accurate.",
      ],
      responsibilities: "Only engineer on the product, from first design to production.",
      architecture: [
        "Next.js front end and NestJS API with Prisma and Clerk.",
        "AI search built with retrieval-augmented generation (RAG) on Amazon Bedrock, using Bedrock's vector database.",
        "AWS Application Load Balancer across app servers with health checks; S3 for files.",
        "Automated deployments with separate staging and production environments.",
      ],
      outcomes: [
        "AI-powered document search with RAG on Amazon Bedrock.",
        "Sign-up, subscription and checkout flows converting free users to paying customers.",
        "Google Ads conversion tracking and analytics, restoring lost ad attribution.",
      ],
      stack: ["Amazon Bedrock", "RAG", "Vector database", "Next.js", "NestJS", "Prisma", "Fabric.js", "Clerk", "AWS ALB", "EC2", "S3", "CI/CD"],
    },
  },
  {
    slug: "skillfacet",
    featured: false,
    name: "SkillFacet",
    category: "AI engineering workflow tool · Built for my team",
    period: "2026",
    role: "Creator",
    problem: "The team needed one repeatable way to take a feature brief to shipped, verified code with Claude Code across client projects.",
    outcome: "A desktop app that runs brief → spec → build → verify with Claude Code, plus 27 reusable skills installable with one command.",
    approach:
      "A feature-loop where each stage runs in its own sub-agent, with a deterministic compile gate before AI review and learnings fed back into the skills.",
    tech: ["Claude Code", "MCP", "Electron", "React", "TypeScript"],
    links: [
      { label: "GitHub", href: "https://github.com/Muhammad-uzair029/codeGem" },
      { label: "Skills site", href: "https://code-gem-eosin.vercel.app" },
      {
        label: "Article",
        href: "https://medium.com/@muhammaduzairse/my-ai-team-builds-and-fixes-client-apps-using-skills-i-wrote-without-burning-through-tokens-d8fb92ce4bfc",
      },
    ],
    image: {
      key: "skillfacet",
      alt: "SkillFacet hub: Claude Code skills, AI-engineering lessons and interview practice",
      caption: "SkillFacet's preview image, from the project's public repository.",
    },
    details: {
      context:
        "Built for my team, which builds and maintains several client products at once. SkillFacet is now a free hub with three parts: Claude Code skills installable with one command, 10 short AI-engineering lessons, and interview practice.",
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
];

export const moreProjects = [
  {
    name: "SkillFacet",
    note: "Desktop app built for my team that runs brief → spec → build → verify with Claude Code, plus 27 reusable skills installable with one command.",
    tech: "Claude Code · MCP · Electron · React · TypeScript",
    caseStudy: "skillfacet",
  },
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

export const featuredStudies = caseStudies.filter((study) => study.featured !== false);

export const findStudy = (slug) => caseStudies.find((study) => study.slug === slug);
