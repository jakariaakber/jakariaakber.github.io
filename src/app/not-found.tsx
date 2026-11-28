import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="text-6xl font-bold text-teal-600 dark:text-teal-400">404</p>
      <h1 className="mt-4 text-3xl font-bold text-slate-900 dark:text-white">Page not found</h1>
      <p className="mt-3 text-slate-600 dark:text-slate-400">
        The page you&apos;re looking for doesn&apos;t exist, or it may have moved.
      </p>
      <Link href="/" className="mt-8 inline-block rounded-full bg-teal-600 px-6 py-3 font-semibold text-white transition hover:bg-teal-700">
        Back to home
      </Link>
    </div>
  );
}
