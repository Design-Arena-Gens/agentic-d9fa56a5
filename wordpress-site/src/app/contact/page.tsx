import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Partner with the AuroraPress team to evolve your WordPress experience into a high-performing editorial platform.",
};

const engagementOptions = [
  {
    title: "Full-stack migration",
    description:
      "Audit, migrate, and relaunch your WordPress site on a headless architecture with zero downtime.",
    responseTime: "Response within 2 business days",
  },
  {
    title: "Theme modernization",
    description:
      "Refresh your existing WordPress theme with AuroraPress sections while retaining your CMS workflows.",
    responseTime: "Response within 1 business day",
  },
  {
    title: "Editorial accelerator",
    description:
      "Embed our editorial designers and growth strategists to plan quarterly campaigns and launches.",
    responseTime: "Response within 24 hours",
  },
];

export default function ContactPage() {
  return (
    <div className="bg-gradient-to-b from-white via-white to-slate-50">
      <section className="border-b border-[var(--border)] bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.16),_transparent_65%)] py-20">
        <div className="mx-auto flex max-w-4xl flex-col gap-6 px-6 text-slate-900">
          <span className="w-fit rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-500 shadow">
            Let’s collaborate
          </span>
          <h1 className="font-serif text-4xl font-semibold leading-tight md:text-5xl">
            Unlock flagship WordPress experiences with a modern engine.
          </h1>
          <p className="text-lg leading-relaxed text-slate-600">
            Tell us about your current stack, priority initiatives, and success
            metrics. We’ll map out a migration or modernization plan tailored to
            your team and timeline.
          </p>
        </div>
      </section>

      <main className="mx-auto grid max-w-5xl gap-12 px-6 py-16 md:grid-cols-[1.2fr_1fr]">
        <form className="space-y-6 rounded-3xl border border-[var(--border)] bg-white p-8 shadow-xl">
          <div className="space-y-2">
            <label
              htmlFor="name"
              className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Your full name"
              required
              className="w-full rounded-lg border border-[var(--border)] px-4 py-3 text-sm text-slate-700 focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@company.com"
              required
              className="w-full rounded-lg border border-[var(--border)] px-4 py-3 text-sm text-slate-700 focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <div className="space-y-2">
            <label
              htmlFor="website"
              className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500"
            >
              Current website
            </label>
            <input
              id="website"
              name="website"
              type="url"
              placeholder="https://"
              className="w-full rounded-lg border border-[var(--border)] px-4 py-3 text-sm text-slate-700 focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <div className="space-y-2">
            <label
              htmlFor="services"
              className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500"
            >
              Engagement focus
            </label>
            <select
              id="services"
              name="services"
              className="w-full rounded-lg border border-[var(--border)] bg-white px-4 py-3 text-sm text-slate-700 focus:border-[var(--accent)] focus:outline-none"
            >
              <option value="migration">Full-stack migration</option>
              <option value="modernization">Theme modernization</option>
              <option value="editorial">Editorial accelerator</option>
              <option value="other">Something else</option>
            </select>
          </div>
          <div className="space-y-2">
            <label
              htmlFor="message"
              className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500"
            >
              How can we help?
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              placeholder="Share context, goals, and timelines..."
              className="w-full rounded-lg border border-[var(--border)] px-4 py-3 text-sm text-slate-700 focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-slate-900 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-white transition hover:bg-slate-700"
          >
            Request discovery call
          </button>
          <p className="text-xs text-slate-500">
            We reply with a proposed agenda and resource library tailored to
            your goals. Prefer email? Reach us directly at{" "}
            <span className="font-semibold text-slate-700">
              hello@aurorapress.studio
            </span>
          </p>
        </form>
        <aside className="space-y-6">
          <div className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-md">
            <h2 className="font-serif text-2xl font-semibold text-slate-900">
              Engagement options
            </h2>
            <div className="mt-4 space-y-4 text-sm text-slate-600">
              {engagementOptions.map((option) => (
                <div key={option.title} className="rounded-2xl bg-slate-50 p-4">
                  <p className="font-semibold text-slate-900">
                    {option.title}
                  </p>
                  <p className="mt-1 leading-relaxed">{option.description}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.25em] text-slate-500">
                    {option.responseTime}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-[var(--border)] bg-white p-6 text-sm text-slate-600 shadow-md">
            <h3 className="font-serif text-xl font-semibold text-slate-900">
              Office hours
            </h3>
            <p className="mt-2">
              Tuesdays & Thursdays · 1:00 – 3:00 PM EST. Drop in for rapid-fire
              audits of your current WordPress experience.
            </p>
          </div>
        </aside>
      </main>
    </div>
  );
}
