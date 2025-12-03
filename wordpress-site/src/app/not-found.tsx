import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-gradient-to-b from-white via-white to-slate-50 px-6 py-20 text-center text-slate-900">
      <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
        404
      </span>
      <h1 className="mt-6 font-serif text-4xl font-semibold leading-tight">
        The page you’re looking for has shifted into draft mode.
      </h1>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600">
        It might have been republished under a new slug or tucked into a
        different collection. Explore our latest insights or head back to the
        front page.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-white transition hover:bg-slate-700"
        >
          Return home
        </Link>
        <Link
          href="/blog"
          className="inline-flex items-center justify-center rounded-full border border-slate-900 px-6 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-slate-900 transition hover:bg-slate-900 hover:text-white"
        >
          Browse the journal
        </Link>
      </div>
    </div>
  );
}
