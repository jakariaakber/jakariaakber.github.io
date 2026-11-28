import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of Use for ${site.name}'s portfolio website.`,
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Terms of Use</h1>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Last updated: 28 November 2026</p>
      <div className="mt-6 space-y-4 text-slate-600 dark:text-slate-400">
        <p>
          By using this website you agree to these terms. If you do not agree, please do not use the site.
        </p>
        <h2 className="pt-2 text-xl font-bold text-slate-900 dark:text-white">Purpose of this site</h2>
        <p>
          This site presents the work, services, and project roadmap of {site.name}, an AI automation and
          Python developer. Projects marked Planned or In Progress are exactly that — they are not presented
          as completed work.
        </p>
        <h2 className="pt-2 text-xl font-bold text-slate-900 dark:text-white">No warranties</h2>
        <p>
          The content on this site is provided &quot;as is&quot;, without warranties of any kind. Project
          descriptions describe intended functionality; they are not guarantees of specific results.
        </p>
        <h2 className="pt-2 text-xl font-bold text-slate-900 dark:text-white">Acceptable use</h2>
        <p>
          You agree not to misuse the contact form (including spam, abusive messages, or attempts to probe
          the site for vulnerabilities), and not to copy the site&apos;s content or images for misleading
          purposes.
        </p>
        <h2 className="pt-2 text-xl font-bold text-slate-900 dark:text-white">Liability</h2>
        <p>
          To the extent permitted by law, {site.name} is not liable for any loss arising from use of this
          site or reliance on its content.
        </p>
        <h2 className="pt-2 text-xl font-bold text-slate-900 dark:text-white">Contact</h2>
        <p>
          Questions about these terms: <a href={`mailto:${site.email}`} className="font-semibold text-teal-600 hover:underline dark:text-teal-400">{site.email}</a>
        </p>
      </div>
    </article>
  );
}
