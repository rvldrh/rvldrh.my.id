import { ProjectType, RepoType, type IProjectItem } from "@/types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import ProjectMedia from "./ProjectMedia";

const typeLabel: Record<ProjectType, string> = {
  [ProjectType.Personal]: "Personal",
  [ProjectType.JobWork]: "Work",
  [ProjectType.Freelance]: "Client",
};

const ProjectItem = ({
  project,
  index,
}: {
  project: IProjectItem;
  index: number;
}) => {
  const isPrivate = project.repoType === RepoType.Private;
  const kind =
    project.projectType !== undefined ? typeLabel[project.projectType] : null;

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-[var(--borderRadius)] border border-[var(--textColor10)] bg-[var(--dialogColor)] transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-[var(--primaryColor50)] ${
        project.featured ? "md:col-span-2" : ""
      }`}
    >
      {/* Preview */}
      <div
        className={`relative w-full overflow-hidden border-b border-[var(--textColor10)] bg-[var(--bgColor)] ${
          project.featured ? "aspect-[16/9]" : "aspect-[16/10]"
        }`}
      >
        <ProjectMedia
          media={project.media}
          title={project.title}
          icon={project.icon}
          priority={index === 0}
        />

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-3">
          <span className="rounded-md bg-[var(--bgColor80)] px-2 py-1 font-mono-label text-[0.65rem] text-[var(--textColor80)] backdrop-blur-sm">
            {String(index + 1).padStart(2, "0")}
          </span>
          {project.period ? (
            <span className="rounded-md bg-[var(--bgColor80)] px-2 py-1 font-mono-label text-[0.65rem] text-[var(--textColor80)] backdrop-blur-sm">
              {project.period}
            </span>
          ) : null}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between gap-6 p-6">
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono-label text-[0.65rem] text-[var(--textColorLight)]">
            {kind ? <span className="text-[var(--primaryColor)]">{kind}</span> : null}
            {kind && project.organization ? <span aria-hidden>/</span> : null}
            {project.organization ? <span>{project.organization}</span> : null}
          </div>

          <h3
            className={`font-display font-semibold tracking-tight ${
              project.featured ? "text-2xl/7" : "text-xl/6"
            }`}
          >
            {project.title}
          </h3>

          <p
            className={`text-sm/6 text-[var(--textColorLight)] ${
              project.featured ? "max-w-2xl" : ""
            }`}
          >
            {project.description}
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {project.tags && project.tags.length > 0 ? (
            <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
              {project.tags.map((tag, i) => (
                <li
                  key={`tag-${i}`}
                  className="rounded-md bg-[var(--textColor10)] px-2 py-1 font-mono-label text-[0.65rem] text-[var(--textColor80)]"
                >
                  {tag}
                </li>
              ))}
            </ul>
          ) : null}

          <div className="flex items-center gap-4 border-t border-[var(--textColor10)] pt-3">
            {project.githubUrl ? (
              <Link
                href={project.githubUrl}
                aria-label={`${project.title} source code on GitHub`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm text-[var(--textColor)] transition-colors hover:text-[var(--primaryColor)]"
              >
                <FontAwesomeIcon icon={faGithub} />
                Code
              </Link>
            ) : (
              <span className="inline-flex min-h-[44px] items-center font-mono-label text-[0.65rem] text-[var(--textColorLight)]">
                {isPrivate ? "Private repo" : "No public repo"}
              </span>
            )}

            {project.url ? (
              <Link
                href={project.url}
                aria-label={`Open ${project.title}`}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto inline-flex min-h-[44px] items-center gap-2 text-sm text-[var(--textColor)] transition-colors hover:text-[var(--primaryColor)]"
              >
                Visit
                <FontAwesomeIcon
                  icon={faArrowUpRightFromSquare}
                  className="text-xs"
                />
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProjectItem;
