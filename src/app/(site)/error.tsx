"use client";

import Link from "next/link";
import { useEffect } from "react";

/** Shown inside the site layout (header and footer stay) when a page throws while rendering. */
export default function SiteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("[page-error]", error.digest ?? error.name);
  }, [error]);

  return (
    <section className="grid min-h-[60vh] place-items-center px-5 pt-32 pb-16 text-center">
      <div role="alert" className="max-w-md">
        <h1 className="text-3xl font-semibold text-white">Something went wrong on our side.</h1>
        <p className="mt-3 text-fog">This page didn&apos;t load properly. It&apos;s usually temporary, so please try again.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={reset} className="btn-primary !min-h-12">Try again</button>
          <Link href="/" className="btn-ghost !min-h-12">Back home</Link>
        </div>
      </div>
    </section>
  );
}
