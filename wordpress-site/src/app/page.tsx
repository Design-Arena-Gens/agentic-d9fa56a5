import Image from "next/image";
import Link from "next/link";
import {
  getFeaturedPosts,
  getLatestPosts,
  getAllPosts,
} from "@/data/posts";
import { PostCard } from "@/components/PostCard";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { CategoryShowcase } from "@/components/CategoryShowcase";

export default function Home() {
  const featured = getFeaturedPosts();
  const [heroPost, ...restFeatured] = featured;
  const latest = getLatestPosts(6);
  const totalArticles = getAllPosts().length;

  return (
    <div className="bg-gradient-to-b from-white via-white to-slate-50">
      <section className="relative overflow-hidden border-b border-[var(--border)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.15),_transparent_45%)]" />
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-[1.4fr_1fr] md:pb-24 md:pt-20">
          <div className="relative flex flex-col gap-6">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500 shadow">
              WordPress-native workflow · Next.js speed
            </span>
            <h1 className="font-serif text-4xl font-semibold leading-tight text-slate-900 md:text-5xl">
              Reimagine your WordPress site with a modern editorial engine.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-slate-600">
              AuroraPress blends the iconic warmth of WordPress themes with a
              headless-first toolkit. Launch feature-rich editorial hubs, fuel
              subscriptions, and keep your team shipping daily stories.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="/blog"
                className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-white transition hover:bg-slate-700"
              >
                Explore the playbook
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-slate-900 px-6 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-slate-900 transition hover:bg-slate-900 hover:text-white"
              >
                Book a walkthrough
              </Link>
            </div>
            <div className="mt-2 flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-slate-400">
              <span>{totalArticles}+ editorial frameworks</span>
              <span className="h-1 w-1 rounded-full bg-slate-300" />
              <span>Made for publishers · agencies · founders</span>
            </div>
          </div>
          {heroPost && (
            <Link
              href={`/blog/${heroPost.slug}`}
              className="group relative overflow-hidden rounded-3xl border border-[var(--border)] bg-white shadow-xl transition hover:-translate-y-1 hover:shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              <Image
                src={heroPost.image}
                alt={heroPost.title}
                width={960}
                height={720}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 flex flex-col justify-end gap-4 px-6 pb-8 text-white">
                <span className="w-fit rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em]">
                  Featured
                </span>
                <h2 className="font-serif text-3xl font-semibold leading-tight">
                  {heroPost.title}
                </h2>
                <p className="text-sm leading-relaxed text-slate-200">
                  {heroPost.excerpt}
                </p>
                <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-slate-300">
                  <span>
                    {new Date(heroPost.date).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-white/60" />
                  <span>{heroPost.readTime} min read</span>
                </div>
              </div>
            </Link>
          )}
        </div>
        <div className="mx-auto grid max-w-6xl gap-6 px-6 pb-16 md:grid-cols-3">
          {restFeatured.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      <main className="mx-auto flex max-w-6xl flex-col gap-14 px-6 py-16">
        <section className="grid gap-8 md:grid-cols-[2fr_1fr] md:items-start">
          <div className="space-y-6">
            <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
              Latest publish
            </span>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-slate-900 md:text-4xl">
              Fresh ideas shipped weekly for the WordPress-native creator.
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
              We dig into design systems, SEO playbooks, conversion experiments,
              and engineering workflows. Every article is rooted in real-world
              site launches and hard-earned data.
            </p>
          </div>
          <div className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-md">
            <h3 className="font-serif text-xl font-semibold text-slate-900">
              Upcoming live sessions
            </h3>
            <ul className="mt-4 space-y-4 text-sm text-slate-600">
              <li className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-slate-800">
                    WordPress → Next.js migration clinic
                  </p>
                  <p>Live teardown of subscriber funnels.</p>
                </div>
                <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
                  Dec 12
                </span>
              </li>
              <li className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-slate-800">
                    Building membership journeys
                  </p>
                  <p>Designing premium experiences in the block editor.</p>
                </div>
                <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
                  Jan 08
                </span>
              </li>
            </ul>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          {latest.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </section>

        <NewsletterSignup formId="newsletter-home" />

        <CategoryShowcase />
      </main>
    </div>
  );
}
