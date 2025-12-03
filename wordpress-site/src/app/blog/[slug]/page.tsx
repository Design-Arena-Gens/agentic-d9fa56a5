import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllPosts,
  getPostBySlug,
  getRelatedPosts,
  type ContentBlock,
} from "@/data/posts";
import { NewsletterSignup } from "@/components/NewsletterSignup";

type PostPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: PostPageProps): Metadata {
  const post = getPostBySlug(params.slug);

  if (!post) {
    return {
      title: "Article not found",
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: [post.author.name],
      tags: post.tags,
      images: [
        {
          url: post.image,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
  };
}

function renderBlock(block: ContentBlock) {
  switch (block.type) {
    case "heading":
      return (
        <h2 key={block.content} className="font-serif text-3xl font-semibold">
          {block.content}
        </h2>
      );
    case "quote":
      return (
        <blockquote key={block.content} className="rounded-2xl border-l-4 border-[var(--accent)] bg-white p-6 text-slate-800 shadow-sm">
          <p className="font-serif text-xl leading-snug">“{block.content}”</p>
          {block.attribution && (
            <cite className="mt-4 block text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">
              {block.attribution}
            </cite>
          )}
        </blockquote>
      );
    case "list":
      if (block.ordered) {
        return (
          <ol
            key={block.items.join("-")}
            className="list-decimal space-y-2 pl-6 text-slate-600"
          >
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        );
      }

      return (
        <ul
          key={block.items.join("-")}
          className="list-disc space-y-2 pl-6 text-slate-600"
        >
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    default:
      return (
        <p key={block.content} className="text-lg leading-relaxed text-slate-600">
          {block.content}
        </p>
      );
  }
}

export default function BlogPostPage({ params }: PostPageProps) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const related = getRelatedPosts(post.slug);

  return (
    <div className="bg-gradient-to-b from-white via-white to-slate-50 pb-16">
      <article className="relative border-b border-[var(--border)] bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.18),_transparent_55%)]">
        <div className="mx-auto flex max-w-4xl flex-col gap-10 px-6 py-16 text-slate-900">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-slate-500 transition hover:text-[var(--accent)]"
          >
            ← All insights
          </Link>
          <div className="space-y-6">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-slate-600 shadow-sm">
              {post.category}
            </span>
            <h1 className="font-serif text-4xl font-semibold leading-tight md:text-5xl">
              {post.title}
            </h1>
            <p className="text-lg leading-relaxed text-slate-600">
              {post.excerpt}
            </p>
            <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              <span>
                {new Date(post.date).toLocaleDateString(undefined, {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
              <span className="h-1 w-1 rounded-full bg-slate-300" />
              <span>{post.readTime} min read</span>
            </div>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-5xl overflow-hidden rounded-3xl border border-[var(--border)] shadow-xl">
          <Image
            src={post.image}
            alt={post.title}
            width={1200}
            height={680}
            className="h-full w-full object-cover"
            priority
          />
        </div>
      </article>

      <div className="mx-auto flex max-w-4xl flex-col gap-12 px-6 py-16 md:flex-row md:items-start">
        <div className="wp-content flex-1 space-y-6">
          {post.content.map((block) => renderBlock(block))}
        </div>
        <aside className="mt-10 w-full max-w-xs space-y-6 rounded-3xl border border-[var(--border)] bg-white p-6 shadow-md md:sticky md:top-28 md:mt-0">
          <div className="flex items-center gap-4">
            <Image
              src={post.author.avatar}
              alt={post.author.name}
              width={64}
              height={64}
              className="h-16 w-16 rounded-full object-cover"
            />
            <div>
              <p className="font-semibold text-slate-900">{post.author.name}</p>
              <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
                {post.author.role}
              </p>
            </div>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
              Article tags
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
              Share this article
            </h3>
            <div className="mt-3 flex flex-wrap gap-2 text-sm font-semibold text-[var(--accent)]">
              <Link href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=https://agentic-d9fa56a5.vercel.app/blog/${post.slug}`}>
                Twitter/X
              </Link>
              <span aria-hidden="true">·</span>
              <Link href={`https://www.linkedin.com/shareArticle?mini=true&url=https://agentic-d9fa56a5.vercel.app/blog/${post.slug}`}>
                LinkedIn
              </Link>
            </div>
          </div>
        </aside>
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <NewsletterSignup
          headline="Supercharge your WordPress stack every week."
          ctaLabel="Send me strategies"
          formId="newsletter-article"
        />
      </div>

      {related.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
                Related articles
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-slate-900">
                Continue mastering the headless WordPress stack.
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500 transition hover:text-[var(--accent)]"
            >
              View full library →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((relatedPost) => (
              <Link
                key={relatedPost.slug}
                href={`/blog/${relatedPost.slug}`}
                className="group rounded-3xl border border-[var(--border)] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                  {relatedPost.category}
                </span>
                <h3 className="mt-3 font-serif text-xl font-semibold text-slate-900 transition group-hover:text-[var(--accent)]">
                  {relatedPost.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {relatedPost.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
