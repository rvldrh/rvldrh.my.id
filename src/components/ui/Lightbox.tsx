"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Close, Flip } from "./Icons";

export interface LightboxItem {
  id: string;
  type: "image" | "video";
  src: string;
  back?: string;
  alt: string;
  title: string;
  meta?: string;
  description?: string;
}

/**
 * Full-screen viewer for certificates and gallery items.
 * Esc closes, arrow keys move, focus returns to whatever opened it.
 */
export default function Lightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const open = index !== null && !!items[index];
  const item = open ? items[index] : null;
  const [showBack, setShowBack] = useState(false);
  const [dir, setDir] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);

  const go = useCallback(
    (step: number) => {
      if (index === null) return;
      setDir(step);
      setShowBack(false);
      onIndex((index + step + items.length) % items.length);
    },
    [index, items.length, onIndex]
  );

  useEffect(() => {
    if (!open) return;
    returnTo.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      returnTo.current?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose, open]);

  const src = item ? (showBack && item.back ? item.back : item.src) : "";

  return (
    <AnimatePresence>
      {item ? (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex flex-col bg-black/90 backdrop-blur-md"
          onClick={onClose}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6" onClick={(e) => e.stopPropagation()}>
            <p className="font-mono text-xs text-white/60">
              {String((index ?? 0) + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </p>
            <div className="flex items-center gap-2">
              {item.back ? (
                <button
                  type="button"
                  onClick={() => setShowBack((v) => !v)}
                  aria-pressed={showBack}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/20 px-4 text-sm text-white transition-colors hover:bg-white/10"
                >
                  <Flip /> {showBack ? "Show front" : "Show back"}
                </button>
              ) : null}
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 text-white transition-colors hover:bg-white/10"
              >
                <Close width={18} height={18} />
              </button>
            </div>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-14 sm:px-20">
            <AnimatePresence mode="wait" initial={false} custom={dir}>
              <motion.div
                key={`${item.id}-${showBack ? "b" : "f"}`}
                custom={dir}
                initial={{ opacity: 0, x: dir * 40, rotateY: showBack ? -8 : 0 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={{ opacity: 0, x: dir * -40 }}
                transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
                className="relative h-full max-h-[78vh] w-full max-w-5xl"
                onClick={(e) => e.stopPropagation()}
              >
                {item.type === "video" ? (
                  <video
                    src={src}
                    controls
                    autoPlay
                    playsInline
                    aria-label={item.alt}
                    className="h-full w-full rounded-xl object-contain"
                  />
                ) : (
                  <Image src={src} alt={item.alt} fill sizes="100vw" className="object-contain" priority />
                )}
              </motion.div>
            </AnimatePresence>

            {items.length > 1 ? (
              <>
                <button
                  type="button"
                  aria-label="Previous"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(-1);
                  }}
                  className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10 sm:left-4"
                >
                  <ChevronLeft width={20} height={20} />
                </button>
                <button
                  type="button"
                  aria-label="Next"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(1);
                  }}
                  className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10 sm:right-4"
                >
                  <ChevronRight width={20} height={20} />
                </button>
              </>
            ) : null}
          </div>

          <div className="mx-auto w-full max-w-3xl px-6 pb-6 pt-4 text-center" onClick={(e) => e.stopPropagation()}>
            <p className="font-display text-lg font-semibold text-white">{item.title}</p>
            {item.meta ? <p className="mt-1 font-mono text-xs uppercase tracking-wider text-white/55">{item.meta}</p> : null}
            {item.description ? <p className="mt-2 text-sm leading-relaxed text-white/70">{item.description}</p> : null}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
