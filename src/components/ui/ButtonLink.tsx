import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type Variant = "primary" | "secondary" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "bg-accent text-on-accent shadow-glow hover:bg-accent-strong font-semibold",
  secondary:
    "border border-line-strong text-fg hover:border-fg/40 hover:bg-inner font-medium",
  ghost: "text-muted hover:text-fg hover:bg-inner font-medium",
};

export default function ButtonLink({
  href,
  children,
  variant = "primary",
  external,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
}) {
  const cls = cn(
    "group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-5 text-sm transition-[background-color,border-color,transform] duration-200 active:scale-[0.98]",
    styles[variant],
    className
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
