import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Clock } from "@/components/Icons";
import Breadcrumbs from "@/components/Breadcrumbs";
import PostCard, { formatDate } from "@/components/PostCard";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import ReadingProgress from "@/components/ReadingProgress";
import { getAllPosts, getPost } from "@/lib/blog";
import { getProject } from "@/lib/projects";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 3600;

export async function generateStaticParams() {
  return (await getAllPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    authors: [{ name: post.author, url: `${site.url}/about` }],
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      url: `/blog/${post.slug}`,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.updated,
      authors: [post.author],
      images: post.coverImage
        ? [{ url: post.coverImage, alt: post.coverAlt ?? post.title }]
        : [{ url: "/opengraph-image", width: 1200, height: 630, alt: post.title }],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [post.coverImage ?? "/opengraph-image"],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const project = post.project ? getProject(post.project) : undefined;
  const more = (await getAllPosts()).filter((p) => p.slug !== post.slug).slice(0, 3);
  const [a, b] = post.cover;

  return (
    <>
      <ReadingProgress />
      <article>
        <header className="relative overflow-hidden pb-12 pt-36 sm:pt-44">
          <div aria-hidden className="absolute inset-0 grid-bg" />
          <div aria-hidden className="absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-25 blur-[120px]" style={{ background: `linear-gradient(90deg, ${a}, ${b})` }} />
          <div className="container-x relative max-w-4xl">
            <Breadcrumbs items={[post.type === "article" ? { name: "Articles", href: "/articles" } : { name: "Blogs", href: "/blog" }, { name: post.title, href: `/blog/${post.slug}` }]} />
            <div className="rise mt-8">
              <div className="flex flex-wrap items-center gap-3 text-xs text-fog">
                <Link href={`/blog/category/${post.categorySlug}`} className="rounded-full border border-white/10 px-3 py-1 text-white/80 hover:border-white/30">{post.category}</Link>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{post.readingTime} min read</span>
              </div>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-[-0.025em] text-white sm:text-6xl">{post.title}</h1>
              <p className="mt-6 text-lg leading-relaxed text-fog">{post.description}</p>
              <div className="mt-8 flex items-center gap-3">
                <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full ring-1 ring-white/15"><Image src={site.founder.image} alt={post.author} fill sizes="44px" className="object-cover object-[50%_20%]" /></span>
                <div>
                  <Link href="/about" rel="author" className="font-medium text-white hover:underline">{post.author}</Link>
                  <p className="text-xs text-fog">{site.founder.role}</p>
                </div>
              </div>
            </div>
          </div>
          {post.coverImage && (
            <div className="container-x relative mt-12 max-w-5xl">
              <div className="ring-gradient overflow-hidden rounded-[2rem]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={post.coverImage} alt={post.coverAlt ?? post.title} loading="eager" decoding="async" fetchPriority="high" className="aspect-[16/8] w-full object-cover" />
              </div>
            </div>
          )}
        </header>

        <div className="container-x grid max-w-6xl gap-12 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            {post.headings.length > 0 && (
              <nav aria-label="Table of contents" className="sticky top-28">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-fog">On this page</p>
                <ul className="mt-4 space-y-2.5 border-l border-white/10 text-sm">
                  {post.headings.map((h) => (
                    <li key={h.id}><a href={`#${h.id}`} className="-ml-px block border-l border-transparent pl-4 text-fog hover:border-violet hover:text-white">{h.text}</a></li>
                  ))}
                </ul>
              </nav>
            )}
          </aside>
          <div className="lg:col-span-9">
            <div className="article prose prose-lg max-w-none prose-headings:text-white prose-a:no-underline hover:prose-a:underline" dangerouslySetInnerHTML={{ __html: post.html }} />

            <ul className="mt-12 flex flex-wrap gap-2">
              {post.tags.map((t) => <li key={t} className="rounded-full border border-white/10 px-3 py-1 text-xs text-fog">#{t}</li>)}
            </ul>

            {project && (
              <Link href={`/work/${project.slug}`} className="ring-gradient group mt-10 flex items-center justify-between gap-6 rounded-[1.75rem] bg-ink-2 p-7 hover:bg-ink-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-fog">Related case study</p>
                  <p className="mt-2 text-xl font-semibold text-white">{project.title}</p>
                </div>
                <ArrowUpRight className="h-6 w-6 shrink-0 text-fog transition group-hover:text-white" />
              </Link>
            )}
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section className="container-x mt-28">
          <h2 className="text-3xl font-semibold text-white">Keep <span className="font-display font-normal italic text-gradient">reading</span></h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {more.map((p) => <PostCard key={p.slug} post={p} />)}
          </div>
        </section>
      )}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": post.type === "article" ? "Article" : "BlogPosting",
          "@id": `${site.url}/blog/${post.slug}#article`,
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          dateModified: post.updated,
          mainEntityOfPage: { "@type": "WebPage", "@id": `${site.url}/blog/${post.slug}` },
          image: post.coverImage
            ? (post.coverImage.startsWith("/") ? `${site.url}${post.coverImage}` : post.coverImage)
            : `${site.url}/blog/${post.slug}/opengraph-image`,
          keywords: post.tags.join(", "),
          articleSection: post.category,
          inLanguage: "en-IN",
          wordCount: post.html.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length,
          author: { "@type": "Person", name: post.author, url: `${site.url}/about` },
          publisher: { "@id": `${site.url}/#organization` },
        }}
      />
      <CTA />
    </>
  );
}
