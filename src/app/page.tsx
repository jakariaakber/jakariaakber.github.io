import Link from "next/link";
import { site, services, skillGroups, whyWorkWithMe, processSteps } from "@/data/site";
import { projects, featuredProjects } from "@/data/projects";
import ProfilePhoto from "@/components/ProfilePhoto";
import { SectionHeading, StatusBadge, TechTags } from "@/components/ui";

// Contact form lives with Muse: visitors message through the Muse-hosted
// contact page, which opens their email app addressed to Jakaria.
const MUSE_CONTACT_URL =
  "https://muse.ai/s/contact-jakaria-akber-xcp6xhzqxuxum72/-70SRioWqOF9VpnyZ3qdYahcYtWB1zekz1pfmhg00e0";

export default function Home() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section aria-labelledby="hero-heading" className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-teal-500/40 bg-teal-50 px-3 py-1 text-sm font-medium text-teal-700 dark:bg-teal-900/30 dark:text-teal-300">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-teal-500" />
              {site.hero.availability}
            </p>
            <h1 id="hero-heading" className="mt-5 text-4xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              {site.hero.headline}
            </h1>
            <p className="mt-3 text-lg font-semibold text-teal-600 dark:text-teal-400">
              {site.name} — {site.title}
            </p>
            <p className="mt-4 max-w-xl text-lg text-slate-600 dark:text-slate-400">
              {site.hero.description}
            </p>
            <p className="mt-3 max-w-xl text-slate-600 dark:text-slate-400">{site.hero.intro}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#contact" className="rounded-full bg-teal-600 px-6 py-3 font-semibold text-white transition hover:bg-teal-700">
                Let&apos;s Work Together
              </a>
              <a href="#projects" className="rounded-full border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:border-teal-500 hover:text-teal-600 dark:border-slate-600 dark:text-slate-200 dark:hover:text-teal-300">
                Explore My Projects
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium">
              <a href={site.github} target="_blank" rel="noopener noreferrer" className="text-slate-600 underline-offset-4 hover:text-teal-600 hover:underline dark:text-slate-300 dark:hover:text-teal-300">
                GitHub →
              </a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-600 underline-offset-4 hover:text-teal-600 hover:underline dark:text-slate-300 dark:hover:text-teal-300">
                LinkedIn →
              </a>
              <a href={`mailto:${site.email}`} className="text-slate-600 underline-offset-4 hover:text-teal-600 hover:underline dark:text-slate-300 dark:hover:text-teal-300">
                {site.email}
              </a>
            </div>
          </div>
          <div className="flex flex-col items-center gap-4">
            <ProfilePhoto size="lg" priority />
            <p className="text-center text-sm text-slate-500 dark:text-slate-400">
              {site.name} · {site.location}
            </p>
          </div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────── */}
      <section id="about" aria-labelledby="about-heading" className="border-t border-slate-100 dark:border-slate-800/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <SectionHeading eyebrow="About Me" title="Practical automation, built honestly" />
          <div className="grid items-start gap-10 lg:grid-cols-[auto_1fr]">
            <div className="flex justify-center">
              <ProfilePhoto size="md" />
            </div>
            <div className="space-y-4 text-slate-600 dark:text-slate-400">
              {site.about.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              <h3 className="pt-2 text-lg font-semibold text-slate-900 dark:text-white">What I focus on</h3>
              <ul className="list-disc space-y-1 pl-5">
                {site.about.focus.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────── */}
      <section id="services" aria-labelledby="services-heading" className="border-t border-slate-100 bg-slate-50 dark:border-slate-800/60 dark:bg-[#0d1219]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <SectionHeading
            eyebrow="Services"
            title="What I can build for your business"
            description="Each service states what it does, the problem it solves, and its current availability — honestly."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <article key={s.title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/60">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{s.title}</h3>
                  <StatusBadge status={s.status} />
                </div>
                <p className="mt-3 flex-1 text-slate-600 dark:text-slate-400">{s.description}</p>
                <p className="mt-3 text-sm">
                  <span className="font-semibold text-slate-900 dark:text-white">Solves: </span>
                  <span className="text-slate-600 dark:text-slate-400">{s.problem}</span>
                </p>
                <div className="mt-4">
                  <TechTags technologies={s.technologies} />
                </div>
                <a href="#contact" className="mt-5 font-semibold text-teal-600 hover:underline dark:text-teal-400">
                  Discuss this service →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── SKILLS ───────────────────────────────────────── */}
      <section id="skills" aria-labelledby="skills-heading" className="border-t border-slate-100 dark:border-slate-800/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <SectionHeading eyebrow="Technical Skills" title="Tools I work with" description="Grouped by area. No percentage bars — a skill is either in my toolkit or it isn't." />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((g) => (
              <div key={g.category} className="rounded-2xl border border-slate-200 p-6 dark:border-slate-800">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{g.category}</h3>
                <div className="mt-4">
                  <TechTags technologies={g.skills} />
                </div>
              </div>
            ))}
            <div className="rounded-2xl border border-dashed border-slate-300 p-6 dark:border-slate-700">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Currently learning</h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
                I add skills here as I actually use them in real projects — this section grows with the roadmap below.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURED PROJECTS ────────────────────────────── */}
      <section id="projects" aria-labelledby="projects-heading" className="border-t border-slate-100 bg-slate-50 dark:border-slate-800/60 dark:bg-[#0d1219]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Completed, tested work"
            description="Only completed and tested projects appear here. Right now I'm building — see the roadmap below for what's in progress."
          />
          {featuredProjects.length === 0 ? (
            <div className="mx-auto max-w-2xl rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-900/60">
              <p className="text-lg font-semibold text-slate-900 dark:text-white">No completed projects to feature yet</p>
              <p className="mt-2 text-slate-600 dark:text-slate-400">
                I&apos;m currently building the projects in the roadmap below. Each one will appear here once it is
                built, tested, and working — I don&apos;t present planned work as finished work.
              </p>
              <a href="#roadmap" className="mt-4 inline-block font-semibold text-teal-600 hover:underline dark:text-teal-400">
                See what I&apos;m building →
              </a>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── ROADMAP ──────────────────────────────────────── */}
      <section id="roadmap" aria-labelledby="roadmap-heading" className="border-t border-slate-100 dark:border-slate-800/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <SectionHeading
            eyebrow="Project Roadmap"
            title="Projects I'm Building & Exploring"
            description="These are the projects I'm gradually building and adding to this portfolio. Their status changes from Planned → In Progress → Completed as the work happens."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i + 1} />
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ──────────────────────────────────────── */}
      <section id="process" aria-labelledby="process-heading" className="border-t border-slate-100 bg-slate-50 dark:border-slate-800/60 dark:bg-[#0d1219]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <SectionHeading eyebrow="Work Process" title="How I work with you" />
          <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step, i) => (
              <li key={step.title} className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/60">
                <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-600 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── WHY WORK WITH ME ─────────────────────────────── */}
      <section aria-labelledby="why-heading" className="border-t border-slate-100 dark:border-slate-800/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <SectionHeading eyebrow="Why Work With Me" title="My professional approach" />
          <div className="grid gap-6 md:grid-cols-2">
            {whyWorkWithMe.map((item) => (
              <div key={item.title} className="flex gap-4">
                <span aria-hidden="true" className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-100 text-sm font-bold text-teal-700 dark:bg-teal-900/40 dark:text-teal-300">
                  ✓
                </span>
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────────────────── */}
      <section id="contact" aria-labelledby="contact-heading" className="border-t border-slate-100 bg-slate-50 dark:border-slate-800/60 dark:bg-[#0d1219]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-teal-600 dark:text-teal-400">Contact</p>
              <h2 id="contact-heading" className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                Have a Process You Want to Automate? Let&apos;s Talk.
              </h2>
              <p className="mt-4 text-slate-600 dark:text-slate-400">
                Tell me about the repetitive work that takes up your team&apos;s time. I&apos;ll reply honestly about
                whether automation can help — and what it would take.
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                <li>
                  <span className="font-semibold text-slate-900 dark:text-white">Email: </span>
                  <a href={`mailto:${site.email}`} className="text-teal-600 hover:underline dark:text-teal-400">{site.email}</a>
                </li>
                <li>
                  <span className="font-semibold text-slate-900 dark:text-white">Location: </span>
                  <span className="text-slate-600 dark:text-slate-400">{site.location}</span>
                </li>
                <li>
                  <span className="font-semibold text-slate-900 dark:text-white">GitHub: </span>
                  <a href={site.github} target="_blank" rel="noopener noreferrer" className="text-teal-600 hover:underline dark:text-teal-400">GitHub profile</a>
                </li>
                <li>
                  <span className="font-semibold text-slate-900 dark:text-white">LinkedIn: </span>
                  <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="text-teal-600 hover:underline dark:text-teal-400">LinkedIn profile</a>
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 sm:p-8">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Send me a message</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-400">
                My contact form lives with my assistant, Muse. Click below to open it, fill in your message,
                and it will reach me by email.
              </p>
              <a
                href={MUSE_CONTACT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block rounded-full bg-teal-600 px-6 py-3 font-semibold text-white transition hover:bg-teal-700"
              >
                Message me via Muse →
              </a>
              <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
                Prefer email directly? Write to{" "}
                <a href={`mailto:${site.email}`} className="font-semibold text-teal-600 hover:underline dark:text-teal-400">
                  {site.email}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ProjectCard({ project: p, index }: { project: (typeof projects)[number]; index?: number }) {
  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/60">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-teal-600 dark:text-teal-400">
          {index ? `Project ${String(index).padStart(2, "0")} · ` : ""}
          {p.category}
        </p>
        <StatusBadge status={p.status} />
      </div>
      <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">{p.title}</h3>
      <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-400">{p.description}</p>
      <div className="mt-4">
        <TechTags technologies={p.technologies} />
      </div>
      <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
        <Link href={`/projects/${p.slug}`} className="text-teal-600 hover:underline dark:text-teal-400">
          View case study →
        </Link>
        {p.demoUrl ? (
          <a href={p.demoUrl} target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:underline dark:text-slate-300">
            Live Demo ↗
          </a>
        ) : null}
        {p.githubUrl ? (
          <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:underline dark:text-slate-300">
            GitHub ↗
          </a>
        ) : null}
      </div>
    </article>
  );
}
