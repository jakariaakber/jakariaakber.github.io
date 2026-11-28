import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur dark:border-slate-800 dark:bg-[#0a0e14]/85">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-teal-600 focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6"
      >
        <Link href="/" className="flex items-center gap-3">
          <Image
            src={site.profilePhoto}
            alt={`Portrait of ${site.name}`}
            width={72}
            height={72}
            className="h-9 w-9 rounded-full object-cover ring-2 ring-teal-600/40"
          />
          <span className="leading-tight">
            <span className="block font-bold text-slate-900 dark:text-white">
              {site.name}
            </span>
            <span className="block text-xs text-slate-500 dark:text-slate-400">
              {site.shortTitle}
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-5 text-sm font-medium lg:flex">
          {site.nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-slate-600 transition hover:text-teal-600 dark:text-slate-300 dark:hover:text-teal-300"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden rounded-full bg-teal-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-700 sm:inline-block"
          >
            Let&apos;s Work Together
          </a>
        </div>
      </nav>
      {/* Mobile nav: simple anchor row, always visible on small screens */}
      <nav aria-label="Mobile navigation" className="overflow-x-auto border-t border-slate-100 px-4 py-2 dark:border-slate-800 lg:hidden">
        <ul className="flex gap-5 whitespace-nowrap text-sm font-medium">
          {site.nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="text-slate-600 dark:text-slate-300">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
