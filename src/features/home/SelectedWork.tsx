"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { Media } from "@/content/types";
import { ArrowUpRight } from "@/components/ui/Icons";
import { cn } from "@/utils/cn";
import MediaThumb from "./MediaThumb";

export interface WorkShot {
  slug: string;
  title: string;
  meta: string;
  cover: Media;
}

function Preview({ shot }: { shot: WorkShot }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), {
      threshold: 0.4,
    });
    io.observe(v);
    return () => io.disconnect();
  }, [shot.slug]);

  if (shot.cover.type === "video") {
    return (
      <video
        ref={ref}
        src={shot.cover.src}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={shot.cover.alt}
        className="h-full w-full object-cover object-top"
      />
    );
  }
  return <MediaThumb media={shot.cover} sizes="(min-width:1024px) 600px, 100vw" />;
}

export default function SelectedWork({ shots }: { shots: WorkShot[] }) {
  const [i, setI] = useState(0);
  const shot = shots[i];
  if (!shot) return null;

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center justify-between gap-3 px-2 pt-1.5">
        <p className="label">Selected work</p>
        <Link href="/projects" className="text-xs text-subtle hover:text-fg">
          All projects
        </Link>
      </div>

      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-line bg-inner">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={shot.slug}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
            className="absolute inset-0"
          >
            <Preview shot={shot} />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-3 px-2">
        <div className="min-w-0">
          <p className="label">{shot.meta}</p>
          <h3 className="mt-1 text-2xl font-semibold">{shot.title}</h3>
        </div>
        <Link href={`/projects/${shot.slug}`} className="link-accent">
          Case study <ArrowUpRight />
        </Link>
      </div>

      <div role="group" aria-label="Choose a project" className="mt-auto grid grid-cols-6 gap-2 px-0.5 pb-0.5">
        {shots.map((s, idx) => (
          <button
            key={s.slug}
            type="button"
            onClick={() => setI(idx)}
            aria-pressed={idx === i}
            aria-label={`Show ${s.title}`}
            className={cn(
              "relative aspect-[4/3] overflow-hidden rounded-lg border-2 bg-inner transition-[opacity,border-color,transform] duration-200 hover:-translate-y-0.5",
              idx === i ? "border-accent-text opacity-100" : "border-transparent opacity-55 hover:opacity-90"
            )}
          >
            <MediaThumb media={s.cover} sizes="96px" />
          </button>
        ))}
      </div>
    </div>
  );
}
