"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { DEFAULT_THEME, THEMES, THEME_STORAGE_KEY, type ThemeId } from "@/lib/themes";
import { cn } from "@/utils/cn";

export default function ThemeSwitcher({ className }: { className?: string }) {
  const [theme, setTheme] = useState<ThemeId>(DEFAULT_THEME);

  useEffect(() => {
    const current = document.documentElement.dataset.theme as ThemeId | undefined;
    if (current) setTheme(current);
  }, []);

  const choose = (id: ThemeId) => {
    setTheme(id);
    document.documentElement.dataset.theme = id;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, id);
    } catch {
      /* private mode: the choice just won't persist */
    }
  };

  return (
    <div
      role="radiogroup"
      aria-label="Color theme"
      className={cn("flex items-center gap-1 rounded-full border border-line p-1", className)}
    >
      {THEMES.map((t) => {
        const active = t.id === theme;
        return (
          <button
            key={t.id}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={t.label}
            title={t.label}
            onClick={() => choose(t.id)}
            className="relative flex h-7 w-7 items-center justify-center rounded-full"
          >
            {active ? (
              <motion.span
                layoutId="theme-ring"
                className="absolute inset-0 rounded-full border border-fg/50"
                transition={{ type: "spring", stiffness: 500, damping: 35 }}
              />
            ) : null}
            <span className="h-3 w-3 rounded-full" style={{ background: t.swatch }} />
          </button>
        );
      })}
    </div>
  );
}
