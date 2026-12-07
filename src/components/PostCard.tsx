import Link from "next/link";
import { ArrowUpRight, Clock } from "@/components/Icons";
import type { PostMeta } from "@/lib/blog";

export const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function PostCard({ post, featured = false }: { post: PostMeta; featured?: boolean }) {
  const [a, b] = post.cover;
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`group ring-gradient relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-ink-2 transition duration-500 hover:-translate-y-1 hover:bg-ink-3 ${featured ? "md:grid md:grid-cols-2" : ""}`}
    >
      {post.coverImage && (
        <div className={`relative overflow-hidden ${featured ? "h-60 md:h-full md:min-h-[320px]" : "h-48"}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.coverImage} alt={post.coverAlt || `${post.title} cover image`} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-2/80 to-transparent" />
        </div>
      )}
      <div className={`relative flex flex-1 flex-col p-7 ${featured ? "md:p-10" : ""}`}>
        {!post.coverImage && (
          <div aria-hidden className="absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-70" style={{ background: `linear-gradient(${a}, ${b})` }} />
        )}
        <div className="relative flex flex-wrap items-center gap-3 text-xs text-fog">
          <span className="rounded-full border border-white/10 px-3 py-1 text-white/80">{post.category}</span>
          <span className="uppercase tracking-[0.16em] text-[10px] text-gold">{post.type === "article" ? "Article" : "Blog"}</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{post.readingTime} min</span>
        </div>
        <h3 className={`relative mt-6 font-semibold tracking-tight text-white ${featured ? "text-3xl md:text-4xl" : "text-xl"}`}>{post.title}</h3>
        <p className="relative mt-3 text-sm leading-relaxed text-fog">{post.description}</p>
        <span className="relative mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-medium text-white">
          Read {post.type === "article" ? "article" : "post"} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
