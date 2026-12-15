"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Fragment, useState } from "react";
import { ArrowRight } from "@/components/ui/Icons";
import { cn } from "@/utils/cn";

const layers = [
  {
    label: "UI",
    text: "React and Next.js pages in TypeScript: forms that validate as you type, tables you can filter, clear loading and error states.",
  },
  {
    label: "API",
    text: "Server actions, REST endpoints in Express or Laravel, or Postgres functions over RPC, whichever fits the project.",
  },
  {
    label: "Auth",
    text: "Role-based access checked on the server and in the database, so each user only reaches the data they should.",
  },
  {
    label: "Database",
    text: "PostgreSQL, MySQL or MongoDB with ordered migrations, report views and tests that check the numbers before release.",
  },
];

export default function StackFlow() {
  const [active, setActive] = useState(0);
  return (
    <div className="flex h-full flex-col gap-4">
      <div className="flex flex-wrap justify-between gap-2">
        <p className="label">How I ship a full-stack feature</p>
        <p className="text-xs text-subtle">Tap a layer</p>
      </div>
      <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Layers">
        {layers.map((l, i) => (
          <Fragment key={l.label}>
            <button
              type="button"
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={cn(
                "relative min-h-[44px] rounded-xl border px-4 font-mono text-[13px] transition-colors",
                i === active
                  ? "border-accent-text text-accent-text"
                  : "border-line-strong text-muted hover:border-fg/30 hover:text-fg"
              )}
            >
              {l.label}
            </button>
            {i < layers.length - 1 ? <ArrowRight className="text-subtle" width={14} height={14} /> : null}
          </Fragment>
        ))}
      </div>
      <div className="relative min-h-[4.5rem]" role="tabpanel">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={active}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="text-sm leading-relaxed text-muted"
          >
            {layers[active].text}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
