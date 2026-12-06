import { ogImage, ogSize } from "@/lib/og";
import { getProject, projects } from "@/lib/projects";

export const alt = "Mitravia case study";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  return ogImage({ eyebrow: `Case study · ${p?.category ?? ""}`, title: p?.title ?? "Mitravia", colors: p?.hue });
}
