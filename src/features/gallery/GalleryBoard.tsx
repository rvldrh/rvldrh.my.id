"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import type { GalleryItem } from "@/content/types";
import FilterPills from "@/components/ui/FilterPills";
import Lightbox, { type LightboxItem } from "@/components/ui/Lightbox";
import AutoVideo from "@/components/ui/AutoVideo";
import { ArrowUpRight, Play } from "@/components/ui/Icons";
import { cn } from "@/utils/cn";

const filters = ["All", "Client work", "Campus", "School", "Design", "Videos"] as const;
type Filter = (typeof filters)[number];

export default function GalleryBoard({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<number | null>(null);

  const shown = useMemo(() => {
    if (filter === "All") return items;
    if (filter === "Videos") return items.filter((g) => g.type === "video");
    return items.filter((g) => g.category === filter);
  }, [filter, items]);

  const counts = useMemo(() => {
    const c: Partial<Record<Filter, number>> = { All: items.length, Videos: items.filter((g) => g.type === "video").length };
    for (const g of items) c[g.category] = (c[g.category] ?? 0) + 1;
    return c;
  }, [items]);

  const lightboxItems: LightboxItem[] = shown.map((g) => ({
    id: g.src,
    type: g.type,
    src: g.src,
    alt: g.alt,
    title: g.title,
    meta: [g.category, g.year, g.type === "video" ? "Video" : null].filter(Boolean).join(" · "),
    description: g.description,
  }));

  return (
    <div className="flex flex-col gap-8">
      <FilterPills options={filters} value={filter} onChange={setFilter} id="gallery" counts={counts} label="Filter gallery" />

      <motion.ul layout className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((g, i) => (
            <motion.li
              key={g.src}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, delay: Math.min(i, 8) * 0.03, ease: [0.2, 0.7, 0.2, 1] }}
              className={cn(i === 0 && filter === "All" && "sm:col-span-2 sm:row-span-2")}
            >
              <figure className="tile tile-interactive group flex h-full flex-col">
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-label={`Open ${g.title}`}
                  className={cn(
                    "relative block w-full overflow-hidden border-b border-line bg-inner",
                    i === 0 && filter === "All" ? "aspect-[16/10] sm:flex-1" : "aspect-[16/10]"
                  )}
                >
                  {g.type === "video" ? (
                    <>
                      <AutoVideo src={g.src} label={g.alt} />
                      <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-md bg-bg/85 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-fg backdrop-blur-sm">
                        <Play width={11} height={11} /> Video
                      </span>
                    </>
                  ) : (
                    <Image
                      src={g.src}
                      alt={g.alt}
                      fill
                      sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  )}
                </button>
                <figcaption className="flex flex-col gap-1.5 p-5">
                  <span className="label flex items-center justify-between gap-3">
                    <span className="text-accent-text">{g.category}</span>
                    {g.year ? <span>{g.year}</span> : null}
                  </span>
                  <span className="font-display text-[17px] font-semibold leading-snug">{g.title}</span>
                  <span className="text-[13px] leading-relaxed text-muted">{g.description}</span>
                  {g.project ? (
                    <Link href={`/projects/${g.project}`} className="link-accent self-start">
                      View project <ArrowUpRight />
                    </Link>
                  ) : null}
                </figcaption>
              </figure>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <Lightbox items={lightboxItems} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </div>
  );
}
