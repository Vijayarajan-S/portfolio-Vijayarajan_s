import Image from "next/image";

import { AnimatedCounter } from "@/components/animated-counter";
import { MobileNav } from "@/components/mobile-nav";
import { ParticleField } from "@/components/particle-field";
import { PipelineDiagram } from "@/components/pipeline-diagram";
import { Reveal } from "@/components/reveal";
import { getFeaturedRepos } from "@/lib/github";
import {
  certifications,
  contactDetails,
  experience,
  heroStats,
  navItems,
  profileLinks,
  projects,
  skillGroups,
} from "@/lib/site-data";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Vijayarajan S",
  jobTitle: "Data & AI Engineer",
  email: "mailto:vijayjaga0007@gmail.com",
  url: "https://github.com/Vijayarajan-S",
  sameAs: profileLinks.map((profile) => profile.href),
  knowsAbout: [
    "Data Engineering",
    "Analytics Engineering",
    "Generative AI",
    "Kafka",
    "Power BI",
    "LangChain",
    "Azure OpenAI",
  ],
};

export default async function Home() {
  const repos = await getFeaturedRepos();
  const year = new Date().getFullYear();

  return (
    <main className="relative flex-1 pb-16 text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      <ParticleField />

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[rgba(5,10,22,0.74)] backdrop-blur-xl">
        <div className="section-shell flex h-20 items-center justify-between gap-6">
          <a href="#home" className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 font-mono text-sm tracking-[0.24em] text-primary">
              VS
            </span>
            <div>
              <p className="font-display text-lg font-semibold tracking-tight text-white">
                Vijayarajan S
              </p>
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-muted">
                Data and AI Engineer
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono text-xs uppercase tracking-[0.2em] text-muted transition hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="/Vijayarajan_CV.pdf"
              download
              className="rounded-full border border-white/10 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-white transition hover:border-primary/40 hover:bg-primary/10"
            >
              Download Resume
            </a>
            <a
              href="#contact"
              className="rounded-full bg-white px-5 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-slate-950 transition hover:bg-primary hover:text-slate-950"
            >
              Contact Me
            </a>
          </div>

          <MobileNav items={navItems} />
        </div>
      </header>

      <section id="home" className="relative overflow-hidden pt-16">
        <div className="section-shell grid items-center gap-10 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-28">
          <Reveal>
            <div className="space-y-8">
              <span className="eyebrow">Available for opportunities</span>

              <div className="space-y-6">
                <p className="font-mono text-xs uppercase tracking-[0.28em] text-secondary">
                  Vijayarajan S
                </p>
                <h1 className="max-w-4xl font-display text-5xl font-bold leading-[0.95] tracking-[-0.05em] text-white sm:text-6xl xl:text-7xl">
                  <span className="headline-gradient">
                    Data &amp; AI Engineer
                  </span>
                  <br />
                  shipping platforms that move from ingestion to insight.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-muted sm:text-xl">
                  Building Real-Time Data Platforms, ETL Pipelines, Analytics Systems, and GenAI Applications.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-primary via-sky-400 to-secondary px-7 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-slate-950 transition hover:-translate-y-0.5 hover:shadow-[0_18px_45px_rgba(59,130,246,0.28)]"
                >
                  View Projects
                </a>
                <a
                  href="/Vijayarajan_CV.pdf"
                  download
                  className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/5 px-7 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-white transition hover:border-secondary/50 hover:bg-secondary/10"
                >
                  Download Resume
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full border border-white/10 px-7 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-muted transition hover:border-accent/50 hover:text-white"
                >
                  Contact Me
                </a>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {heroStats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className="glass-panel-soft rounded-[1.5rem] p-5"
                    style={{ animationDelay: `${index * 120}ms` }}
                  >
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      className="font-display text-4xl font-bold tracking-[-0.04em] text-white"
                    />
                    <p className="mt-3 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-muted">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="glass-panel surface-outline rounded-[2rem] p-6 sm:p-8">
              <div className="mb-8 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.24em] text-secondary">
                    Architecture Snapshot
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.04em] text-white">
                    Lakehouse and copilots, wired for decision speed.
                  </h2>
                </div>
                <div className="rounded-full border border-white/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-primary">
                  24/7 data flow
                </div>
              </div>

              <PipelineDiagram />

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-[1.3rem] border border-white/10 bg-white/5 p-4">
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-secondary">
                    Streaming
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    Kafka pipelines processing telemetry, business events, and operational feeds in real time.
                  </p>
                </div>
                <div className="rounded-[1.3rem] border border-white/10 bg-white/5 p-4">
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-primary">
                    Analytics
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    Power BI and Superset delivery layers tuned for stakeholder KPIs and governed access.
                  </p>
                </div>
                <div className="rounded-[1.3rem] border border-white/10 bg-white/5 p-4">
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-accent">
                    GenAI
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    Azure OpenAI and LangChain copilots converting raw metrics into contextual insights.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="about" className="py-14 sm:py-20">
        <div className="section-shell grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <div className="glass-panel rounded-[2rem] p-8">
              <span className="eyebrow">About</span>
              <h2 className="mt-6 max-w-xl font-display text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
                Engineering the full path from raw signal to trusted decisions.
              </h2>
              <div className="mt-6 space-y-4 text-base leading-8 text-muted sm:text-lg">
                <p>
                  Results-driven Data &amp; AI Engineer with 1+ year of experience architecting scalable ETL and ELT pipelines, real-time telemetry analytics platforms, and GenAI-powered business intelligence systems.
                </p>
                <p>
                  Hands-on across Python, SQL, ClickHouse, Apache Kafka, Apache Airflow, PySpark, Power BI, Azure OpenAI GPT-4o, LangChain, Pinecone, NLP, anomaly detection, and computer vision, with a strong focus on reliable architecture and measurable business outcomes.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  "Data Engineering",
                  "Analytics Engineering",
                  "GenAI Development",
                  "Real-Time Processing",
                  "Business Intelligence",
                  "Cloud Solutions",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/6 px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "Data foundations",
                  detail:
                    "Real-time ingestion, ETL and ELT orchestration, Medallion Architecture, and warehouse-first modeling.",
                },
                {
                  title: "Analytics delivery",
                  detail:
                    "Power BI, Apache Superset, KPI frameworks, and executive reporting tuned for low-latency decision loops.",
                },
                {
                  title: "AI systems",
                  detail:
                    "RAG, GPT-4o workflows, document assistants, and applied NLP systems grounded in enterprise data.",
                },
                {
                  title: "Platform rigor",
                  detail:
                    "RBAC, row-level security, observability, and production-minded interfaces that stakeholders actually use.",
                },
              ].map((item) => (
                <div key={item.title} className="glass-panel-soft rounded-[1.6rem] p-6">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-secondary">
                    {item.title}
                  </p>
                  <p className="mt-4 text-base leading-7 text-muted">{item.detail}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="experience" className="py-14 sm:py-20">
        <div className="section-shell">
          <Reveal>
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="eyebrow">Experience</span>
                <h2 className="mt-5 font-display text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
                  Career journey across analytics, engineering, and applied AI.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-muted">
                A timeline of roles and high-impact project work spanning real-time data systems, dashboard delivery, predictive analytics, and GenAI prototypes.
              </p>
            </div>
          </Reveal>

          <div className="space-y-5">
            {experience.map((item, index) => (
              <Reveal key={item.role} delay={index * 0.08}>
                <article className="glass-panel relative rounded-[2rem] p-7 pl-12 sm:p-8 sm:pl-16">
                  <span className="timeline-line" aria-hidden="true" />
                  <span className="timeline-dot" aria-hidden="true" />
                  <div className="grid gap-6 lg:grid-cols-[0.35fr_0.65fr] lg:gap-10">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.24em] text-secondary">
                        {item.period}
                      </p>
                      <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em] text-white">
                        {item.role}
                      </h3>
                      <p className="mt-2 text-base text-primary">{item.company}</p>
                    </div>

                    <div>
                      <p className="text-base leading-7 text-muted">{item.summary}</p>
                      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                        {item.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="rounded-[1.3rem] border border-white/8 bg-white/4 px-4 py-4 text-sm leading-6 text-white/88"
                          >
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="py-14 sm:py-20">
        <div className="section-shell">
          <Reveal>
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="eyebrow">Skills</span>
                <h2 className="mt-5 font-display text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
                  Core stack for high-performance data and AI systems.
                </h2>
              </div>
              <p className="max-w-2xl text-base leading-7 text-muted">
                The toolkit combines streaming infrastructure, lakehouse patterns, analytics delivery, retrieval-augmented generation, and cloud deployment fundamentals.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {skillGroups.map((group, index) => (
              <Reveal key={group.title} delay={index * 0.05}>
                <article className="glass-panel-soft rounded-[1.8rem] p-6">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-secondary">
                        {group.title}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-muted">{group.summary}</p>
                    </div>
                    <span className="rounded-full border border-white/10 px-3 py-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-primary">
                      {group.items.length} tools
                    </span>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/8 bg-white/6 px-3.5 py-2 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-white"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-14 sm:py-20">
        <div className="section-shell">
          <Reveal>
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="eyebrow">Projects</span>
                <h2 className="mt-5 font-display text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
                  Featured systems with real operational and AI depth.
                </h2>
              </div>
              <p className="max-w-2xl text-base leading-7 text-muted">
                Selected builds covering telemetry pipelines, document intelligence, computer vision, and conversational analytics.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-5 xl:grid-cols-2">
            {projects.map((project, index) => (
              <Reveal key={project.title} delay={index * 0.07}>
                <article className="glass-panel surface-outline flex h-full flex-col rounded-[2rem] p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.24em] text-secondary">
                        {project.category}
                      </p>
                      <h3 className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em] text-white">
                        {project.title}
                      </h3>
                    </div>
                    <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-primary">
                      {project.metric}
                    </div>
                  </div>

                  <p className="mt-5 text-base leading-7 text-muted">{project.description}</p>

                  <div className="mt-7 rounded-[1.5rem] border border-white/8 bg-[rgba(6,12,24,0.72)] p-5">
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-accent">
                      Architecture
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2.5">
                      {project.architecture.map((step) => (
                        <span
                          key={step}
                          className="rounded-full border border-white/8 bg-white/6 px-3 py-2 font-mono text-[0.68rem] uppercase tracking-[0.15em] text-white"
                        >
                          {step}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-2.5">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-primary/18 bg-primary/10 px-3 py-1.5 font-mono text-[0.72rem] uppercase tracking-[0.15em] text-primary"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="github" className="py-14 sm:py-20">
        <div className="section-shell">
          <Reveal>
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="eyebrow">GitHub</span>
                <h2 className="mt-5 font-display text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
                  Live repository signal from Vijayarajan-S.
                </h2>
              </div>
              <a
                href="https://github.com/Vijayarajan-S"
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs uppercase tracking-[0.2em] text-primary transition hover:text-secondary"
              >
                Open profile
              </a>
            </div>
          </Reveal>

          <Reveal>
            <div className="glass-panel rounded-[2rem] p-6 sm:p-8">
              <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
                <div className="space-y-5">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.22em] text-secondary">
                      Contribution graph
                    </p>
                    <p className="mt-3 max-w-lg text-base leading-7 text-muted">
                      A lightweight live view into recent GitHub activity, paired with repository metadata pulled dynamically at render time with a static fallback for resilient builds.
                    </p>
                  </div>
                  <div className="contribution-graph">
                    <Image
                      src="https://ghchart.rshah.org/3B82F6/Vijayarajan-S"
                      alt="GitHub contribution graph for Vijayarajan S"
                      width={1200}
                      height={220}
                      sizes="(max-width: 1280px) 100vw, 42rem"
                      className="w-full rounded-xl"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="repo-grid">
                  {repos.map((repo) => (
                    <article key={repo.name} className="glass-panel-soft rounded-[1.5rem] p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-display text-2xl font-semibold tracking-[-0.03em] text-white">
                            {repo.name}
                          </p>
                          <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-primary">
                            {repo.language || "Multi-language"}
                          </p>
                        </div>
                        <span className="rounded-full border border-white/10 px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-secondary">
                          {repo.stars} star{repo.stars === 1 ? "" : "s"}
                        </span>
                      </div>
                      <p className="mt-4 min-h-24 text-sm leading-6 text-muted">
                        {repo.description ||
                          "Focused engineering work spanning data, analytics, and AI systems."}
                      </p>
                      <div className="mt-5 flex items-center justify-between gap-4">
                        <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted">
                          Updated {repo.updatedLabel}
                        </span>
                        <a
                          href={repo.url}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-white transition hover:text-primary"
                        >
                          View repo
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="certifications" className="py-14 sm:py-20">
        <div className="section-shell">
          <Reveal>
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="eyebrow">Certifications</span>
                <h2 className="mt-5 font-display text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
                  Programs and technical credentials reinforcing the platform work.
                </h2>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-3">
            {certifications.map((certification, index) => (
              <Reveal key={certification.title} delay={index * 0.07}>
                <article className="glass-panel-soft rounded-[1.7rem] p-6">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-secondary">
                    {certification.issuer}
                  </p>
                  <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.03em] text-white">
                    {certification.title}
                  </h3>
                  <p className="mt-4 text-base leading-7 text-muted">{certification.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-14 sm:py-20">
        <div className="section-shell grid gap-5 xl:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <div className="glass-panel rounded-[2rem] p-8">
              <span className="eyebrow">Contact</span>
              <h2 className="mt-6 font-display text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
                Let&apos;s build a faster analytics and AI stack.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-7 text-muted">
                Reach out for data platform builds, analytics modernization, AI copilots, or collaboration on product-facing intelligence systems.
              </p>

              <div className="mt-8 space-y-4">
                {contactDetails.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noreferrer" : undefined}
                    className="flex items-center justify-between rounded-[1.3rem] border border-white/8 bg-white/4 px-5 py-4 transition hover:border-primary/35 hover:bg-primary/10"
                  >
                    <div>
                      <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-secondary">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm text-white">{item.value}</p>
                    </div>
                    <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-primary">
                      Open
                    </span>
                  </a>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {profileLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-white/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-white transition hover:border-secondary/45 hover:bg-secondary/10"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="glass-panel rounded-[2rem] p-8">
              <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.22em] text-primary">
                    Contact form
                  </p>
                  <h3 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-white">
                    Start a conversation.
                  </h3>
                </div>
                <a
                  href="/Vijayarajan_CV.pdf"
                  download
                  className="font-mono text-xs uppercase tracking-[0.18em] text-secondary transition hover:text-white"
                >
                  Download Resume
                </a>
              </div>

              <form
                action="mailto:vijayjaga0007@gmail.com"
                method="post"
                encType="text/plain"
                className="grid gap-4"
              >
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted">
                      Name
                    </span>
                    <input type="text" name="name" className="field-input" placeholder="Your name" required />
                  </label>

                  <label className="block">
                    <span className="mb-2 block font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted">
                      Email
                    </span>
                    <input type="email" name="email" className="field-input" placeholder="you@example.com" required />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-2 block font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted">
                    Subject
                  </span>
                  <input type="text" name="subject" className="field-input" placeholder="Project scope or opportunity" required />
                </label>

                <label className="block">
                  <span className="mb-2 block font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted">
                    Message
                  </span>
                  <textarea
                    name="message"
                    rows={6}
                    className="field-input resize-none"
                    placeholder="Tell me about the data platform, dashboard, or AI workflow you want to build."
                    required
                  />
                </label>

                <button
                  type="submit"
                  className="mt-2 inline-flex items-center justify-center rounded-full bg-linear-to-r from-primary to-secondary px-7 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-slate-950 transition hover:-translate-y-0.5 hover:shadow-[0_20px_50px_rgba(20,184,166,0.2)]"
                >
                  Send message
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8">
        <div className="section-shell flex flex-col gap-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-lg font-semibold text-white">Vijayarajan S</p>
            <p className="mt-1">Data &amp; AI Engineer focused on real-time platforms, analytics, and applied GenAI.</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-[0.18em]">
            <span>Copyright {year}</span>
            {profileLinks.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="transition hover:text-white">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
