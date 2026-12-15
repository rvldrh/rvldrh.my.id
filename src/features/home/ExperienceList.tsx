"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { Experience } from "@/content/types";
import { cn } from "@/utils/cn";

const years = (e: Experience) => {
  const start = e.startDate.slice(-4);
  const end = e.isCurrentJob ? "now" : (e.endDate ?? e.startDate).slice(-4);
  return start === end ? start : `${start}–${end}`;
};

export default function ExperienceList({ items }: { items: Experience[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <ul className="flex flex-col">
      {items.map((e, i) => {
        const isOpen = open === i;
        const panelId = `exp-panel-${i}`;
        return (
          <li key={`${e.designation}-${e.company}-${i}`} className="border-t border-line">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpen(isOpen ? null : i)}
              className="grid min-h-[48px] w-full grid-cols-[minmax(0,1fr)_auto_16px] items-center gap-3 py-2.5 text-left"
            >
              <span className="text-sm leading-snug">
                <span className="text-fg">{e.designation}</span>
                <span className="text-subtle"> · {e.company}</span>
                {e.isCurrentJob ? (
                  <span className="ml-2 inline-flex items-center gap-1 align-middle font-mono text-[10px] uppercase tracking-wider text-live">
                    <span className="h-1.5 w-1.5 rounded-full bg-live" />
                    now
                  </span>
                ) : null}
              </span>
              <span className="font-mono text-xs text-subtle">{years(e)}</span>
              <motion.span
                aria-hidden
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.2 }}
                className={cn("text-center text-lg leading-none", isOpen ? "text-accent-text" : "text-subtle")}
              >
                +
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                      {[e.startDate, e.isCurrentJob ? "Present" : e.endDate].filter(Boolean).join(" – ")} ·{" "}
                      {[e.employmentType, e.location].filter(Boolean).join(" · ")}
                    </p>
                    {e.shortDescription ? (
                      <p className="mt-2 text-sm leading-relaxed text-muted">{e.shortDescription}</p>
                    ) : null}
                    <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 text-sm leading-relaxed text-muted marker:text-accent-text">
                      {e.description.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
