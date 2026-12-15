import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/types";
import AutoVideo from "@/components/ui/AutoVideo";
import { ArrowUpRight } from "@/components/ui/Icons";
import { cn } from "@/utils/cn";

export function ProjectCover({ project, sizes, priority }: { project: Project; sizes: string; priority?: boolean }) {
  const cover = project.media[0];
  if (!cover) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-inner [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:22px_22px]">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-line-strong bg-surface p-3">
          <Image src={project.icon} alt="" width={40} height={40} className="h-full w-full object-contain" />
        </span>
      </div>
    );
  }
  if (cover.type === "video") return <AutoVideo src={cover.src} label={cover.alt} />;
  return (
    <Image
      src={cover.src}
      alt={cover.alt}
      fill
      sizes={sizes}
      priority={priority}
      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
    />
  );
}

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="tile tile-interactive group flex h-full flex-col">
      <Link
        href={`/projects/${project.slug}`}
        className="absolute inset-0 z-10 rounded-tile"
        aria-label={`${project.title} case study`}
      />
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-inner">
        <ProjectCover project={project} sizes="(min-width:1024px) 400px, (min-width:768px) 50vw, 100vw" priority={index < 3} />
        <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-between p-3">
          <span className="rounded-md bg-bg/80 px-2 py-1 font-mono text-[11px] text-muted backdrop-blur-sm">
            {String(index + 1).padStart(2, "0")}
          </span>
          {project.period ?? project.year ? (
            <span className="rounded-md bg-bg/80 px-2 py-1 font-mono text-[11px] text-muted backdrop-blur-sm">
              {project.period ?? project.year}
            </span>
          ) : null}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex flex-col gap-2">
          <p className="label">
            <span className="text-accent-text">{project.category}</span>
            {project.organization ? ` / ${project.organization}` : ""}
          </p>
          <h2 className="text-xl font-semibold leading-tight">{project.title}</h2>
          <p className="line-clamp-3 text-sm leading-relaxed text-muted">{project.summary}</p>
        </div>
        <ul className="mt-auto flex flex-wrap gap-1.5" aria-label="Stack">
          {project.stack.map((s) => (
            <li key={s} className="rounded-md bg-inner px-2 py-1 font-mono text-[11px] text-muted">
              {s}
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between border-t border-line pt-3 text-sm">
          <span className={cn("text-xs", project.repoUrl ? "text-muted" : "text-subtle")}>
            {project.repoUrl
              ? "Public repo"
              : project.isPrivate
                ? "Private repo"
                : project.liveUrl?.includes("figma.com")
                  ? "Figma prototype"
                  : project.liveUrl
                    ? "Live site"
                    : "No public repo"}
          </span>
          <span className="inline-flex items-center gap-1.5 text-accent-text transition-[gap] group-hover:gap-2.5">
            Case study <ArrowUpRight />
          </span>
        </div>
      </div>
    </article>
  );
}
