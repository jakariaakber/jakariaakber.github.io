import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import { site } from "@/data/site";
import { StatusBadge, TechTags } from "@/components/ui";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return { title: "Project not found" };
  return {
    title: `${p.title} — Case Study`,
    description: p.description,
    openGraph: { title: `${p.title} — ${site.name}`, description: p.description },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const sections: { title: string; body: React.ReactNode }[] = [
    { title: "1. Project Overview", body: <p>{p.description}</p> },
    { title: "2. Business Problem", body: <p>{p.problem}</p> },
    {
      title: "3. Why the Problem Matters",
      body: (
        <p>
          This problem costs real time and real money: every hour spent on repetitive manual work is an hour
          not spent on customers, sales, or improving the business — and manual steps introduce errors that
          are expensive to find and fix later.
        </p>
      ),
    },
    { title: "4. Proposed Solution", body: <p>{p.solution}</p> },
    {
      title: "5. Workflow Architecture",
      body: (
        <ol className="list-decimal space-y-2 pl-5">
          <li><strong>Input:</strong> the trigger — a form, email, message, or scheduled run.</li>
          <li><strong>Processing:</strong> validation, classification, and the automated steps (Python / n8n / LLM APIs).</li>
          <li><strong>Human review:</strong> anything complex, sensitive, or uncertain is routed to a person.</li>
          <li><strong>Output:</strong> the result is stored (database / Google Sheets) and the right people are notified.</li>
          <li><strong>Logging &amp; errors:</strong> every run is logged; failures raise an alert instead of failing silently.</li>
        </ol>
      ),
    },
    { title: "6. Technologies Used", body: <TechTags technologies={p.technologies} /> },
    {
      title: "7. Implementation Details",
      body: (
        <ul className="list-disc space-y-2 pl-5">
          {p.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      ),
    },
    {
      title: "8. Challenges",
      body: (
        <p>
          Real-world inputs are messy: missing fields, unexpected formats, and third-party services that
          occasionally fail. The design handles these explicitly — validation, retries where safe, and clear
          error messages — rather than assuming perfect input.
        </p>
      ),
    },
    {
      title: "9. Final Outcome",
      body: (
        <p>
          {p.status === "Completed"
            ? "This project is completed and tested. Results are reported only where they were actually measured."
            : `${p.outcomeNote} The outcome will be documented here once the project is built and tested.`}
        </p>
      ),
    },
    {
      title: "10. Screenshots and Demo",
      body:
        p.demoUrl || p.status === "Completed" ? (
          <p>
            {p.demoUrl ? (
              <a href={p.demoUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-teal-600 hover:underline dark:text-teal-400">
                Open the live demo ↗
              </a>
            ) : (
              "Screenshots and a demo will be added here once the project is complete."
            )}
          </p>
        ) : (
          <p>No screenshots or demo yet — this project is {p.status.toLowerCase()}. No fake screenshots or demos are shown.</p>
        ),
    },
    {
      title: "11. GitHub Repository",
      body: p.githubUrl ? (
        <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-teal-600 hover:underline dark:text-teal-400">
          View the repository ↗
        </a>
      ) : (
        <p>No public repository yet. A link will appear here once the code is published.</p>
      ),
    },
  ];

  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <Link href="/#roadmap" className="text-sm font-semibold text-teal-600 hover:underline dark:text-teal-400">
        ← Back to all projects
      </Link>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <StatusBadge status={p.status} />
        <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{p.category}</span>
      </div>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
        {p.title}
      </h1>
      <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">{p.description}</p>
      <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800 dark:border-amber-900/50 dark:bg-amber-900/20 dark:text-amber-200">
        Personal / demonstration project — no client results yet. Status: {p.status}.
      </p>

      <div className="mt-10 space-y-10">
        {sections.map((s) => (
          <section key={s.title}>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">{s.title}</h2>
            <div className="mt-3 text-slate-600 dark:text-slate-400">{s.body}</div>
          </section>
        ))}
      </div>

      <div className="mt-12 rounded-2xl bg-teal-600 p-6 text-white">
        <h2 className="text-xl font-bold">Want something like this for your business?</h2>
        <p className="mt-2 text-teal-100">Tell me about the process you want to automate.</p>
        <Link href="/#contact" className="mt-4 inline-block rounded-full bg-white px-5 py-2.5 font-semibold text-teal-700">
          Let&apos;s Work Together
        </Link>
      </div>
    </article>
  );
}
