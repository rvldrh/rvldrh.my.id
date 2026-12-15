import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import Reveal from "@/components/ui/Reveal";
import ButtonLink from "@/components/ui/ButtonLink";
import AutoVideo from "@/components/ui/AutoVideo";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { ProjectCover } from "@/features/projects/ProjectCard";
import { projects as allProjects } from "@/content/projects";
import { getProjects } from "@/lib/site-data";

type Params = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return allProjects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const p = allProjects.find((x) => x.slug === params.slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: p.title, description: p.summary },
  };
}

export default function ProjectPage({ params }: Params) {
  const projects = getProjects();
  const index = projects.findIndex((p) => p.slug === params.slug);
  if (index === -1) notFound();
  const project = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const [, ...rest] = project.media;

  const facts = [
    { label: "Category", value: project.category },
    project.organization ? { label: "Organization", value: project.organization } : null,
    { label: "When", value: project.period ?? project.year },
    project.role ? { label: "Role", value: project.role } : null,
  ].filter((f): f is { label: string; value: string } => !!f);

  return (
    <article className="mx-auto max-w-site px-4 pb-24 pt-28 sm:px-6 md:pt-36">
      <Reveal>
        <Link href="/projects" className="inline-flex min-h-[44px] items-center gap-2 text-sm text-muted hover:text-fg">
          <ArrowLeft /> All projects
        </Link>
      </Reveal>

      <header className="mt-6 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div className="flex flex-col gap-5">
          <Reveal delay={0.04}>
            <p className="label">
              <span className="text-accent-text">{project.category}</span>
              {project.organization ? ` · ${project.organization}` : ""} · {project.period ?? project.year}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="text-4xl font-semibold leading-[1.03] tracking-[-0.035em] md:text-6xl">{project.title}</h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="max-w-2xl text-base leading-relaxed text-muted md:text-lg">{project.summary}</p>
          </Reveal>
        </div>
        <Reveal delay={0.16} className="flex flex-wrap gap-2.5 lg:justify-end">
          {project.liveUrl ? (
            <ButtonLink href={project.liveUrl} external>
              Visit <ArrowUpRight />
            </ButtonLink>
          ) : null}
          {project.repoUrl ? (
            <ButtonLink href={project.repoUrl} external variant="secondary">
              <FontAwesomeIcon icon={faGithub} className="h-4 w-4" /> Source code
            </ButtonLink>
          ) : (
            <span className="inline-flex min-h-[46px] items-center rounded-xl border border-dashed border-line-strong px-4 text-sm text-subtle">
              {project.isPrivate ? "Private repository" : "No public repository"}
            </span>
          )}
        </Reveal>
      </header>

      {project.media.length ? (
        <Reveal delay={0.1} className="mt-10">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-tile border border-line bg-inner">
            <ProjectCover project={project} sizes="(min-width:1200px) 1200px, 100vw" priority />
          </div>
        </Reveal>
      ) : (
        <div className="mt-10 border-t border-line" />
      )}

      <div className="mt-12 grid gap-10 lg:grid-cols-[280px_1fr]">
        <Reveal as="div" className="flex flex-col gap-6">
          <dl className="grid grid-cols-2 gap-5 lg:grid-cols-1">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="label">{f.label}</dt>
                <dd className="mt-1 text-sm text-fg">{f.value}</dd>
              </div>
            ))}
          </dl>
          <div>
            <p className="label">Stack</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="flex flex-col gap-10">
          {project.highlights?.length ? (
            <Reveal as="section">
              <h2 className="text-2xl font-semibold">What I did</h2>
              <ul className="mt-5 flex flex-col">
                {project.highlights.map((h, i) => (
                  <li key={h} className="grid grid-cols-[2.5rem_1fr] gap-3 border-t border-line py-4 text-[15px] leading-relaxed text-muted">
                    <span className="font-mono text-xs text-accent-text">{String(i + 1).padStart(2, "0")}</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : (
            <Reveal as="section">
              <h2 className="text-2xl font-semibold">About this project</h2>
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">{project.summary}</p>
            </Reveal>
          )}

          {rest.length ? (
            <Reveal as="section">
              <h2 className="text-2xl font-semibold">More screens</h2>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {rest.map((m) => (
                  <li key={m.src} className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-inner">
                    {m.type === "video" ? (
                      <AutoVideo src={m.src} label={m.alt} controls />
                    ) : (
                      <Image src={m.src} alt={m.alt} fill sizes="(min-width:1024px) 450px, 100vw" className="object-cover object-top" />
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : null}
        </div>
      </div>

      <nav aria-label="More projects" className="mt-16 grid gap-3 border-t border-line pt-8 sm:grid-cols-2">
        <Link href={`/projects/${prev.slug}`} className="tile tile-interactive group flex flex-col gap-1 p-5">
          <span className="label flex items-center gap-2">
            <ArrowLeft /> Previous
          </span>
          <span className="font-display text-lg font-semibold">{prev.title}</span>
        </Link>
        <Link href={`/projects/${next.slug}`} className="tile tile-interactive group flex flex-col items-end gap-1 p-5 text-right">
          <span className="label flex items-center gap-2">
            Next <ArrowRight />
          </span>
          <span className="font-display text-lg font-semibold">{next.title}</span>
        </Link>
      </nav>
    </article>
  );
}
