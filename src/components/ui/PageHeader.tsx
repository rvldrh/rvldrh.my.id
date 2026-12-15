import type { ReactNode } from "react";
import Reveal from "./Reveal";

export default function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="flex flex-col gap-5 pb-10 pt-32 md:pt-40">
      <Reveal>
        <p className="label">{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.05}>
        <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.035em] md:text-7xl">
          {title}
        </h1>
      </Reveal>
      {children ? (
        <Reveal delay={0.1} className="max-w-2xl text-base leading-relaxed text-muted md:text-lg">
          {children}
        </Reveal>
      ) : null}
    </header>
  );
}
