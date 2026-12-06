import { ogImage, ogSize } from "@/lib/og";
import { getAllPosts, getPost } from "@/lib/blog";

export const alt = "Mitravia Insights article";
export const size = ogSize;
export const contentType = "image/png";

export async function generateStaticParams() {
  return (await getAllPosts()).map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug);
  return ogImage({ eyebrow: post?.category ?? "Insights", title: post?.title ?? "Mitravia Insights", colors: post?.cover });
}
