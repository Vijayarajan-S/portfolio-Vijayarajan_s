export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Certifications", href: "#certifications" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" },
];

export const heroStats = [
  { value: 1, suffix: "+", label: "Years Experience" },
  { value: 500, suffix: "K+", label: "Records Processed Daily" },
  { value: 15, suffix: "+", label: "KPI Dashboards Delivered" },
  { value: 40, suffix: "%", label: "Reporting Latency Reduction" },
];

export const experience = [
  {
    company: "Digitsthra Creative Analytics",
    role: "Data Engineer / Analyst",
    period: "Jan 2026 - Present",
    summary:
      "Engineered real-time telemetry analytics pipelines, lakehouse ETL workflows, executive dashboards, and GPT-4o-powered insight systems for fleet, battery, and DTC investigation domains.",
    highlights: [
      "Engineered real-time telemetry analytics pipelines processing 500K+ fleet records per day using Python, SQL, ClickHouse, Apache Kafka, and PySpark.",
      "Architected Bronze, Silver, and Gold ETL/ELT workflows with strong data quality, lineage, and scalability controls.",
      "Designed and delivered 15+ KPI dashboards in Power BI and Apache Superset for fleet monitoring, battery analytics, DTC investigation, and executive reporting.",
      "Optimized SQL analytics systems and dashboard refresh pipelines to reduce end-to-end reporting latency by 40%.",
      "Integrated Azure OpenAI GPT-4o for NLP-driven query generation, telemetry report automation, and intelligent operational insights.",
      "Built RBAC and row-level security for secure multi-tenant analytics and partnered with cross-functional stakeholders on production delivery.",
    ],
  },
  {
    company: "Digitsthra Creative Analytics",
    role: "Data Science Intern",
    period: "Oct 2025 - Dec 2025",
    summary:
      "Supported analytics reporting, anomaly detection, and predictive modelling work by transforming operational records into validated datasets, business dashboards, and decision-ready insights.",
    highlights: [
      "Processed and validated 100K+ operational records using Python, Pandas, and SQL for analytics reporting and data quality workflows.",
      "Built interactive Power BI dashboards and KPI reporting systems for real-time operational analytics and business visibility.",
      "Applied Scikit-learn models and Bayesian analytics for predictive modelling, anomaly detection, and synthetic data generation.",
      "Transformed raw operational data into polished insight-ready reports through data wrangling, feature engineering, and analytical storytelling.",
    ],
  },
  {
    company: "GUVI Geek Networks (IITM Incubated)",
    role: "Data Science & Engineering Intern",
    period: "Jun 2025 - Sep 2025",
    summary:
      "Built applied AI and data engineering products across computer vision, RAG, AWS-based ETL, and analytics dashboards with a focus on production-style workflows.",
    highlights: [
      "Developed an end-to-end Brand Event Detection and Analytics platform using GroundingDINO and EasyOCR with PostgreSQL and Pinecone-backed metadata search.",
      "Built a production-grade RAG Research Paper Chatbot using LangChain, Pinecone, and HuggingFace with chunking, embeddings, and context validation.",
      "Designed batch ETL pipelines, automated validation scripts, and reporting utilities using Python, SQL, and Pandas with outputs deployed to AWS S3.",
      "Created a Streamlit analytics dashboard with integrated RAG-powered Q and A using PostgreSQL and Pinecone vector embeddings.",
    ],
  },
];

