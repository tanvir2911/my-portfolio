/**
 * Central content model for the portfolio.
 * Every section renders from this file, so copy edits happen in one place.
 */

export type NavItem = {
  label: string;
  href: string;
};

export const navItems: NavItem[] = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export const profile = {
  name: "Md. Mozammel Hossain",
  shortName: "Mozammel",
  role: "Backend Engineer",
  tagline: "Islamic Core Banking & Fintech",
  location: "Dhaka, Bangladesh",
  email: "hossainmozammel27@gmail.com",
  phone: "+880 167 612 9802",
  github: "https://github.com/tanvir2911",
  linkedin: "https://linkedin.com/in/md-mozammel-hossain-356376137/",
  portfolio: "https://dinq.me/e/mozammel",
} as const;

export const heroStats = [
  { value: "8", label: "Production banking modules owned" },
  { value: "200+", label: "DSA problems solved" },
  { value: "6", label: "Banks running on my modules" },
  { value: "78", label: "Public repositories" },
] as const;

export const heroMarquee = [
  "Java",
  "Spring Boot",
  "Kafka",
  "Kubernetes",
  "Oracle",
  "Microservices",
  "CQRS",
  "Agentic AI",
  "MCP",
  "RAG",
  "Redis",
  "Observability",
] as const;

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  stack: string[];
  description: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  link?: { label: string; href: string };
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "bankingops-agent",
    title: "BankingOps Agent",
    kicker: "Agentic incident triage for core banking",
    stack: [
      "Java",
      "Spring Boot",
      "Kafka",
      "Python",
      "Claude Agent SDK",
      "MCP",
      "PostgreSQL + pgvector",
      "Redis",
      "Next.js",
      "Docker",
      "Kubernetes",
    ],
    description:
      "An agentic operations platform that triages real core-banking incidents — failed end-of-day batches, duplicate-posting risk, ledger imbalance, slow-query regression — by orchestrating specialised subagents over Kafka events, Oracle ledger data, logs, APM metrics and runbooks.",
    highlights: [
      "A 12-tool MCP server with least-privilege enforcement: read-only by default, write operations gated behind approval tokens and dry-run.",
      "A 120-task golden evaluation set plus a 30-task held-out split, measuring task success, defect precision/recall, citation accuracy and abstention rate.",
      "Saga, outbox, CQRS, strangler-fig, circuit-breaker and cache-aside applied across the backend, documented in twelve architecture decision records.",
    ],
    metrics: [
      { label: "MCP tools", value: "12" },
      { label: "Eval tasks", value: "150" },
      { label: "ADRs", value: "12" },
    ],
    featured: true,
  },
  {
    slug: "code-review-agent",
    title: "Agentic Code Review & Refactor Assistant",
    kicker: "Autonomous refactoring with human approval gates",
    stack: ["Python", "FastAPI", "LangGraph", "MCP", "LLM APIs", "Docker"],
    description:
      "An agentic workflow that reviews pull requests, plans multi-file refactors, and executes them through a tool-calling loop with explicit human-approval gates and branch-only writes.",
    highlights: [
      "Retrieval-augmented context over repository history, coding standards and prior review comments, so the agent reasons with org-specific conventions.",
      "Structured evaluation and guardrail layers — golden-dataset metrics, per-run cost and token budgets, and test-passing enforcement before any change is proposed.",
    ],
    metrics: [
      { label: "Write policy", value: "Branch-only" },
      { label: "Approval", value: "Mandatory" },
    ],
    featured: true,
  },
  {
    slug: "nextjs-dashboard",
    title: "Next.js Dashboard",
    kicker: "Production-grade admin console",
    stack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Framer Motion", "NextAuth"],
    description:
      "A production-grade dashboard with animated statistics, CRUD workflows, optimistic loading and error states, and full authentication with protected routes.",
    highlights: [
      "Optimistic UI with explicit error recovery on every mutating workflow.",
      "Protected routes and session handling wired end to end.",
    ],
    metrics: [
      { label: "Auth", value: "NextAuth" },
      { label: "Type safety", value: "Strict TS" },
    ],
  },
  {
    slug: "multimodal-study-companion",
    title: "Multimodal Study Companion",
    kicker: "Lecture media to revision-ready content",
    stack: ["Python", "Streamlit", "Gemini API", "Whisper"],
    description:
      "An application that ingests lecture images and audio to generate structured notes, searchable transcripts, and auto-generated quizzes, turning raw class material into revision-ready study content.",
    highlights: [
      "Pipeline spans vision extraction, transcription, chunking and quiz generation.",
      "Searchable transcripts with structure preserved across modalities.",
    ],
    metrics: [
      { label: "Modalities", value: "Image + Audio" },
    ],
  },
  {
    slug: "note-quiz-generator",
    title: "Note & Quiz Generator",
    kicker: "Gemini-powered study tool — live deployment",
    stack: ["Python", "Streamlit", "Google Gemini API", "gTTS", "Pillow"],
    description:
      "A deployed web application that turns photographs of handwritten notes into Bangla-language summaries, spoken audio and quizzes with automatic answer keys, at three difficulty levels.",
    highlights: [
      "Shipped as a live Streamlit deployment with a public demo URL and documented setup, structure and licence — not a tutorial exercise.",
      "API keys held outside version control via environment configuration.",
    ],
    metrics: [
      { label: "Difficulty levels", value: "3" },
      { label: "Status", value: "Live" },
    ],
    link: {
      label: "Open the demo",
      href: "https://note-generator-q.streamlit.app",
    },
  },
];

