import Link from "next/link";
import type { Metadata } from "next";
import { getCategories, getPostsByCategory } from "@/data/posts";
import { PostCard } from "@/components/PostCard";
import { NewsletterSignup } from "@/components/NewsletterSignup";

export const metadata: Metadata = {
  title: "Insights & Playbooks",
  description:
    "WordPress-inspired playbooks covering editorial design, growth strategy, and headless engineering best practices.",
};

export default function BlogPage() {
  const categories = getCategories();

  return (
    <div className="bg-gradient-to-b from-white via-white to-slate-50" id="top">
      <section className="border-b border-[var(--border)] bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.18),_transparent_55%)] py-16">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6">
          <span className="w-fit rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-500 shadow">
            AuroraPress Journal
          </span>
          <h1 className="font-serif text-4xl font-semibold leading-tight text-slate-900 md:text-5xl">
            Insights for WordPress-native teams building the future of digital
            publishing.
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-slate-600">
            Each article distills a field-tested strategy—whether you are
            polishing your editorial experience, migrating to headless, or
            scaling membership revenue. Subscribe for weekly deep dives and live
            teardown invites.
          </p>
        </div>
      </section>

      <main className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[2fr_1fr] md:items-start">
        <div className="space-y-16">
          {categories.map((category) => {
            const categorySlug = category.replace(/\s+/g, "-").toLowerCase();
            const categoryPosts = getPostsByCategory(category);

            return (
              <section key={category} id={categorySlug} className="space-y-6">
                <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                  <div>
                    <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
                      {category}
                    </span>
                    <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-slate-900">
                      {categoryPosts.length} article
                      {categoryPosts.length === 1 ? "" : "s"} crafted for this
                      vertical.
                    </h2>
                  </div>
                  <Link
                    href="#top"
                    className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500 transition hover:text-[var(--accent)]"
                  >
                    Back to top
                  </Link>
                </div>
                <div className="grid gap-6 md:grid-cols-2">
                  {categoryPosts.map((post) => (
                    <PostCard key={post.slug} post={post} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
        <aside className="space-y-8">
          <div className="rounded-3xl border border-[var(--border)] bg-white p-8 shadow-md">
            <h2 className="font-serif text-2xl font-semibold text-slate-900">
              Browse by category
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Every collection mirrors the editorial taxonomy you know from
              WordPress, preloaded with our best-performing modules.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-600">
              {categories.map((category) => {
                const count = getPostsByCategory(category).length;
                return (
                  <li key={category} className="flex items-center justify-between">
                    <Link
                      href={`#${category.replace(/\s+/g, "-").toLowerCase()}`}
                      className="font-medium text-slate-700 transition hover:text-[var(--accent)]"
                    >
                      {category}
                    </Link>
                    <span className="rounded-full bg-[var(--accent-soft)] px-2 py-1 text-xs font-semibold text-[var(--accent)]">
                      {count}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <NewsletterSignup
            headline="Stay ahead with WordPress-to-headless playbooks."
            ctaLabel="Get weekly insights"
            variant="card"
            formId="newsletter-blog"
          />
        </aside>
      </main>
    </div>
  );
}
