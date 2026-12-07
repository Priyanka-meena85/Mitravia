import Link from "next/link";
import { ChevronRight } from "@/components/Icons";
import JsonLd from "./JsonLd";
import { site } from "@/lib/site";

export default function Breadcrumbs({ items }: { items: { name: string; href: string }[] }) {
  const all = [{ name: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className="text-xs text-fog">
        <ol className="flex flex-wrap items-center gap-1.5">
          {all.map((it, i) => (
            <li key={it.href} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="h-3 w-3 opacity-50" />}
              {i === all.length - 1 ? (
                <span aria-current="page" className="text-white/80">{it.name}</span>
              ) : (
                <Link href={it.href} className="hover:text-white">{it.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((it, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: it.name,
            item: `${site.url}${it.href === "/" ? "" : it.href}`,
          })),
        }}
      />
    </>
  );
}
