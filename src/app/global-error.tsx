"use client";

/** Last resort: the root layout itself failed. Must render its own <html> and <body>. */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, fontFamily: "system-ui, sans-serif", background: "#05050a", color: "#e8e8ef", textAlign: "center" }}>
        <div role="alert">
          <h1 style={{ fontSize: "1.6rem", margin: "0 0 8px" }}>Something went wrong</h1>
          <p style={{ color: "#a1a1b5", margin: "0 0 20px" }}>Please try again in a moment.</p>
          <button type="button" onClick={reset} style={{ font: "inherit", fontWeight: 600, padding: "14px 26px", minHeight: 48, borderRadius: 999, border: 0, background: "#e9c46a", color: "#111", cursor: "pointer" }}>
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