export type ExperienceRole = {
  company: string;
  title: string;
  period: string;
  location: string;
  blurb: string;
  stack: string[];
  achievements: string[];
};

export const experience: ExperienceRole[] = [
  {
    company: "Millennium Information Solution Ltd.",
    title: "Assistant Software Engineer — Islamic Core Banking (Ababil NG)",
    period: "Dec 2025 – Present",
    location: "Dhaka, Bangladesh",
    blurb:
      "A 25-year-old ISO 9001:2015 software company specialising in Shariah-compliant Islamic core banking. Ababil is a ground-up platform on Java microservices meeting Central Bank regulations, deployed at NCC Bank, Prime Bank, The City Bank, Social Islami Bank, Al Arafah Islami Bank and Union Bank.",
    stack: ["Java", "Spring Boot", "Angular (PrimeNG)", "Apache Kafka", "Oracle", "Docker", "Kubernetes", "CQRS"],
    achievements: [
      "Own and operate 8 production banking modules — Customer, Deposit, Cheque Requisition, Cash, Remittance, General Ledger, Batch Transaction and Post-Dated Cheque — as independently deployable Spring Boot microservices serving millions of end users across multiple banking tenants.",
      "Designed idempotent money-movement posting logic for deposits, remittances, cheque handling and PDC workflows, guaranteeing that retries, network timeouts and broker redelivery can never produce a duplicate credit or debit.",
      "Implemented an Apache Kafka event backbone for ledger, batch transaction and notification flows, decoupling synchronous writes from high-volume batch workloads while preserving per-account ordering.",
      "Engineered the General Ledger with double-entry posting, configurable chart-of-accounts mapping, and automated trial-balance and reconciliation jobs.",
      "Hardened sensitive banking operations with Spring Security, JWT and granular role/permission authorization, backed by audit-trail logging of every state transition.",
      "Eliminated batch-window failures by isolating end-of-day processing behind Kafka consumers with retry-with-backoff, dead-letter routing and idempotent replay.",
      "Optimized Oracle access with targeted indexing, query-plan analysis and read/write separation for reporting queries, reducing end-of-day latency and lock contention.",
      "Containerized and deployed on Kubernetes with Docker images, CI/CD through GitHub Actions, and automated rolling deployments across SIT/UAT/Production.",
      "Instrumented services with structured logging, Micrometer metrics and distributed tracing, so a production incident localises to a single downstream dependency.",
    ],
  },
  {
    company: "Computer Network Systems Ltd.",
    title: "Assistant Programmer — Government & Enterprise Platforms",
    period: "Jun 2024 – Dec 2025",
    location: "Dhaka, Bangladesh",
    blurb:
      "Delivered learning-operations, government ERP and multi-site management platforms for enterprise and public-sector clients.",
    stack: ["Java", "Spring Boot", "Vue.js 3", "React", "Node.js", "Express.js", "MySQL", "PostgreSQL"],
    achievements: [
      "Built the Budget module for Cognota LearnOps, used by 200+ teams to plan, allocate and track budgets across 500+ programs and projects — improving budget accuracy by 35% and cutting overspending incidents by 25%.",
      "Delivered the RAISE ERP for the Ministry of Expatriates' Welfare and Overseas Employment, processing 10,000+ applications per month — cutting processing discrepancies by 45% across 20+ moderator workflows.",
      "Developed the Garage Management System deployed across 5+ facilities in 3 cities, covering booking, slot scheduling, service tracking, payments, approvals, activity logs and real-time chat — reducing scheduling errors by 30%.",
      "Owned feature delivery and defect triage across the React and Express.js LearnOps stack, including schema design, REST API design and cross-team integration.",
      "Partnered with client stakeholders for requirement gathering, UAT cycles and production release sign-off on regulated government systems.",
    ],
  },
];

