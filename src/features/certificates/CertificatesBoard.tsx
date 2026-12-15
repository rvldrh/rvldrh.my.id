"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import type { Certificate, CertificateCategory } from "@/content/types";
import FilterPills from "@/components/ui/FilterPills";
import Lightbox, { type LightboxItem } from "@/components/ui/Lightbox";
import { Flip } from "@/components/ui/Icons";

const filters = ["All", "Competency", "Training", "Event", "Other"] as const;
type Filter = (typeof filters)[number];

export default function CertificatesBoard({ certificates }: { certificates: Certificate[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<number | null>(null);

  const shown = useMemo(
    () => (filter === "All" ? certificates : certificates.filter((c) => c.category === filter)),
    [certificates, filter]
  );

  const counts = useMemo(() => {
    const c: Partial<Record<Filter, number>> = { All: certificates.length };
    for (const x of certificates) c[x.category as CertificateCategory] = (c[x.category] ?? 0) + 1;
    return c;
  }, [certificates]);

  const items: LightboxItem[] = shown.map((c) => ({
    id: c.id,
    type: "image",
    src: c.image,
    back: c.back,
    alt: `${c.title} certificate`,
    title: c.title,
    meta: [c.issuer, c.year, c.category].filter(Boolean).join(" · "),
    description: c.description,
  }));

  // Deep link from the home page: /certificates?open=<id>
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("open");
    if (!id) return;
    const i = certificates.findIndex((c) => c.id === id);
    if (i >= 0) setOpen(i);
  }, [certificates]);

  return (
    <div className="flex flex-col gap-8">
      <FilterPills options={filters} value={filter} onChange={(f) => setFilter(f)} id="certs" counts={counts} label="Filter certificates" />

      <motion.ul layout className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((c, i) => (
            <motion.li
              key={c.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, delay: Math.min(i, 8) * 0.03, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="tile tile-interactive group flex h-full w-full flex-col text-left"
                aria-label={`Open ${c.title}`}
              >
                <span className="relative block aspect-[4/3] w-full overflow-hidden border-b border-line bg-white">
                  <Image
                    src={c.image}
                    alt=""
                    fill
                    sizes="(min-width:1280px) 290px, (min-width:640px) 45vw, 100vw"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  {c.back ? (
                    <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-md bg-bg/85 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-fg backdrop-blur-sm">
                      <Flip width={12} height={12} /> 2 sides
                    </span>
                  ) : null}
                </span>
                <span className="flex flex-1 flex-col gap-1.5 p-5">
                  <span className="label">
                    <span className="text-accent-text">{c.category}</span>
                    {c.year ? ` · ${c.year}` : ""}
                  </span>
                  <span className="font-display text-[17px] font-semibold leading-snug">{c.title}</span>
                  <span className="text-[13px] text-muted">{c.issuer}</span>
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <Lightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </div>
  );
}