export const skillGroups = [
  {
    title: "Data Engineering",
    summary: "Streaming, orchestration, data modeling, and warehouse-oriented platform design.",
    items: [
      "Apache Kafka",
      "Apache Airflow",
      "PySpark",
      "ETL / ELT",
      "Medallion Architecture",
      "Data Warehousing",
    ],
  },
  {
    title: "Programming",
    summary: "Primary languages for pipeline logic, analytics, and service integration.",
    items: ["Python", "SQL", "Java"],
  },
  {
    title: "Databases",
    summary: "Operational and analytical stores used across platform and AI projects.",
    items: ["ClickHouse", "PostgreSQL", "MySQL", "Pinecone"],
  },
  {
    title: "Analytics",
    summary: "Executive reporting, KPI delivery, and stakeholder-facing visibility layers.",
    items: ["Power BI", "Apache Superset", "KPI Reporting", "Data Visualization"],
  },
  {
    title: "AI & GenAI",
    summary: "Retrieval, prompting, model integration, and document intelligence workflows.",
    items: [
      "LangChain",
      "Azure OpenAI",
      "GPT-4o",
      "RAG",
      "Pinecone",
      "HuggingFace",
      "NLP",
    ],
  },
  {
    title: "Cloud & DevOps",
    summary: "Deployment, containers, collaboration, and interface delivery for production systems.",
    items: ["AWS", "Docker", "GitHub", "REST APIs"],
  },
];

export const projects = [
  {
    category: "Real-Time Analytics",
    title: "Fleet Telemetry Analytics Platform",
    metric: "500K+ records/day",
    description:
      "Real-time vehicle monitoring system processing 500K+ telemetry records per day using Kafka, PySpark, ClickHouse, Airflow, and Power BI.",
    stack: ["Kafka", "PySpark", "ClickHouse", "Airflow", "Power BI"],
    architecture: ["Ingest", "Stream", "Model", "Serve", "Alert"],
  },
  {
    category: "Generative AI",
    title: "Research Paper Chatbot",
    metric: "RAG document assistant",
    description:
      "RAG-powered document assistant using LangChain, Pinecone, HuggingFace, and Streamlit for semantic search and conversational research workflows.",
    stack: ["LangChain", "Pinecone", "HuggingFace", "Streamlit"],
    architecture: ["Ingest PDFs", "Chunk", "Embed", "Retrieve", "Respond"],
  },
  {
    category: "Computer Vision",
    title: "Brand Event Detection System",
    metric: "Logo + OCR tracking",
    description:
      "Sports logo detection system using GroundingDINO and EasyOCR with vector search capabilities for searchable brand intelligence.",
    stack: ["GroundingDINO", "EasyOCR", "PostgreSQL", "Pinecone"],
    architecture: ["Detect", "Extract", "Index", "Search", "Report"],
  },
  {
    category: "AI Copilot",
    title: "AI Fleet Analytics Copilot",
    metric: "GPT-4o reporting",
    description:
      "GPT-4o powered analytics assistant for telemetry data exploration and report generation using Azure OpenAI, LangChain, and Python services.",
    stack: ["Azure OpenAI", "LangChain", "Python"],
    architecture: ["Query", "Ground", "Generate", "Summarize", "Share"],
  },
];

export const certifications = [
  {
    issuer: "GUVI",
    title: "Data Science and Engineering Program",
    description:
      "Applied program work spanning machine learning, data pipelines, experimentation, and production-oriented analytics projects.",
  },
  {
    issuer: "Cloud",
    title: "Cloud and Data Engineering Certifications",
    description:
      "Hands-on exposure to cloud-native storage, ETL services, deployment fundamentals, and scalable data processing workflows.",
  },
  {
    issuer: "Technical",
    title: "Relevant Technical Certifications",
    description:
      "Focused learning in AI workflows, analytics tooling, engineering fundamentals, and modern software delivery practices.",
  },
];

export const contactDetails = [
  {
    label: "Email",
    value: "vijayjaga0007@gmail.com",
    href: "mailto:vijayjaga0007@gmail.com",
    external: false,
  },
  {
    label: "LinkedIn",
    value: "LinkedIn profile",
    href: "https://www.linkedin.com/in/vijayarajan-selvam-62b31225a/",
    external: true,
  },
  {
    label: "GitHub",
    value: "github.com/Vijayarajan-S",
    href: "https://github.com/Vijayarajan-S",
    external: true,
  },
];

export const profileLinks = [
  { label: "GitHub", href: "https://github.com/Vijayarajan-S" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/vijayarajan-selvam-62b31225a/" },
  { label: "Email", href: "mailto:vijayjaga0007@gmail.com" },
];