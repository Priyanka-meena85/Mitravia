import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · Admin | Mitravya" },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  // The admin panel is always dark, whatever theme the public site is using.
  return (
    <div data-theme="dark" className="min-h-screen bg-ink text-snow">
      {children}
    </div>
  );
}
