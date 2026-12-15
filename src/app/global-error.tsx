"use client";

import * as Sentry from "@sentry/nextjs";
import NextError from "next/error";
import { useEffect } from "react";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#0d0d0d", color: "#ededed", fontFamily: "system-ui, sans-serif" }}>
        <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", gap: 16, padding: 24, maxWidth: 720, margin: "0 auto" }}>
          <p style={{ fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", color: "#8f8f8f" }}>Something broke</p>
          <h1 style={{ fontSize: 40, margin: 0 }}>The site failed to load.</h1>
          <button
            type="button"
            onClick={() => reset()}
            style={{ alignSelf: "flex-start", minHeight: 46, padding: "0 20px", borderRadius: 12, border: 0, background: "#e11d48", color: "#fff", fontWeight: 600, cursor: "pointer" }}
          >
            Try again
          </button>
        </div>
        <NextError statusCode={0} />
      </body>
    </html>
  );
}
