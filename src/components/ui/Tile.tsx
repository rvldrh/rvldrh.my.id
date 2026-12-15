"use client";

import { motion } from "framer-motion";
import { useCallback, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/utils/cn";

type TileProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  delay?: number;
  interactive?: boolean;
  as?: "section" | "div" | "article";
  "aria-label"?: string;
};

/**
 * Bento tile. Rises in on first view, lifts on hover and tracks the pointer
 * with a faint accent spotlight (CSS variables, no re-render).
 */
export default function Tile({
  children,
  className,
  id,
  delay = 0,
  interactive = true,
  as = "section",
  ...rest
}: TileProps) {
  const onMove = useCallback((e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, []);

  const Comp = motion[as] as typeof motion.section;

  return (
    <Comp
      id={id}
      onMouseMove={interactive ? onMove : undefined}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -6% 0px" }}
      transition={{ duration: 0.65, delay, ease: [0.2, 0.7, 0.2, 1] }}
      className={cn("tile", interactive && "tile-interactive", className)}
      {...rest}
    >
      {children}
    </Comp>
  );
}
