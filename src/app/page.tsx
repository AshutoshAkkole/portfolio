import Nav from "@/src/components/nav";
import {
  achievements,
  certifications,
  education,
  experience,
  highlights,
  metrics,
  profile,
  projects,
  skills,
} from "@/src/data/resume";

function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="grid gap-8 border-t border-line py-20 md:grid-cols-[180px_1fr] md:gap-12"
    >
      <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted md:sticky md:top-24 md:self-start">
        <span className="text-accent">{index}</span> / {title}
      </h2>
      <div>{children}</div>
    </section>
  );
}

function Arrow() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      <path d="M5 11L11 5M6 5h5v5" />
    </svg>
  );
}

function Hero() {
  return (
    <section id="top" className="pt-36 pb-20 md:pt-44">
      <p className="mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted">
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-accent" />
        </span>
        {profile.role} · {profile.location}
      </p>

      <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl md:text-8xl">
        {profile.name.split(" ")[0]}
        <br />
        <span className="text-muted">{profile.name.split(" ")[1]}</span>
        <span className="text-accent">.</span>
      </h1>

      <p className="mt-8 max-w-2xl text-xl leading-relaxed text-fg/80 md:text-2xl">
        {profile.tagline}
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <a
          href={`mailto:${profile.email}`}
          className="rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-85"
        >
          Get in touch
        </a>
        <a
          href={profile.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1.5 rounded-full border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:border-fg"
        >
          Résumé <Arrow />
        </a>
        <ul className="ml-1 flex items-center gap-4">
          {profile.socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted underline-offset-4 transition-colors hover:text-fg hover:underline"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <dl className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
        {metrics.map((m) => (
          <div key={m.label} className="flex flex-col-reverse justify-end bg-bg p-6">
            <dt className="mt-1 text-sm leading-snug text-muted">{m.label}</dt>
            <dd className="text-3xl font-semibold tracking-tight md:text-4xl">
              {m.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function About() {
  return (
    <Section id="about" index="01" title="About">
      <p className="max-w-2xl text-lg leading-relaxed text-fg/85">
        {profile.summary}
      </p>
    </Section>
  );
}

function Work() {
  return (
    <Section id="work" index="02" title="Selected work">
      <div className="grid gap-4 sm:grid-cols-2">
        {highlights.map((h) => (
          <article
            key={h.title}
            className="group flex flex-col rounded-2xl border border-line bg-surface p-6 transition-all hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_12px_40px_-20px_var(--accent)]"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
              {h.tag}
            </p>
            <h3 className="mt-3 text-lg font-semibold tracking-tight">
              {h.title}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
              {h.body}
            </p>
            <p className="mt-6 font-mono text-sm font-medium text-accent">
              {h.result}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" index="03" title="Experience">
      <div className="space-y-16">
        {experience.map((job) => (
          <article key={job.company}>
            <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-2xl font-semibold tracking-tight">
                {job.company}
              </h3>
              <p className="font-mono text-xs text-muted">{job.period}</p>
            </header>
            <p className="mt-1 text-sm text-muted">
              {job.blurb} · {job.location}
            </p>

            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-1">
              {job.titles.map((t) => (
                <li key={t.title} className="text-sm">
                  <span className="font-medium">{t.title}</span>{" "}
                  <span className="font-mono text-xs text-muted">
                    {t.period}
                  </span>
                </li>
              ))}
            </ul>

            <ol className="mt-8 space-y-10 border-l border-line">
              {job.groups.map((g) => (
                <li key={g.label} className="relative pl-6">
                  <span className="absolute top-1.5 -left-[5px] size-[9px] rounded-full border-2 border-bg bg-accent" />
                  <h4 className="font-mono text-xs uppercase tracking-[0.15em] text-accent">
                    {g.label}
                  </h4>
                  <ul className="mt-4 space-y-3">
                    {g.points.map((p) => (
                      <li
                        key={p}
                        className="relative pl-4 text-[15px] leading-relaxed text-fg/80 before:absolute before:top-[0.7em] before:left-0 before:h-px before:w-2 before:bg-muted"
                      >
                        {p}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>

            <ul className="mt-6 flex flex-wrap gap-2 pl-6">
              {job.stack.map((t) => (
                <li
                  key={t}
                  className="rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[11px] text-accent"
                >
                  {t}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Projects() {
  return (
    <Section id="projects" index="04" title="Projects">
      <div className="space-y-4">
        {projects.map((p) => (
          <article
            key={p.title}
            className="rounded-2xl border border-line bg-surface p-6 md:p-8"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
              Personal project
            </p>
            <h3 className="mt-3 text-xl font-semibold tracking-tight">
              {p.title}{" "}
              <span className="font-normal text-muted">— {p.subtitle}</span>
            </h3>
            <ul className="mt-4 space-y-3">
              {p.body.map((b) => (
                <li
                  key={b}
                  className="relative pl-4 text-[15px] leading-relaxed text-fg/80 before:absolute before:top-[0.7em] before:left-0 before:h-px before:w-2 before:bg-muted"
                >
                  {b}
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-2">
              {p.stack.map((t) => (
                <li
                  key={t}
                  className="rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[11px] text-accent"
                >
                  {t}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" index="05" title="Skills">
      <dl className="divide-y divide-line border-y border-line">
        {skills.map((s) => (
          <div
            key={s.group}
            className="grid gap-3 py-5 sm:grid-cols-[160px_1fr] sm:gap-6"
          >
            <dt className="text-sm font-medium">{s.group}</dt>
            <dd className="flex flex-wrap gap-2">
              {s.items.map((i) => (
                <span
                  key={i}
                  className="rounded-md border border-line bg-surface px-2.5 py-1 text-sm text-fg/80"
                >
                  {i}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

function Education() {
  return (
    <Section id="education" index="06" title="Education & more">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
            Degree · {education.period}
          </p>
          <h3 className="mt-3 font-semibold">{education.degree}</h3>
          <p className="mt-1 text-sm text-muted">{education.school}</p>
          <p className="mt-4 font-mono text-sm text-accent">
            {education.detail}
          </p>
        </div>
        {[
          ...certifications.map((c) => ({ ...c, kind: "Certification" })),
          ...achievements.map((a) => ({ ...a, kind: "Achievement" })),
        ].map((c) => (
          <div
            key={c.name}
            className="rounded-2xl border border-line bg-surface p-6"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
              {c.kind}
            </p>
            <h3 className="mt-3 font-semibold">{c.name}</h3>
            <p className="mt-1 text-sm text-muted">{c.issuer}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <section id="contact" className="border-t border-line py-24 md:py-32">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
        <span className="text-accent">07</span> / Contact
      </p>
      <h2 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
        Building something ambitious? Let&apos;s talk.
      </h2>
      <p className="mt-6 max-w-xl text-lg text-muted">
        Open to backend and software engineering roles working on distributed
        systems, data infrastructure and AI-powered products.
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-8">
        <a
          href={`mailto:${profile.email}`}
          className="group inline-flex items-center gap-2 text-xl font-medium underline decoration-accent decoration-2 underline-offset-8 md:text-2xl"
        >
          {profile.email} <Arrow />
        </a>
        <a
          href={profile.phoneHref}
          className="text-muted transition-colors hover:text-fg"
        >
          {profile.phone}
        </a>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-5xl px-6">
        <Hero />
        <About />
        <Work />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-8 text-sm text-muted sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="font-mono text-xs">Built with Next.js & Tailwind CSS</p>
        </div>
      </footer>
    </>
  );
}
