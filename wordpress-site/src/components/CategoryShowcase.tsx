import Link from "next/link";
import { getCategories, getPostsByCategory } from "@/data/posts";

const categoryDescriptions: Record<string, string> = {
  "Design Strategy":
    "Shape visual narratives that feel editorial yet perform like product.",
  "Growth Marketing":
    "Launch conversion campaigns with the agility of a WordPress stack.",
  SEO: "Optimize every headline, schema, and internal link for sustainable growth.",
  "Design Systems":
    "Own your theme tokens, typography scales, and layout density.",
  "Product Strategy":
    "Turn readers into loyal members with premium experiences.",
  Engineering:
    "Ship headless architectures that play nicely with familiar WordPress workflows.",
};

export function CategoryShowcase() {
  const categories = getCategories();

  return (
    <section className="space-y-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
            Explore topics
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold leading-snug text-slate-900 md:text-4xl">
            Crafted for WordPress natives embracing headless speed.
          </h2>
        </div>
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.25em] text-slate-600 transition hover:text-[var(--accent)]"
        >
          View all articles <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {categories.map((category) => {
          const posts = getPostsByCategory(category).slice(0, 2);
          return (
            <article
              key={category}
              className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-gradient-to-br from-white via-white to-slate-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="absolute -right-10 -top-12 h-32 w-32 rounded-full bg-[var(--accent-soft)] blur-2xl" />
              <div className="relative flex h-full flex-col gap-4">
                <span className="w-fit rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-white">
                  {category}
                </span>
                <p className="text-sm text-slate-600">
                  {categoryDescriptions[category] ??
                    "Fresh insights, curated for teams who demand polish and performance."}
                </p>
                <ul className="mt-2 space-y-3 text-sm text-slate-500">
                  {posts.map((post) => (
                    <li key={post.slug} className="flex items-start gap-3">
                      <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--accent)]" />
                      <Link
                        href={`/blog/${post.slug}`}
                        className="flex-1 font-medium text-slate-700 transition hover:text-[var(--accent)]"
                      >
                        {post.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
