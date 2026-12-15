"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-site flex-col items-start justify-center gap-6 px-6 pt-24">
      <p className="label">Something broke</p>
      <h1 className="max-w-2xl text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-6xl">
        This section failed to load.
      </h1>
      <p className="max-w-md text-muted">Try again. If it keeps happening, the error has already been reported.</p>
      {error.digest ? <p className="font-mono text-xs text-subtle">Ref: {error.digest}</p> : null}
      <button
        type="button"
        onClick={() => reset()}
        className="inline-flex min-h-[46px] items-center rounded-xl bg-accent px-5 text-sm font-semibold text-on-accent hover:bg-accent-strong"
      >
        Try again
      </button>
    </div>
  );
}
