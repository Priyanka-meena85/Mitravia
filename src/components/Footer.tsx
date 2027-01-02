import Link from "next/link";
import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from "@/components/Icons";
import Logo from "./Logo";
import CookieSettingsButton from "./CookieSettingsButton";
import BackToTop from "./BackToTop";
import { InstallAppButton } from "./PwaClient";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./Icons";
import { contactLinks, site, nav } from "@/lib/site";
import { services } from "@/lib/services";
import { projects } from "@/lib/projects";

const ticker = ["Secure website rebuilds", "Next.js & Node.js", "Technical SEO", "Core Web Vitals", "Security hardening", "Custom web apps & SaaS", "AI automation", "You own the code"];

export default function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden border-t border-white/[0.06]">
      <div aria-hidden className="ft-aurora" />
      <div aria-hidden className="ft-dots" />
      <div aria-hidden className="ft-line" />
      <div className="ft-ticker" aria-label="What we do">
        <ul>
          {[...ticker, ...ticker].map((t, i) => (
            <li key={i} aria-hidden={i >= ticker.length} className="ft-pill">{t}</li>
          ))}
        </ul>
      </div>
      <div className="container-x relative z-[1] grid gap-12 py-16 md:grid-cols-12">
        <div className="ft-col md:col-span-4">
          <Logo size="md" showTagline />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-fog">{site.description}</p>
          <p className="ft-status mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.06] px-3 py-1 text-xs text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Taking on new projects
          </p>
          <div className="mt-6 flex gap-3">
            {[
              { href: site.founder.linkedin, label: "LinkedIn", Icon: LinkedinIcon, external: true },
              { href: site.founder.github, label: "GitHub", Icon: GithubIcon, external: true },
              { href: site.instagram, label: `Instagram (${site.instagramHandle})`, Icon: InstagramIcon, external: true },
              { href: site.gmailHref, label: "Gmail", Icon: Mail, external: true },
            ].map(({ href, label, Icon, external }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                aria-label={label}
                className="ft-social grid h-10 w-10 place-items-center rounded-full border border-white/10 text-fog hover:border-violet/60 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="ft-col md:col-span-2" style={{ animationRange: "entry 5% entry 75%" }}>
          <h2 className="ft-h text-xs font-semibold uppercase tracking-[0.2em] text-white">Company</h2>
          <ul className="mt-5 space-y-3 text-sm text-fog">
            {[{ href: "/solutions", label: "Solutions" }, { href: "/integrations", label: "Integrations" }, { href: "/custom-web-development", label: "Custom web development" }, ...nav.filter((n) => n.href !== "/services"), { href: "/pricing", label: "Pricing" }, { href: "/how-we-work", label: "How we work" }, { href: "/blog", label: "Blog" }, { href: "/articles", label: "Articles" }, { href: "/resources", label: "Resource Center" }, { href: "/faq", label: "FAQ's" }].map((n) => (
              <li key={n.href}><Link className="ft-link" href={n.href}>{n.label}</Link></li>
            ))}
            <li><Link className="ft-link" href="/book-demo">Book a demo</Link></li>
          </ul>
        </div>

        <div className="ft-col md:col-span-3" style={{ animationRange: "entry 10% entry 80%" }}>
          <h2 className="ft-h text-xs font-semibold uppercase tracking-[0.2em] text-white">Services</h2>
          <ul className="mt-5 space-y-3 text-sm text-fog">
            {services.map((s) => (
              <li key={s.id}><Link className="ft-link" href={`/services#${s.id}`}>{s.title}</Link></li>
            ))}
          </ul>
        </div>

        <div className="ft-col md:col-span-3" style={{ animationRange: "entry 15% entry 85%" }}>
          <h2 className="ft-h text-xs font-semibold uppercase tracking-[0.2em] text-white">Get in touch</h2>
          <ul className="mt-5 space-y-3 text-sm text-fog">
            <li><a className="flex items-center gap-2 hover:text-white" href={site.emailHref}><Mail className="h-4 w-4 shrink-0" />{site.email}</a></li>
            <li><a className="flex items-center gap-2 hover:text-white" href={site.gmailHref} target="_blank" rel="noopener noreferrer"><ExternalLink className="h-4 w-4 shrink-0" />Compose in Gmail</a></li>
            {contactLinks.telHref && <li><a className="flex items-center gap-2 hover:text-white" href={contactLinks.telHref}><Phone className="h-4 w-4 shrink-0" />{contactLinks.phoneDisplay}</a></li>}
            {contactLinks.whatsappHref && <li><a className="flex items-center gap-2 hover:text-white" href={contactLinks.whatsappHref} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-4 w-4 shrink-0" />WhatsApp us</a></li>}
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0" />{site.location.city}, {site.location.countryName}</li>
          </ul>
          <h3 className="ft-h mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-white">Recent work</h3>
          <ul className="mt-4 flex flex-wrap gap-2 text-xs">
            {["nutragen-agro-tech", "house-of-dseehra", "eca-meena-alumni", "flo-india-crm"]
              .map((slug) => projects.find((p) => p.slug === slug))
              .filter((p): p is (typeof projects)[number] => Boolean(p))
              .map((p) => (
              <li key={p.slug}>
                <Link href={`/work/${p.slug}`} className="ft-chip inline-block rounded-full border border-white/10 px-3 py-1 text-fog hover:border-violet/50 hover:text-white">{p.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-x relative z-[1] overflow-hidden">
        <div aria-hidden className="ft-wglow" />
        <p aria-hidden className="wordmark ft-word ft-wordmark select-none text-center font-display text-[22vw] leading-[0.8] md:text-[16rem]">
          Mitravya
        </p>
      </div>

      <div className="ft-bar relative z-[1] border-t border-white/[0.06]">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 pb-24 text-xs text-fog sm:flex-row sm:pb-6">
          <p>© {new Date().getFullYear()} {site.name}. Founded by {site.founder.name}.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms of Use</Link>
            <CookieSettingsButton />
            <InstallAppButton />
            <Link href="/llms.txt" className="hover:text-white">llms.txt</Link>
          </div>
          <div className="flex items-center gap-4"><p>Designed & engineered in {site.location.city}, India.</p><BackToTop /></div>
        </div>
      </div>
    </footer>
  );
}
