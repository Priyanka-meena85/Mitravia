import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Briefcase, HelpCircle, LifeBuoy, PenLine } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import PostCard from "@/components/PostCard";
import SectionHeading from "@/components/SectionHeading";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import { getAllPosts, getCategories } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export const revalidate = 3600;

export const metadata: Metadata = pageMetadata({
  title: "Resource Center — Guides, Case Studies & Insights",
  description:
    "The Mitravya Resource Center: in-depth articles, engineering blogs, case studies of live products and answers to common questions — all in one place.",
  path: "/resources",
});

export default async function ResourcesPage() {
  const [posts, articles, blogs, categories] = await Promise.all([
    getAllPosts(),
    getAllPosts({ type: "article" }),
    getAllPosts({ type: "blog" }),
    getCategories(),
  ]);
  const hubs = [
    { href: "/articles", title: "Articles", text: "In-depth guides on SEO, speed and security.", count: `${articles.length} guides`, Icon: BookOpen },
    { href: "/blogs", title: "All Blogs & Guides", text: "Complete Mitravya publication index.", count: `${posts.length} posts`, Icon: PenLine },
    { href: "/work", title: "Case Studies", text: "How our live products were designed and built.", count: `${projects.length} projects`, Icon: Briefcase },
    { href: "/faq", title: "FAQ's", text: "Pricing, timelines and process answered.", count: "10 answers", Icon: HelpCircle },
    { href: "/contact", title: "Support", text: "Questions about a project? Talk to us.", count: "Reply in 1 day", Icon: LifeBuoy },
  ];

  return (
    <>
      <PageHero
        crumbs={[{ name: "Resource Center", href: "/resources" }]}
        eyebrow="Resource Center"
        title="Learn how great products get"
        accent="built."
        text="Guides, build stories and case studies from real production work — everything we know about shipping fast, secure, search-ready web products."
      />

      <section className="container-x mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {hubs.map(({ href, title, text, count, Icon }, i) => (
          <Reveal key={title} delay={i * 0.05}>
            <TiltCard className="rounded-[1.75rem]" intensity={8}>
              <Link href={href} className="ring-gradient flex h-full flex-col rounded-[1.75rem] bg-ink-2 p-6 transition-colors hover:bg-ink-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-violet/30 to-cyan/10 text-white ring-1 ring-white/10" style={{ transform: "translateZ(30px)" }}>
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="mt-6 text-lg font-semibold text-white">{title}</h2>
                <p className="mt-2 text-sm text-fog">{text}</p>
                <span className="mt-auto flex items-center justify-between pt-6 text-xs text-gold">
                  {count} <ArrowUpRight className="h-4 w-4 text-fog" />
                </span>
              </Link>
            </TiltCard>
          </Reveal>
        ))}
      </section>

      <section className="container-x mt-28">
        <SectionHeading eyebrow="Browse by topic" title="Pick a" accent="topic." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.filter((c) => c.count > 0).map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.05}>
              <Link href={`/blog/category/${c.slug}`} className="group block h-full rounded-[1.5rem] border border-white/[0.07] p-6 transition hover:border-white/25 hover:bg-white/[0.02]">
                <p className="font-display text-2xl italic text-white">{c.name}</p>
                <p className="mt-2 line-clamp-2 text-sm text-fog">{c.description}</p>
                <p className="mt-4 text-xs text-gold">{c.count} post{c.count === 1 ? "" : "s"} →</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {posts.length > 0 && (
        <section className="container-x mt-28">
          <SectionHeading eyebrow="Latest" title="Fresh from the" accent="studio." />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {posts.slice(0, 6).map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.06}><PostCard post={p} /></Reveal>
            ))}
          </div>
        </section>
      )}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Mitravya Resource Center",
          url: `${site.url}/resources`,
          publisher: { "@id": `${site.url}/#organization` },
        }}
      />
      <CTA />
    </>
  );
}
