"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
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
 * Bento tile. Fades and rises a few pixels on first view.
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
  const Comp = motion[as] as typeof motion.section;

  return (
    <Comp
      id={id}
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -6% 0px" }}
      transition={{ duration: 0.4, delay, ease: [0.2, 0.7, 0.2, 1] }}
      className={cn("tile", interactive && "tile-interactive", className)}
      {...rest}
    >
      {children}
    </Comp>
  );
}
