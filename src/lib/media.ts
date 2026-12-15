// Server-only helper: imports node:fs, so never import it from a client component.
import fs from "node:fs";
import path from "node:path";
import type { Media } from "@/content/types";

const cache = new Map<string, boolean>();

/** True when a "/path" under /public exists. Runs at build time. */
export function inPublic(src: string): boolean {
  if (!src.startsWith("/")) return true;
  const hit = cache.get(src);
  if (hit !== undefined) return hit;
  const ok = fs.existsSync(path.join(process.cwd(), "public", decodeURIComponent(src)));
  cache.set(src, ok);
  return ok;
}

export const availableMedia = (media: Media[]) => media.filter((m) => inPublic(m.src));