export type SkillGroup = {
  title: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    items: ["Java 8/11/17", "Go", "Python", "TypeScript", "JavaScript ES6+", "C", "C++", "SQL", "Dart"],
  },
  {
    title: "Backend & APIs",
    items: [
      "Spring Boot",
      "Spring Data / JPA",
      "REST & GraphQL design",
      "Microservices",
      "CQRS",
      "Domain-driven design",
      "Node.js",
      "NestJS",
      "Express.js",
    ],
  },
  {
    title: "JVM & Concurrency",
    items: [
      "Heap & stack memory model",
      "GC tuning (G1, ZGC)",
      "ClassLoader hierarchy",
      "JIT & profiling (JFR)",
      "ExecutorService",
      "CompletableFuture",
      "Virtual threads",
      "Reactive Streams",
    ],
  },
  {
    title: "Data & Messaging",
    items: [
      "MySQL",
      "PostgreSQL",
      "Oracle",
      "MongoDB",
      "Indexing & query plans",
      "Isolation levels",
      "Deadlock resolution",
      "Sharding",
      "Kafka",
      "Outbox pattern",
      "Saga pattern",
      "Dead-letter queues",
    ],
  },
  {
    title: "Resilience & Security",
    items: [
      "API Gateway",
      "Circuit breaker & bulkhead",
      "Retry with backoff",
      "Rate limiting",
      "Idempotency keys",
      "Distributed tracing",
      "Spring Security / JWT",
      "OAuth 2.0 & OIDC",
      "RBAC / ABAC",
      "mTLS",
      "OWASP Top 10",
      "Audit trails",
    ],
  },
  {
    title: "AI & Agentic",
    items: [
      "LLM application development",
      "Agentic workflows",
      "Tool & function calling",
      "MCP",
      "RAG pipelines",
      "Vector databases",
      "Prompt engineering",
      "LLM evaluation",
      "Guardrails",
      "Cost & latency optimisation",
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      "Docker",
      "Kubernetes",
      "Helm",
      "GitHub Actions",
      "Jenkins",
      "CI/CD",
      "AWS (EC2, S3, RDS, Lambda)",
      "Nginx",
      "Linux",
    ],
  },
  {
    title: "Observability & Testing",
    items: [
      "SLF4J & Logback",
      "Micrometer",
      "Prometheus",
      "Grafana",
      "OpenTelemetry",
      "SLI / SLO definition",
      "JUnit 5",
      "Mockito",
      "Testcontainers",
      "SonarQube",
    ],
  },
];

export const principles = [
  {
    title: "Money movement must be idempotent",
    body: "A retried debit that posts twice corrupts a customer balance and is unrecoverable without manual intervention. Every write path in a banking system is designed around that one fact.",
  },
  {
    title: "Make the failure path the happy path",
    body: "Batches behind Kafka consumers with retry, dead-letter routing and idempotent replay turn brittle nightly jobs into recoverable, observable pipelines.",
  },
  {
    title: "Measure, do not assume",
    body: "An agent that can act without a golden dataset and a cost budget is an unpredictable liability. Evaluation belongs in CI, not in a notebook.",
  },
] as const;

export const education = [
  {
    degree: "MSc, Soil Science",
    school: "University of Chittagong",
    period: "Jan 2019 – Dec 2020",
    score: "CGPA 3.09 / 4.00",
  },
  {
    degree: "BSc, Soil Science",
    school: "University of Chittagong",
    period: "Jan 2015 – Dec 2018",
    score: "CGPA 3.08 / 4.00",
  },
] as const;

export const certification = {
  title: "Diploma in Enterprise Systems Analysis & Design",
  issuer: "IsDB-BISEW",
  detail:
    "1+ year of professional training across large-scale web, desktop and mobile development — Java EE, Spring Boot, Android, Flutter, Oracle, Angular, UML.",
} as const;

export const faqs = [
  {
    q: "What do you actually own in production?",
    a: "Eight independently deployable Spring Boot banking modules — Customer, Deposit, Cheque Requisition, Cash, Remittance, General Ledger, Batch Transaction and Post-Dated Cheque — running across six banks in Bangladesh. That includes the idempotent posting logic, the Kafka event backbone and the General Ledger itself.",
  },
  {
    q: "How do you prevent duplicate money movement?",
    a: "Idempotency keys plus a transactional outbox. The business operation and its event are committed together, so a retried request, a network timeout or a broker redelivery resolves to the same single posting instead of a second one.",
  },
  {
    q: "How do you know an agentic system actually works?",
    a: "A golden evaluation set with a held-out split, measuring task success rate, defect precision and recall, citation accuracy and abstention rate — wired into CI as a regression gate that fails the build on a success drop or a cost increase.",
  },
  {
    q: "Why a career pivot into engineering?",
    a: "MSc in Soil Science with a 3.09 CGPA. The pivot came through a structured enterprise-systems program, and the graduate-level analytical rigour transferred directly into production financial systems.",
  },
] as const;
