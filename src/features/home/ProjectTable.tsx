"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import type { ProjectCategory } from "@/content/types";
import FilterPills from "@/components/ui/FilterPills";

export interface ProjectRow {
  slug: string;
  title: string;
  category: ProjectCategory;
  year: string;
}

const filters = ["All", "Work", "Campus", "School", "Design"] as const;

export default function ProjectTable({ rows }: { rows: ProjectRow[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const shown = useMemo(
    () => (filter === "All" ? rows : rows.filter((r) => r.category === filter)),
    [filter, rows]
  );

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="label">All {rows.length} projects</p>
        <FilterPills options={filters} value={filter} onChange={setFilter} id="home-projects" size="sm" />
      </div>
      <ul className="max-h-[248px] overflow-y-auto pr-1">
        <AnimatePresence initial={false}>
          {shown.map((r) => (
            <motion.li
              key={r.slug}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="border-t border-line"
            >
              <Link
                href={`/projects/${r.slug}`}
                className="group grid min-h-[40px] grid-cols-[minmax(0,1fr)_64px_40px] items-center gap-3 py-2 text-[13px]"
              >
                <span className="truncate text-fg transition-colors group-hover:text-accent-text">{r.title}</span>
                <span className="text-xs text-muted">{r.category}</span>
                <span className="justify-self-end font-mono text-xs text-subtle">{r.year}</span>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
