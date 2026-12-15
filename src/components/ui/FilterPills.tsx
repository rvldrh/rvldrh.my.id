"use client";

import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

/** Single-choice pill group with a sliding active background. */
export default function FilterPills<T extends string>({
  options,
  value,
  onChange,
  id,
  size = "md",
  counts,
  label = "Filter",
}: {
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  id: string;
  size?: "sm" | "md";
  counts?: Partial<Record<T, number>>;
  label?: string;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-1.5">
      {options.map((o) => {
        const active = o === value;
        return (
          <button
            key={o}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o)}
            className={cn(
              "relative rounded-full border font-medium transition-colors",
              size === "sm" ? "min-h-[34px] px-3 text-xs" : "min-h-[42px] px-4 text-sm",
              active ? "border-transparent text-on-accent" : "border-line-strong text-muted hover:text-fg"
            )}
          >
            {active ? (
              <motion.span
                layoutId={`pill-${id}`}
                className="absolute inset-0 rounded-full bg-accent shadow-glow"
                transition={{ type: "spring", stiffness: 450, damping: 36 }}
              />
            ) : null}
            <span className="relative">
              {o}
              {counts && counts[o] !== undefined ? (
                <span className={cn("ml-1.5 font-mono", active ? "opacity-80" : "text-subtle")}>{counts[o]}</span>
              ) : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}
