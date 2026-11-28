import type { ProjectStatus } from "@/data/projects";
import type { ServiceStatus } from "@/data/site";

const statusStyles: Record<ProjectStatus | ServiceStatus, string> = {
  Planned: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  "In Progress": "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
  Completed: "bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300",
  Available: "bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300",
  "Coming Soon": "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
};

export function StatusBadge({ status }: { status: ProjectStatus | ServiceStatus }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[status]}`}>
      {status}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-teal-600 dark:text-teal-400">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-slate-600 dark:text-slate-400">{description}</p>
      ) : null}
    </div>
  );
}

export function TechTags({ technologies }: { technologies: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
      {technologies.map((t) => (
        <li
          key={t}
          className="rounded-full border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 dark:border-slate-700 dark:text-slate-300"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}
