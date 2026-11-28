import Link from "next/link";
import { site } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#0d1219]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-3 sm:px-6">
        <div>
          <p className="text-lg font-bold text-slate-900 dark:text-white">{site.name}</p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{site.title}</p>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{site.location}</p>
        </div>
        <nav aria-label="Footer navigation">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">Navigate</p>
          <ul className="mt-3 space-y-2 text-sm">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-slate-500 hover:text-teal-600 dark:text-slate-400 dark:hover:text-teal-300">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">Connect</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={`mailto:${site.email}`} className="text-slate-500 hover:text-teal-600 dark:text-slate-400 dark:hover:text-teal-300">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.github} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-teal-600 dark:text-slate-400 dark:hover:text-teal-300">
                GitHub
              </a>
            </li>
            <li>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-teal-600 dark:text-slate-400 dark:hover:text-teal-300">
                LinkedIn
              </a>
            </li>
          </ul>
          <ul className="mt-4 flex gap-4 text-sm">
            <li>
              <Link href="/privacy" className="text-slate-500 hover:text-teal-600 dark:text-slate-400 dark:hover:text-teal-300">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="text-slate-500 hover:text-teal-600 dark:text-slate-400 dark:hover:text-teal-300">
                Terms of Use
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 py-5 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
        © {year} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
