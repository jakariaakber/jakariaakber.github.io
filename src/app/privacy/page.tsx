import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${site.name}'s portfolio website.`,
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Privacy Policy</h1>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Last updated: 28 November 2026</p>
      <div className="mt-6 space-y-4 text-slate-600 dark:text-slate-400">
        <p>
          This portfolio website is a personal site for {site.name}. It does not use advertising trackers,
          and it does not sell or share personal information with third parties.
        </p>
        <h2 className="pt-2 text-xl font-bold text-slate-900 dark:text-white">Information you provide</h2>
        <p>
          If you use the contact form, you provide your name, email address, subject, and message. That
          information is used only to reply to you. It is not added to any mailing list.
        </p>
        <h2 className="pt-2 text-xl font-bold text-slate-900 dark:text-white">Cookies and local storage</h2>
        <p>
          The site stores your light/dark theme preference in your browser&apos;s local storage. No analytics
          cookies are set by this site itself. If analytics are added later, this policy will be updated.
        </p>
        <h2 className="pt-2 text-xl font-bold text-slate-900 dark:text-white">Third-party services</h2>
        <p>
          The contact form may send your message through an email delivery provider (currently configured
          separately — see the README). Links to GitHub and LinkedIn take you to those platforms, which have
          their own privacy policies.
        </p>
        <h2 className="pt-2 text-xl font-bold text-slate-900 dark:text-white">Contact</h2>
        <p>
          Questions about this policy: <a href={`mailto:${site.email}`} className="font-semibold text-teal-600 hover:underline dark:text-teal-400">{site.email}</a>
        </p>
      </div>
    </article>
  );
}
