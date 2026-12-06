import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
    <Header />
    <section className="relative grid min-h-[80vh] place-items-center overflow-hidden pt-24 text-center">
      <div aria-hidden className="absolute inset-0 grid-bg" />
      <div className="relative px-5">
        <p className="font-display text-[9rem] italic leading-none text-gradient sm:text-[13rem]">404</p>
        <h1 className="mt-2 text-3xl font-semibold text-white">This page drifted out of orbit.</h1>
        <p className="mt-3 text-fog">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-9 flex justify-center gap-3">
          <Link href="/" className="btn-primary"><ArrowLeft className="h-4 w-4" /> Back home</Link>
          <Link href="/blog" className="btn-ghost">Read insights</Link>
        </div>
      </div>
    </section>
    <Footer />
    </>
  );
}
