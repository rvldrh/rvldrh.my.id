"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/utils/cn";

/** Muted looping video that only plays while on screen (and never with reduced motion). */
export default function AutoVideo({
  src,
  label,
  className,
  controls = false,
}: {
  src: string;
  label: string;
  className?: string;
  controls?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || controls) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.35 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [controls]);

  return (
    <video
      ref={ref}
      src={controls ? src : `${src}#t=0.1`}
      muted={!controls}
      loop={!controls}
      playsInline
      controls={controls}
      preload="metadata"
      aria-label={label}
      className={cn("h-full w-full object-cover object-top", className)}
    />
  );
}
