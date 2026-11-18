"use client";

import { motion } from "framer-motion";
import { cn } from "@/utils/cn";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { INavItem } from "@/types";

const FloatingNavbar = ({
  navItems,
  className,
}: {
  navItems: INavItem[];
  className?: string;
}) => {
  return (
    <motion.nav
      aria-label="Primary"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn(
        "fixed inset-x-0 top-4 z-[5000] mx-auto flex w-fit max-w-[calc(100vw-1rem)] items-center rounded-full border border-[var(--textColor20)] bg-[var(--bgColor70)] px-2 py-1.5 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.6)] backdrop-blur-md",
        className
      )}
    >
      <ul className="flex items-center gap-0.5 sm:gap-1">
        {navItems.map((navItem: INavItem, idx: number) => (
          <li key={`nav-link-${idx}`}>
            <Link
              href={navItem.link}
              aria-label={navItem.name}
              className="group relative flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full px-3 text-[var(--textColorLight)] transition-colors duration-200 hover:bg-[var(--primaryColor10)] hover:text-[var(--primaryColor)] sm:px-3.5"
            >
              <span className="sm:hidden">
                <FontAwesomeIcon icon={navItem.icon} title={navItem.name} />
              </span>
              <span className="hidden text-sm sm:block">{navItem.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
};

export default FloatingNavbar;
