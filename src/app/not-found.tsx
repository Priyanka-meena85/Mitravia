import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "@/components/Icons";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <section className="relative grid min-h-[80vh] place-items-center overflow-hidden pt-28 pb-16 text-center">
        <div aria-hidden className="absolute inset-0 grid-bg" />
        <div className="relative px-5">
          <p className="font-display text-[8rem] italic leading-none text-gradient sm:text-[12rem]">404</p>
          <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">This page drifted out of orbit.</h1>
          <p className="mx-auto mt-3 max-w-md text-fog">
            The page you&apos;re looking for doesn&apos;t exist or has moved. Jump back to a key section below.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn-primary"><ArrowLeft className="h-4 w-4" /> Back home</Link>
            <Link href="/work" className="btn-ghost">Live projects</Link>
            <Link href="/solutions" className="btn-ghost">Solutions</Link>
            <Link href="/book-demo" className="btn-ghost">Book free demo <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
