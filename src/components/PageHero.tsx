import Breadcrumbs from "./Breadcrumbs";

export default function PageHero({
  crumbs,
  eyebrow,
  title,
  accent,
  text,
  children,
}: {
  crumbs: { name: string; href: string }[];
  eyebrow: string;
  title: string;
  accent?: string;
  text?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-10 pt-36 sm:pt-44">
      <div aria-hidden className="absolute inset-0 grid-bg" />
      <div aria-hidden className="absolute left-1/2 top-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-violet/15 blur-[120px]" />
      <div className="container-x relative">
        <Breadcrumbs items={crumbs} />
        <div className="rise mt-8 max-w-4xl">
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-violet to-cyan" />
            {eyebrow}
          </span>
          <h1 className="mt-6 text-5xl font-semibold leading-[1.02] tracking-[-0.03em] text-white sm:text-7xl">
            {title} {accent && <span className="font-display font-normal italic tracking-normal text-gradient">{accent}</span>}
          </h1>
          {text && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fog">{text}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
