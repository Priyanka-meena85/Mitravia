import type { Metadata, Viewport } from "next";
import { ServiceWorkerRegister } from "@/components/PwaClient";
import MotionProvider from "@/components/MotionProvider";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

// Normalize NEXT_PUBLIC_GSC_VERIFICATION; fall back to verified Search Console tag if unset or set to file-method text.
const gscToken = (() => {
  const raw = (process.env.NEXT_PUBLIC_GSC_VERIFICATION || "").trim();
  if (!raw || raw.startsWith("google-site-verification:")) {
    return "3IOg_rSD70Jc_FQtcCrfrc9Eqt3fRd3izAwSai7PMJ4";
  }
  const match = raw.match(/content=["']([^"']+)["']/i);
  return (match ? match[1] : raw).trim();
})();

// Runs before first paint so there is no flash of the wrong theme. Dark is the brand default.
const themeScript = `try{var t=localStorage.getItem("mv-theme");document.documentElement.setAttribute("data-theme",t==="light"?"light":"dark")}catch(e){}`;

// Google tag (GTM container). Consent Mode v2 defaults to denied and only grants analytics
// once the visitor picks "Accept all" in CookieBanner, matching what the banner promises.
const GTM_ID = "GTM-WZR8KR22";
const googleTagInit = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
var c="";try{c=localStorage.getItem("mv-cookie-consent")||""}catch(e){}
gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:c==="all"?"granted":"denied",wait_for_update:500});
gtag("js",new Date());`;

// Load Google Tag Manager only after the page is interactive: on the first touch/scroll/key press,
// or 5 seconds after load, so analytics never competes with the first paint.
const gtmLoader = `(function(){var d=0;function go(){if(d)return;d=1;dataLayer.push({"gtm.start":Date.now(),event:"gtm.js"});var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtm.js?id=${GTM_ID}";document.head.appendChild(s);}
["pointerdown","keydown","scroll","touchstart"].forEach(function(e){addEventListener(e,go,{once:true,passive:true})});
addEventListener("load",function(){setTimeout(go,5000)});})();`;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#05050a" },
    { media: "(prefers-color-scheme: light)", color: "#f2f3f6" },
  ],
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} – Custom Web Development, SaaS & Digital Solutions`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: site.keywords,
  applicationName: site.name,
  authors: [{ name: site.founder.name, url: site.founder.portfolio }],
  creator: site.founder.name,
  publisher: site.name,
  appleWebApp: { capable: true, title: site.name, statusBarStyle: "black-translucent" },
  formatDetection: { telephone: false },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "192x192" }],
    shortcut: "/icon.png",
    apple: "/apple-icon",
  },
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": "/feed.xml",
      "text/plain": "/llms.txt",
    },
  },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/",
    siteName: site.name,
    title: `${site.name} – Custom Web Development, SaaS & Digital Solutions`,
    description: site.description,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name} – Custom Web Development, SaaS & Digital Solutions` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} – Custom Web Development, SaaS & Digital Solutions`,
    description: site.description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  category: "technology",
  ...(gscToken ? { verification: { google: gscToken } } : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-theme="dark" suppressHydrationWarning className={`${inter.variable} ${serif.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: googleTagInit }} />
        <script dangerouslySetInnerHTML={{ __html: gtmLoader }} />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="noise">
        <MotionProvider>{children}</MotionProvider>
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
