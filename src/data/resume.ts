export const profile = {
  name: "Ashutosh Akkole",
  role: "Software Engineer",
  location: "Pune, India",
  tagline:
    "I build distributed backend systems — streaming pipelines, query engines and AI agents — in Go and Java.",
  summary:
    "Software Engineer with nearly 4 years at LogicMonitor, building the backend of a SaaS observability platform. I've built a Kafka-based log ingestion pipeline in Go and re-architected the LMQL query engine in Java and Spring Boot, and I've shipped LLM-powered features on top of both. I like concurrency, performance tuning, and tracking production bugs down to their root cause.",
  email: "akkoleashutosh01@gmail.com",
  phone: "+91 93072 84399",
  phoneHref: "tel:+919307284399",
  resumeUrl:
    "https://drive.google.com/file/d/1swsvRqG7Wj4xnca7OyOzvGKEK95R_1LX/view",
  socials: [
    { label: "GitHub", href: "https://github.com/AshutoshAkkole" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ashutosh-akkole/" },
    { label: "X", href: "https://www.x.com/Ashu1292574" },
  ],
};

export const metrics = [
  { value: "10K+", label: "events/sec through the Go + Kafka log pipeline" },
  { value: "35%", label: "faster production queries from LMQL optimizer passes" },
  { value: "72%", label: "better MTTR with Z-score anomaly detection" },
  { value: "60–70%", label: "of repetitive support issues resolved by a RAG bot" },
];

export type WorkGroup = {
  label: string;
  points: string[];
};

export type Job = {
  company: string;
  blurb: string;
  location: string;
  period: string;
  titles: { title: string; period: string }[];
  groups: WorkGroup[];
  stack: string[];
};

export const experience: Job[] = [
  {
    company: "LogicMonitor",
    blurb: "SaaS observability & infrastructure monitoring platform",
    location: "Pune, India",
    period: "Apr 2023 — Present",
    titles: [
      { title: "Software Engineer", period: "2026 — Present" },
      { title: "Associate Software Engineer", period: "2023 — 2025" },
    ],
    groups: [
      {
        label: "Log ingestion · Go",
        points: [
          "Built and tuned a distributed log ingestion pipeline in Go on Apache Kafka that sustains 10K+ events/sec within latency targets.",
          "Developed Go REST microservices (Gorilla Mux) for log ingestion, metadata enrichment, anomaly detection and telemetry export, with goroutine worker pools for concurrent processing.",
          "Made event processing idempotent and added caching to stop duplicate work, improving pipeline performance by up to 30%.",
          "Added buffer flushing on time and memory thresholds to cap memory use and prevent OOM crashes, making log writes more reliable.",
        ],
      },
      {
        label: "Query engine · Java",
        points: [
          "Re-architected LMQL (LogicMonitor Query Language) services in Java into decoupled, service-oriented query-processing components, reducing cloud infrastructure overhead by 15%.",
          "Built query optimizer passes that eliminate redundant data scans and rewrite execution plans, improving production query response times by 35%.",
          "Designed the LMQL Phase 2 execution engine on a TreeNode-based processing model, streamlining telemetry evaluation and DTO mapping across Spring Boot microservices.",
          "Added concurrent execution to the TSDB data-matrix engine with ExecutorService thread pools, increasing concurrent query throughput by 25%.",
        ],
      },
      {
        label: "Reliability, data & AI",
        points: [
          "Diagnosed memory leaks, thread-safety bugs, data inconsistencies and distributed-system failures in production; optimized PostgreSQL schemas and MySQL batch writes and indexes.",
          "Delivered Top-K resource ranking and Z-score anomaly detection workflows (LM Lens 2.0) with REST APIs and dashboards, improving customer MTTR by 72%.",
          "Built a RAG-based support chatbot integrated with Jira that resolves 60–70% of repetitive customer issues.",
        ],
      },
      {
        label: "Full-stack",
        points: [
          "Owned the React/TypeScript side of features end to end: a config-driven reporting engine that cut report development time by 50%, and gzip compression served through S3/CloudFront that shrank the production bundle by 70%.",
        ],
      },
    ],
    stack: [
      "Go",
      "Java",
      "Spring Boot",
      "Kafka",
      "PostgreSQL",
      "MySQL",
      "Redis",
      "Docker",
      "Kubernetes",
      "AWS",
    ],
  },
  {
    company: "UVXcel Technologies",
    blurb: "Software solutions",
    location: "Pune, India",
    period: "Jan 2023 — Apr 2023",
    titles: [{ title: "Software Developer Intern", period: "Jan — Apr 2023" }],
    groups: [
      {
        label: "ERP platform",
        points: [
          "Built and tested REST APIs and database schemas for modular ERP applications.",
        ],
      },
    ],
    stack: ["REST APIs", "SQL", "Express.js"],
  },
];

export const highlights = [
  {
    title: "Kafka log ingestion pipeline",
    tag: "Go · Streaming",
    body: "Go services on Kafka that ingest, enrich and export logs with goroutine worker pools, idempotent processing, and memory-bounded buffer flushing so a burst can't OOM the pipeline.",
    result: "10K+ events/sec",
  },
  {
    title: "LMQL query engine",
    tag: "Java · Spring Boot",
    body: "Split a monolithic query service into decoupled processing components, then added optimizer passes that rewrite execution plans and remove redundant scans.",
    result: "−35% query latency",
  },
  {
    title: "Concurrent TSDB execution",
    tag: "Java · Concurrency",
    body: "Parallelised the time-series data-matrix engine with ExecutorService thread pools, and fixed the thread-safety issues that showed up under real production load.",
    result: "+25% query throughput",
  },
  {
    title: "RAG support agent",
    tag: "AI · LLMs",
    body: "A retrieval-augmented chatbot grounded in past tickets and docs and wired into Jira. It handles the repetitive questions so engineers can focus on the hard ones.",
    result: "60–70% issues auto-resolved",
  },
];

export const projects = [
  {
    title: "Chess for Humans",
    subtitle: "Rating-aware game analysis",
    body: [
      "Pairs Stockfish evaluations with Maia's rating-specific move predictions to find lines a player at a given rating would realistically play, not just the engine's best move.",
      "An AI agent calls Stockfish and Maia as tools to explain each mistake in plain language and builds a practice repertoire from the player's own games. A goroutine worker pool runs the engines.",
    ],
    stack: [
      "Go",
      "Gin",
      "LangChainGo",
      "Stockfish",
      "Maia",
      "PostgreSQL",
      "Redis",
      "Kafka",
    ],
  },
  {
    title: "Inventory & Order Management",
    subtitle: "Microservices at read-heavy scale",
    body: [
      "Order and inventory microservices that serve 1M+ order reads/day using Redis read-through caching, PostgreSQL read replicas and index-backed queries.",
      "Optimistic locking on stock updates prevents overselling, and services stay in sync through Kafka events.",
    ],
    stack: ["Go", "gRPC", "PostgreSQL", "Redis", "Kafka", "Docker"],
  },
];

export const skills = [
  {
    group: "Languages",
    items: ["Go", "Java", "SQL", "Python", "TypeScript"],
  },
  {
    group: "Frameworks",
    items: [
      "Spring Boot",
      "Spring Data JPA",
      "Spring Security",
      "Hibernate",
      "Gin",
      "Gorilla Mux",
      "gRPC",
      "Protocol Buffers",
      "GORM",
    ],
  },
  {
    group: "Data & Messaging",
    items: [
      "Apache Kafka",
      "PostgreSQL",
      "MySQL",
      "Redis",
      "MongoDB",
      "Time-series DBs",
    ],
  },
  {
    group: "Cloud & DevOps",
    items: ["AWS", "Docker", "Kubernetes", "CI/CD", "Linux", "Gradle", "Maven"],
  },
  {
    group: "AI & Agents",
    items: [
      "LLM APIs (OpenAI, Claude)",
      "RAG",
      "Tool calling",
      "MCP",
      "Spring AI",
      "LangChain4j",
      "LangChainGo",
      "Vector search",
    ],
  },
  {
    group: "Testing",
    items: ["JUnit", "Mockito", "Testify", "Jest"],
  },
  {
    group: "Concepts",
    items: [
      "Distributed systems",
      "Microservices",
      "Concurrency",
      "LLD / HLD",
      "Design patterns",
      "DSA",
    ],
  },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Micro-frontends"],
  },
];

export const education = {
  degree: "B.Tech in Computer Engineering",
  school: "Vishwakarma Institute of Technology, Pune",
  period: "2019 — 2023",
  detail: "CGPA 8.38 / 10",
};

export const certifications = [
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services" },
];

export const achievements = [
  { name: "450+ problems solved", issuer: "LeetCode · competitive coding" },
];
