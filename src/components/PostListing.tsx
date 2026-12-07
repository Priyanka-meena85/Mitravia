import Link from "next/link";
import { FileText } from "@/components/Icons";
import Reveal from "./Reveal";
import PostCard from "./PostCard";
import type { PostMeta } from "@/lib/blog";

type Cat = { slug: string; name: string; count: number };

export default function PostListing({ posts, categories, activeCategory, allHref = "/blog", allLabel = "All topics" }: { posts: PostMeta[]; categories: Cat[]; activeCategory?: string; allHref?: string; allLabel?: string }) {
  const [featured, ...rest] = posts;
  return (
    <>
      <nav aria-label="Categories" className="container-x">
        <ul className="flex flex-wrap gap-2">
          <li>
            <Link href={allHref} className={`inline-block rounded-full border px-4 py-2 text-xs transition ${!activeCategory ? "border-white/40 bg-white/10 text-white" : "border-white/10 text-fog hover:border-white/30 hover:text-white"}`}>
              {allLabel}
            </Link>
          </li>
          {categories.filter((c) => c.count > 0).map((c) => (
            <li key={c.slug}>
              <Link
                href={`/blog/category/${c.slug}`}
                className={`inline-block rounded-full border px-4 py-2 text-xs transition ${activeCategory === c.slug ? "border-white/40 bg-white/10 text-white" : "border-white/10 text-fog hover:border-white/30 hover:text-white"}`}
              >
                {c.name} <span className="opacity-50">({c.count})</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {posts.length === 0 ? (
        <div className="container-x mt-10">
          <div className="rounded-[2rem] border border-dashed border-white/10 p-16 text-center">
            <FileText className="mx-auto h-10 w-10 text-fog" />
            <p className="mt-4 text-white">Nothing published here yet.</p>
            <p className="mt-1 text-sm text-fog">New posts are on the way — check back soon.</p>
          </div>
        </div>
      ) : (
        <>
          <section className="container-x mt-10">
            <Reveal><PostCard post={featured} featured /></Reveal>
          </section>
          <section className="container-x mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.06}><PostCard post={p} /></Reveal>
            ))}
          </section>
        </>
      )}
    </>
  );
}
