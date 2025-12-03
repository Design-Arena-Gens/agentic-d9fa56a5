import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/data/posts";

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(min-width: 768px) 400px, 100vw"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700 backdrop-blur">
          {post.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-4 px-6 py-6">
        <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          <span>{new Date(post.date).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}</span>
          <span className="h-1 w-1 rounded-full bg-slate-300" />
          <span>{post.readTime} min read</span>
        </div>
        <Link href={`/blog/${post.slug}`} className="group/link">
          <h3 className="font-serif text-2xl font-semibold leading-tight text-slate-900 transition-colors group-hover/link:text-[var(--accent)]">
            {post.title}
          </h3>
        </Link>
        <p className="line-clamp-3 text-sm leading-relaxed text-slate-600">
          {post.excerpt}
        </p>
        <div className="mt-auto flex items-center justify-between pt-4 text-sm font-semibold text-[var(--accent)]">
          <Link href={`/blog/${post.slug}`} className="flex items-center gap-2">
            Read article
            <span aria-hidden="true">→</span>
          </Link>
          <div className="flex -space-x-3">
            <div className="h-10 w-10 overflow-hidden rounded-full border-2 border-white">
              <Image
                src={post.author.avatar}
                alt={post.author.name}
                width={40}
                height={40}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
